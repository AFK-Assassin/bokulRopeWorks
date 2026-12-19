import { useState, useEffect, useCallback } from 'react';
import { IconShieldCheck, IconCheckCircle, IconLeaf } from './Icons';
import { fetchTechnicalStandards, fetchCertifications } from '../services/api';

export default function QualitySpecs() {
  const [specsData, setSpecsData] = useState([]);
  const [certsData, setCertsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const loadLiveStandards = useCallback(async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const data = await fetchTechnicalStandards();
      if (Array.isArray(data)) {
        setSpecsData(data);
      } else {
        setLoadError(true);
      }
    } catch (err) {
      console.warn('Technical standards load error:', err);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchTechnicalStandards()
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data)) {
          setSpecsData(data);
        } else {
          setLoadError(true);
        }
      })
      .catch((err) => {
        if (!active) return;
        console.warn('Technical standards load error:', err);
        setLoadError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    fetchCertifications()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setCertsData(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="quality" className="section quality-section">
      <div className="container">
        <div className="section-header">
          <div className="section-subtitle">Technical Standards &amp; Rigor</div>
          <h2 className="section-title">Physical Properties &amp; Breaking Strength Reference</h2>
          <p className="section-desc">
            Standard indicative specifications for 3-ply and 4-ply natural jute cordage. Customized tolerances and linear weight counts can be calibrated for specific industrial tenders.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="specs-table-wrapper">
          <table className="specs-data-table">
            <thead>
              <tr>
                <th>Nominal Diameter</th>
                <th>Construction</th>
                <th>Approx. Weight (kg/100m)</th>
                <th>Average Breaking Load</th>
                <th>Recommended Utility</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '28px 16px' }}>
                    Loading latest breaking strength specifications...
                  </td>
                </tr>
              ) : loadError ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '28px 16px' }}>
                    Unable to load the latest technical standards right now.{' '}
                    <button
                      type="button"
                      onClick={loadLiveStandards}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--primary)',
                        fontWeight: 700,
                        textDecoration: 'underline',
                        cursor: 'pointer',
                      }}
                    >
                      Retry
                    </button>
                  </td>
                </tr>
              ) : specsData.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '28px 16px' }}>
                    No technical specifications are currently published.
                  </td>
                </tr>
              ) : (
                specsData.map((row, idx) => (
                  <tr key={row._id || idx}>
                    <td><strong>{row.diameter}</strong></td>
                    <td>{row.plies}</td>
                    <td>{row.approxWeight}</td>
                    <td className="text-amber"><strong>{row.breakingLoad}</strong></td>
                    <td>{row.primaryUse}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Live Standards & Certifications */}
        {certsData.length > 0 && (
          <div style={{ marginTop: '36px' }}>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div className="section-subtitle" style={{ marginBottom: '6px' }}>Verified Compliance</div>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--text-main)', margin: 0 }}>
                Quality Standards &amp; Certifications
              </h3>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '16px',
              }}
            >
              {certsData.map((cert, idx) => (
                <div
                  key={cert._id || idx}
                  style={{
                    background: '#ffffff',
                    border: '1px solid var(--border)',
                    borderRadius: '14px',
                    padding: '18px 20px',
                    boxShadow: 'var(--shadow-sm)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)' }}>
                    <IconShieldCheck size={18} />
                    <strong style={{ fontSize: '0.8rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                      {cert.standardCode || 'Certified'}
                    </strong>
                  </div>
                  <h4 style={{ fontSize: '1rem', color: 'var(--text-main)', margin: '2px 0 0' }}>
                    {cert.title}
                  </h4>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                    {cert.issuingAuthority}
                  </span>
                  {cert.description && (
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-light)', lineHeight: 1.55, margin: '4px 0 0' }}>
                      {cert.description}
                    </p>
                  )}
                  <div style={{ marginTop: 'auto', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: 'var(--text-light)' }}>
                    <span>{cert.certificateNumber ? `Ref: ${cert.certificateNumber}` : ''}</span>
                    {cert.validUntil && <span>Valid: {cert.validUntil}</span>}
                  </div>
                  {cert.documentUrl && (
                    <a
                      href={cert.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 600, marginTop: '4px' }}
                    >
                      View Certificate →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mill photo background section with advantages grid on top */}
      <div className="adv-bg-section">
        {/* Background image + dark overlay */}
        <div className="adv-bg-image" />
        <div className="adv-bg-overlay" />

        <div className="container adv-bg-inner">
          <div className="adv-section-label">Why Natural Jute Fibre</div>
          <div className="jute-advantages-grid">
            <div className="adv-card">
              <div className="adv-icon">
                <IconShieldCheck size={26} />
              </div>
              <h4>Superior Knot Friction &amp; Grip</h4>
              <p>
                Natural jute fibers possess high surface friction, ensuring knots remain securely locked under heavy load without synthetic slip or unraveling.
              </p>
            </div>

            <div className="adv-card">
              <div className="adv-icon">
                <IconLeaf size={26} />
              </div>
              <h4>Low Static &amp; Heat Resistance</h4>
              <p>
                Unlike synthetic poly ropes, jute produces no static charge, resists moderate friction heating without melting, and is 100% compostable post-service.
              </p>
            </div>

            <div className="adv-card">
              <div className="adv-icon">
                <IconCheckCircle size={26} />
              </div>
              <h4>Controlled Elasticity</h4>
              <p>
                Low elongation under standard working tension provides firm structural stability for construction scaffolding and heavy container binding.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
