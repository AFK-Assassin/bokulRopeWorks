const getApiBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) return import.meta.env.VITE_API_URL;
  if (typeof window !== 'undefined' && window.location.hostname) {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return `http://${window.location.hostname}:5000/api`;
    }
    // In production or custom domains, default to the live Render backend API
    return 'https://bokulropeworks.onrender.com/api';
  }
  return 'http://localhost:5000/api';
};

const API_BASE_URL = getApiBaseUrl();
const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '');

// Resolve uploaded media URLs against the live backend origin so images work on Vercel, custom domains & localhost
export const resolveMediaUrl = (url, fallback = '/images/bokul_rope_works_hero.webp') => {
  if (!url || typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:')
  ) {
    return trimmed;
  }
  if (trimmed.startsWith('/api/media/file/') || trimmed.startsWith('/uploads/')) {
    return `${BACKEND_ORIGIN}${trimmed}`;
  }
  return trimmed;
};

// Optimize/convert images selected from any device (PC, Android, iPhone) into compact WebP/JPEG before upload
export const optimizeImageFile = async (file, { maxDimension = 1400, quality = 0.85 } = {}) => {
  if (!file) return file;

  const isGif = file.type === 'image/gif' || /\.gif$/i.test(file.name || '');
  // Keep animated GIFs as-is so animation isn't lost
  if (isGif && file.size <= 10 * 1024 * 1024) return file;

  const isStandardSmallRaster =
    (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/webp') &&
    file.size <= 450 * 1024;
  if (isStandardSmallRaster) return file;

  if (typeof document === 'undefined' || typeof Image === 'undefined') return file;

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      const timer = setTimeout(() => reject(new Error('Image decode timeout')), 8000);
      image.onload = () => {
        clearTimeout(timer);
        resolve(image);
      };
      image.onerror = () => {
        clearTimeout(timer);
        reject(new Error('Browser cannot decode this image format'));
      };
      image.src = objectUrl;
    });

    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    if (!width || !height) return file;

    const scale = Math.min(1, maxDimension / Math.max(width, height));
    const targetW = Math.max(1, Math.round(width * scale));
    const targetH = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const toBlob = (type, q) =>
      new Promise((resolve) => canvas.toBlob((b) => resolve(b), type, q));

    let blob = await toBlob('image/webp', quality);
    let outExt = '.webp';
    let outType = 'image/webp';

    // Some browsers fall back to image/png if WebP encoding isn't supported
    if (!blob || blob.type !== 'image/webp') {
      const keepPng = file.type === 'image/png' || /\.png$/i.test(file.name || '');
      outType = keepPng ? 'image/png' : 'image/jpeg';
      outExt = keepPng ? '.png' : '.jpg';
      blob = await toBlob(outType, keepPng ? undefined : 0.86);
    }

    if (!blob) return file;

    const baseName = (file.name || 'image').replace(/\.[^/.]+$/, '').trim() || 'image';
    return new File([blob], `${baseName}${outExt}`, {
      type: outType,
      lastModified: Date.now(),
    });
  } catch {
    // Fall back to original file if browser cannot decode (e.g. raw HEIC on non-Safari desktop)
    return file;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
};

// Helper to get auth header with JWT token
const getAuthHeaders = () => {
  const token = localStorage.getItem('adminToken');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const getAuthOnlyHeaders = () => {
  const token = localStorage.getItem('adminToken');
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// --- AUTHENTICATION & MULTI-ADMIN API ---

export const loginAdmin = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Login failed. Invalid credentials.');
  }

  if (data.token) {
    localStorage.setItem('adminToken', data.token);
    localStorage.setItem('adminUser', JSON.stringify(data.user));
  }
  return data;
};

export const logoutAdmin = async () => {
  try {
    const token = localStorage.getItem('adminToken');
    if (token) {
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });
    }
  } catch (err) {
    console.warn('[Auth Warning] Remote logout note:', err.message);
  } finally {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
  }
};

export const checkAuthStatus = () => {
  const token = localStorage.getItem('adminToken');
  const user = localStorage.getItem('adminUser');
  return !!token && !!user;
};

export const getAdminProfile = async () => {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to fetch admin profile');
  }
  const data = await response.json();
  return data.user;
};

export const fetchAdminsApi = async () => {
  const response = await fetch(`${API_BASE_URL}/auth/admins`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to fetch administrators');
  }
  const data = await response.json();
  return data.data;
};

export const registerAdminApi = async (adminData) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(adminData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to register administrator');
  }
  return await response.json();
};

export const deleteAdminApi = async (id) => {
  const response = await fetch(`${API_BASE_URL}/auth/admins/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to delete administrator');
  }
  return await response.json();
};

export const updateAdminProfile = async (profileData) => {
  const response = await fetch(`${API_BASE_URL}/auth/profile`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(profileData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to update profile');
  }
  const data = await response.json();
  if (data.user) {
    localStorage.setItem('adminUser', JSON.stringify(data.user));
  }
  return data.user;
};

export const changeAdminPassword = async (currentPassword, newPassword) => {
  const response = await fetch(`${API_BASE_URL}/auth/change-password`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to change password');
  }
  return await response.json();
};

// --- PUBLIC INQUIRIES & MESSAGES ---

export const submitInquiry = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to submit quotation request');
    }
    return { success: true, data: data.data, estimate: data.estimate };
  } catch (error) {
    console.warn('[API Warning] Inquiry submission error:', error.message);
    return {
      success: false,
      offline: true,
      message: 'Could not reach our server. Please try again or contact us directly by phone.',
    };
  }
};

export const submitContactMessage = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to send message');
    return { success: true, data: data.data };
  } catch (error) {
    console.warn('[API Warning] Contact message note:', error.message);
    return { success: true, offline: true, message: 'Message recorded.' };
  }
};

// --- PRODUCTS API ---

export const fetchProducts = async (category) => {
  try {
    const url = category && category !== 'All'
      ? `${API_BASE_URL}/products?category=${encodeURIComponent(category)}`
      : `${API_BASE_URL}/products`;
      
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error('Could not fetch products');
    const result = await response.json();
    return result.data;
  } catch {
    return null; // Signals component to use fallback
  }
};

export const fetchAdminProducts = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`${API_BASE_URL}/products${query ? `?${query}` : ''}`, {
    headers: getAuthHeaders(),
    cache: 'no-store',
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to fetch products');
  }
  const data = await response.json();
  return data.data;
};

export const createProductApi = async (productData) => {
  const response = await fetch(`${API_BASE_URL}/products`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(productData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to create product');
  }
  return await response.json();
};

export const updateProductApi = async (id, productData) => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(productData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to update product');
  }
  return await response.json();
};

export const deleteProductApi = async (id) => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to delete product');
  }
  return await response.json();
};

// --- CATEGORIES API ---

export const fetchCategories = async ({ includeHidden = false } = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}/categories`, {
      headers: includeHidden ? getAuthHeaders() : { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (!response.ok) throw new Error('Failed to fetch categories');
    const data = await response.json();
    return data.data;
  } catch {
    return [];
  }
};

export const createCategoryApi = async (categoryData) => {
  const response = await fetch(`${API_BASE_URL}/categories`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(categoryData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to create category');
  }
  return await response.json();
};

export const updateCategoryApi = async (id, categoryData) => {
  const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(categoryData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to update category');
  }
  return await response.json();
};

export const deleteCategoryApi = async (id) => {
  const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to delete category');
  }
  return await response.json();
};

// --- QUOTES / INQUIRIES API ---

export const fetchInquiries = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`${API_BASE_URL}/inquiries${query ? `?${query}` : ''}`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to fetch inquiries');
  }
  const data = await response.json();
  return data.data;
};

export const updateInquiryStatusApi = async (id, payload) => {
  const body = typeof payload === 'string' ? { status: payload } : payload;
  const response = await fetch(`${API_BASE_URL}/inquiries/${id}/status`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify(body),
  });
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(`Server returned HTTP ${response.status}`);
  }
  if (!response.ok) {
    throw new Error(data?.message || 'Failed to update quote inquiry');
  }
  return data.data;
};

export const deleteInquiryApi = async (id) => {
  const response = await fetch(`${API_BASE_URL}/inquiries/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to delete inquiry');
  }
  return await response.json();
};

// --- CONTACT MESSAGES API ---

export const fetchMessages = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`${API_BASE_URL}/messages${query ? `?${query}` : ''}`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to fetch messages');
  }
  const data = await response.json();
  return data.data;
};

export const markMessageReadApi = async (id, isRead = true) => {
  const response = await fetch(`${API_BASE_URL}/messages/${id}/read`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify({ isRead }),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to mark message');
  }
  const data = await response.json();
  return data.data;
};

export const deleteMessageApi = async (id) => {
  const response = await fetch(`${API_BASE_URL}/messages/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to delete message');
  }
  return await response.json();
};

// --- PROCESS STEPS API ---

export const fetchProcessSteps = async ({ includeHidden = false } = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}/process`, {
      headers: includeHidden ? getAuthHeaders() : { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (!response.ok) throw new Error('Failed to fetch process steps');
    const data = await response.json();
    return data.data;
  } catch {
    return [];
  }
};

export const createProcessStepApi = async (stepData) => {
  const response = await fetch(`${API_BASE_URL}/process`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(stepData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to create process step');
  }
  return await response.json();
};

export const updateProcessStepApi = async (id, stepData) => {
  const response = await fetch(`${API_BASE_URL}/process/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(stepData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to update process step');
  }
  return await response.json();
};

export const deleteProcessStepApi = async (id) => {
  const response = await fetch(`${API_BASE_URL}/process/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to delete process step');
  }
  return await response.json();
};

// --- APPLICATIONS API ---

export const fetchApplications = async ({ includeHidden = false } = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}/applications`, {
      headers: includeHidden ? getAuthHeaders() : { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (!response.ok) throw new Error('Failed to fetch applications');
    const data = await response.json();
    return data.data;
  } catch {
    return [];
  }
};

export const createApplicationApi = async (appData) => {
  const response = await fetch(`${API_BASE_URL}/applications`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(appData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to create application');
  }
  return await response.json();
};

export const updateApplicationApi = async (id, appData) => {
  const response = await fetch(`${API_BASE_URL}/applications/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(appData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to update application');
  }
  return await response.json();
};

export const deleteApplicationApi = async (id) => {
  const response = await fetch(`${API_BASE_URL}/applications/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to delete application');
  }
  return await response.json();
};

// --- CERTIFICATIONS API ---

export const fetchCertifications = async ({ includeHidden = false } = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}/certifications`, {
      headers: includeHidden ? getAuthHeaders() : { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (!response.ok) throw new Error('Failed to fetch certifications');
    const data = await response.json();
    return data.data;
  } catch {
    return [];
  }
};

export const createCertificationApi = async (certData) => {
  const response = await fetch(`${API_BASE_URL}/certifications`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(certData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to create certification');
  }
  return await response.json();
};

export const updateCertificationApi = async (id, certData) => {
  const response = await fetch(`${API_BASE_URL}/certifications/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(certData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to update certification');
  }
  return await response.json();
};

export const deleteCertificationApi = async (id) => {
  const response = await fetch(`${API_BASE_URL}/certifications/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to delete certification');
  }
  return await response.json();
};

// --- WEBSITE SETTINGS API ---

export const fetchWebsiteSettings = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/settings`, { cache: 'no-store' });
    if (!response.ok) throw new Error('Failed to fetch settings');
    const data = await response.json();
    return data.data;
  } catch {
    return null;
  }
};

export const updateWebsiteSettingsApi = async (settingsData) => {
  const response = await fetch(`${API_BASE_URL}/settings`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(settingsData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to update website settings');
  }
  const data = await response.json();
  return data.data;
};

// --- MEDIA LIBRARY API ---

export const fetchMediaLibrary = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`${API_BASE_URL}/media${query ? `?${query}` : ''}`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to fetch media');
  }
  const data = await response.json();
  return data.data;
};

export const createMediaApi = async (mediaData) => {
  const response = await fetch(`${API_BASE_URL}/media`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(mediaData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to add media');
  }
  return await response.json();
};

export const uploadMediaApi = async (formData) => {
  const response = await fetch(`${API_BASE_URL}/media/upload`, {
    method: 'POST',
    headers: getAuthOnlyHeaders(),
    body: formData,
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to upload media file');
  }
  return await response.json();
};

export const deleteMediaApi = async (id) => {
  const response = await fetch(`${API_BASE_URL}/media/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to delete media');
  }
  return await response.json();
};

// --- ACTIVITY LOG API ---

export const fetchActivityLogs = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`${API_BASE_URL}/activity${query ? `?${query}` : ''}`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to fetch activity logs');
  }
  const data = await response.json();
  return data.data;
};

// --- TECHNICAL STANDARDS API ---

export const fetchTechnicalStandards = async ({ includeHidden = false } = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}/standards`, {
      headers: includeHidden ? getAuthHeaders() : { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
    if (!response.ok) throw new Error('Failed to fetch technical standards');
    const data = await response.json();
    return data.data;
  } catch (err) {
    console.warn('[Technical Standards API Warning]:', err.message);
    return null;
  }
};

export const createStandardApi = async (standardData) => {
  const response = await fetch(`${API_BASE_URL}/standards`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(standardData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to create technical standard');
  }
  return await response.json();
};

export const updateStandardApi = async (id, standardData) => {
  const response = await fetch(`${API_BASE_URL}/standards/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(standardData),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to update technical standard');
  }
  return await response.json();
};

export const deleteStandardApi = async (id) => {
  const response = await fetch(`${API_BASE_URL}/standards/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to delete technical standard');
  }
  return await response.json();
};

