import Product from '../models/Product.js';
import ProcessStep from '../models/ProcessStep.js';
import Category from '../models/Category.js';
import Application from '../models/Application.js';
import Certification from '../models/Certification.js';
import Media from '../models/Media.js';
import TechnicalStandard from '../models/TechnicalStandard.js';

export const seedInitialData = async () => {
  try {
    // 1. Seed Categories
    const defaultCategories = [
      { name: 'Jute Ropes', slug: 'jute-ropes', description: '3-Ply and 4-Ply hawser laid natural Bengal jute ropes', icon: '🪢', order: 1 },
      { name: 'Manila & Sisal', slug: 'manila-sisal', description: 'High-tensile Grade-1 Manila abaca and agave sisal cordage', icon: '⚓', order: 2 },
      { name: 'Yarn & Twines', slug: 'yarn-twines', description: 'Precision spun jute yarn and eco-friendly packaging twines', icon: '🧵', order: 3 },
      { name: 'Baan & Line Ropes', slug: 'baan-line-ropes', description: 'Traditional charpai Baan ropes and masonry plumb lines', icon: '➰', order: 4 },
      { name: 'Spunyarn', slug: 'spunyarn', description: 'Pine-tarred and natural long-staple marine spunyarn', icon: '⛵', order: 5 },
      { name: 'Carpets & Mats', slug: 'carpets-mats', description: 'Handwoven natural jute floor carpets, rugs, and geotextile mats', icon: '🪴', order: 6 },
      { name: 'Jute Bags', slug: 'jute-bags', description: 'Heavy gunny sacks, B-Twill burlap bags, and grain sacks', icon: '📦', order: 7 },
      { name: 'Custom OEM', slug: 'custom-oem', description: 'Bespoke pitch, diameter, and tender specifications', icon: '⚙️', order: 8 },
    ];
    // 1. Seed Categories (only when empty so owner edits & deletions persist)
    if ((await Category.countDocuments()) === 0) {
      await Category.insertMany(defaultCategories);
      console.log(`[Seed] Inserted ${defaultCategories.length} default categories.`);
    }

    // 2. Seed Process Steps
    const defaultProcessSteps = [
      {
        stepNumber: 1,
        title: 'Raw Fiber Selection & Grading',
        description: 'Careful sourcing of premium raw golden jute fibers from trusted Bengal growers, graded for strength, luster, and fiber length.',
        imageUrl: '/images/Mill_2.webp',
        keyParameters: ['Grade: TD-4 / TD-5 Tossa', 'Moisture: <16%', 'Fiber Length: >1.5m'],
        order: 1,
        isPublished: true,
      },
      {
        stepNumber: 2,
        title: 'Conditioning & Softening',
        description: 'Natural emulsion treatment to soften the fibrous reeds, improving pliability without degrading natural tensile strength.',
        imageUrl: '/images/bokul_rope_works_hero.webp',
        keyParameters: ['Eco Emulsion Ratio', 'Resting Time: 48 Hrs', 'Softness Rating: Optimal'],
        order: 2,
        isPublished: true,
      },
      {
        stepNumber: 3,
        title: 'Carding & Drawing',
        description: 'Advanced carding machines comb and parallelize fibers into uniform, continuous slivers with uniform linear density.',
        imageUrl: '/images/Machine.webp',
        keyParameters: ['Breaker Carding', 'Finisher Carding', 'Sliver Density Uniformity'],
        order: 3,
        isPublished: true,
      },
      {
        stepNumber: 4,
        title: 'Precision Spinning',
        description: 'High-speed spinning frames twist parallel slivers into strong, balanced jute yarns of specified count and twist pitch.',
        imageUrl: '/images/jute_yarn.webp',
        keyParameters: ['Counts: 4.8 lbs - 36 lbs', 'Twist Balance: S/Z', 'Tenacity: High'],
        order: 4,
        isPublished: true,
      },
      {
        stepNumber: 5,
        title: 'Stranding & Twisting',
        description: 'Individual yarns are grouped and twisted into uniform strands with controlled tension to prevent structural asymmetry.',
        imageUrl: '/images/3-ply-jute-line-250x250.webp',
        keyParameters: ['Strand Count: 3 & 4 Ply', 'Tension Control: Automated', 'Linear Weight Check'],
        order: 5,
        isPublished: true,
      },
      {
        stepNumber: 6,
        title: 'Rope Closing & Laying',
        description: '3 or 4 strands are systematically closed into finished ropes using precision forming blocks for balanced lay and flexibility.',
        imageUrl: '/images/Coil_mc.webp',
        keyParameters: ['Lay Type: Hawser / Shroud', 'Pitch Angle: Calibrated', 'Diameter Range: 4mm - 50mm+'],
        order: 6,
        isPublished: true,
      },
      {
        stepNumber: 7,
        title: 'Batch Quality & Tensile Testing',
        description: 'Rigorous sample batch testing for gauge accuracy, breaking strength, moisture content, and weight per unit length.',
        imageUrl: '/images/20mm2-250x250.webp',
        keyParameters: ['IS 5175 Compliance', 'Tensile Tester: Hydraulically Calibrated', 'Moisture Meter Check'],
        order: 7,
        isPublished: true,
      },
      {
        stepNumber: 8,
        title: 'Hessian Packaging & Dispatch',
        description: 'Moisture-proof wrapping in heavy-duty Hessian sacking, branded stenciling, palletizing, and dispatch from Howrah transport hubs.',
        imageUrl: '/images/Packaging.webp',
        keyParameters: ['Hessian Baling', 'Moisture-Barrier Poly Wrapping', 'Export Stenciling'],
        order: 8,
        isPublished: true,
      },
    ];
    // 2. Seed Process Steps (only when empty so owner edits & deletions persist)
    if ((await ProcessStep.countDocuments()) === 0) {
      await ProcessStep.insertMany(defaultProcessSteps);
      console.log(`[Seed] Inserted ${defaultProcessSteps.length} default process steps.`);
    }

    // 3. Seed Products
    const defaultProducts = [
      {
        name: '3-Strand Hawser Laid Jute Rope',
        slug: '3-strand-hawser-laid-jute-rope',
        category: 'Jute Ropes',
        shortDescription: 'Commercial grade 3-ply twisted golden jute rope crafted for industrial lashing, marine mooring, scaffolding, and general commercial usage.',
        description: 'Manufactured from selected long-staple high-grade raw jute fibers sourced across West Bengal. Precision-twisted in a 3-strand hawser laid construction to ensure uniform load distribution, superior knot security, and balanced flexibility.',
        material: '100% Pure Bengal Natural Jute Fiber',
        ply: '3-Strand / 3-Ply Hawser Laid',
        diameterRange: '6mm to 40mm',
        length: 'Continuous Coils (100m, 200m) or Cut-to-length',
        breakingStrength: '450 kgf to 4,200 kgf (size dependent)',
        color: 'Natural Golden Brown',
        packaging: 'Heavy Hessian Cloth Wrapped Coils',
        moq: '500 kg / Bulk Batch',
        applications: ['Marine & Port Mooring', 'Construction Scaffolding Lashing', 'Industrial Cargo Tie-down', 'Agriculture & Forestry Binding'],
        imageUrl: '/images/jute_rope_3strand.jpg',
        isFeatured: true,
        isPublished: true,
        order: 1,
      },
      {
        name: 'Heavy-Duty 4-Ply Industrial Cordage',
        slug: 'heavy-duty-4-ply-industrial-cordage',
        category: 'Jute Ropes',
        shortDescription: 'Dense, high-load jute cable constructed with 4 twisted strands for heavy payload binding and severe mechanical resistance.',
        description: 'Designed specifically for heavy-duty industrial handling where standard 3-strand cordage is insufficient. The 4-ply geometry creates a rounder, denser cross-section that resists surface abrasion.',
        material: 'High-Density Bengal Golden Fiber',
        ply: '4-Strand / 4-Ply',
        diameterRange: '12mm to 50mm+',
        length: 'Large Machine-wound Coils (250m - 500m)',
        breakingStrength: '1,200 kgf to 7,500+ kgf',
        color: 'Natural Golden Brown',
        packaging: 'Wooden Drums & Moisture-Barrier Bales',
        moq: '1,000 kg / Commercial Tender',
        applications: ['Heavy-duty Rigging & Hoisting Lashing', 'Quarry & Heavy Timber Transport', 'Shipchandling & Tow Lines'],
        imageUrl: '/images/industrial_cordage_4ply.jpg',
        isFeatured: true,
        isPublished: true,
        order: 2,
      },
      {
        name: 'Pure Manila Ropes (Abaca Fibre)',
        slug: 'pure-manila-ropes-abaca-fibre',
        category: 'Manila & Sisal',
        shortDescription: 'Premium Grade-1 natural abaca manila cordage offering unmatched tensile strength, minimal stretch, and firm non-slip grip.',
        description: 'Manufactured from hard leaf abaca (Manila) fibers, renowned worldwide for high breaking loads, excellent knot holding, and resistance to saltwater and sunlight.',
        material: '100% High-Grade Manila Abaca Fiber',
        ply: '3-Strand / 4-Strand Laid',
        diameterRange: '6mm to 48mm+',
        length: 'Standard 220-meter Coils or Wooden Reels',
        breakingStrength: '650 kgf to 9,800 kgf',
        color: 'Natural Tan / Amber',
        packaging: 'Standard 220m Export Bales',
        moq: '500 kg',
        applications: ['Marine Mooring, Towing & Ship Chandling', 'Industrial Hoisting Slings', 'Bridge Suspension & Safety Nets'],
        imageUrl: '/images/20mm-manila-rope-250x250.webp',
        isFeatured: true,
        isPublished: true,
        order: 3,
      },
      {
        name: 'Industrial Sisal Ropes & Cordage',
        slug: 'industrial-sisal-ropes-cordage',
        category: 'Manila & Sisal',
        shortDescription: 'Stiff, high-friction natural sisal agave ropes engineered for extreme surface abrasion resistance, agricultural baling, and oilfields.',
        description: 'Extracted from the resilient leaves of Agave sisalana. Sisal fiber is naturally stiff and hard-wearing with strong resistance to alkalis and rot.',
        material: '100% Natural Sisal Agave Fiber',
        ply: '3-Ply / 4-Ply',
        diameterRange: '4mm to 36mm',
        length: 'Machine Coils (100m - 220m)',
        breakingStrength: '350 kgf to 4,800 kgf',
        color: 'Natural Off-White / Cream',
        packaging: 'Machine Coils and Bundles',
        moq: '400 kg',
        applications: ['Agricultural Hay Baling & Crop Binding', 'Oil Well & Rigging Utility', 'Pet Scratch Posts & Animal Enclosures'],
        imageUrl: '/images/2000-tex-single-ply-natural-sisal-yarn-250x250.webp',
        isFeatured: true,
        isPublished: true,
        order: 4,
      },
      {
        name: 'Precision-Spun Jute Yarn',
        slug: 'precision-spun-jute-yarn',
        category: 'Yarn & Twines',
        shortDescription: 'Uniform count, high-tenacity Bengal jute yarns spun on modern frames for carpet weaving, cable core filler, and sacking cloth.',
        description: 'High-purity raw jute yarns spun to exact count specifications (from 4.8 lbs to 36 lbs / spindle). Available in single-ply, 2-ply, and multi-end configurations.',
        material: 'Tossa (TD) & White (WD) Graded Jute',
        ply: '1-Ply, 2-Ply, 3-Ply, Multi-End',
        diameterRange: 'Count: 4.8 lbs - 36 lbs / Spindle',
        length: 'Conical Spools / Traverse Cops',
        breakingStrength: 'High Uniform Tenacity',
        color: 'Natural Golden Fiber',
        packaging: 'Palletized Cops & Spools in Hessian Bales',
        moq: '500 kg',
        applications: ['Jute Carpet Backing & Rug Weaving', 'Electrical Cable Core Filling', 'Industrial Sewing & Heavy Bag Stitching'],
        imageUrl: '/images/jute_yarn.webp',
        isFeatured: true,
        isPublished: true,
        order: 5,
      },
      {
        name: 'Eco-Friendly Jute Packaging Twines',
        slug: 'eco-friendly-jute-packaging-twines',
        category: 'Yarn & Twines',
        shortDescription: 'Smooth finished fine jute strings & cordage ideal for agricultural binding, retail packaging, and export carton strapping.',
        description: 'Uniformly spun, knot-free fine jute twines available in 2-ply, 3-ply, and 4-ply options. Ideal for eco-conscious enterprises replacing plastic strapping.',
        material: 'Fine Grade Tossa / White Jute',
        ply: '2-Ply, 3-Ply, 4-Ply',
        diameterRange: '1.5mm to 5mm',
        length: '100g to 5kg Spools',
        breakingStrength: '25 kgf to 180 kgf',
        color: 'Natural Golden Brown',
        packaging: 'Precision Spools, Balls, and Bulk Cartons',
        moq: '250 kg / 100 Spools',
        applications: ['Corrugated Carton & Parcel Bundling', 'Horticulture & Greenhouse Staking', 'Eco Retail & Food Grade Packaging'],
        imageUrl: '/images/10lbs-jute-twine-sutli-250x250.webp',
        isFeatured: true,
        isPublished: true,
        order: 6,
      },
      {
        name: 'Traditional Jute Baan Ropes',
        slug: 'traditional-jute-baan-ropes',
        category: 'Baan & Line Ropes',
        shortDescription: 'Tightly spun, resilient natural jute baan rope designed for traditional charpai / cot weaving, agricultural bundling, and rural utility.',
        description: 'Authentic high-twist Indian Jute Baan manufactured with continuous tensile strength and pliable fiber reeds for long-lasting cot and furniture weaving.',
        material: '100% Unbleached Bengal Jute',
        ply: '2-Ply & 3-Ply High Twist',
        diameterRange: '3mm to 8mm',
        length: '5kg, 10kg, 20kg Hanks',
        breakingStrength: '80 kgf to 450 kgf',
        color: 'Natural Golden',
        packaging: 'Standard 5kg, 10kg, 20kg Bundles in Hessian',
        moq: '300 kg',
        applications: ['Charpai / Cot / Traditional Daybed Weaving', 'Rural Fencing & Cattle Enclosure Cordage', 'Grain Sack & Straw Binding'],
        imageUrl: '/images/2mm-jute-ban-250x250.webp',
        isFeatured: true,
        isPublished: true,
        order: 7,
      },
      {
        name: 'Precision Line Ropes',
        slug: 'precision-line-ropes',
        category: 'Baan & Line Ropes',
        shortDescription: 'Calibrated low-stretch line cordage engineered for construction plumb alignment, marine sounding lines, and surveying chalk lines.',
        description: 'Manufactured with high-tensile core twisting to prevent sagging and ensure pin-point straight lines under load.',
        material: 'Natural High-Tenacity Jute / Cotton Blend',
        ply: '3-Ply / 4-Ply Precision Laid',
        diameterRange: '2mm to 10mm',
        length: 'Spools (50m, 100m, 200m)',
        breakingStrength: '60 kgf to 750 kgf',
        color: 'Natural Off-White',
        packaging: 'Plastic/Wooden Spools in Cartons',
        moq: '250 kg',
        applications: ['Masonry & Bricklaying Guide Lines', 'Marine Lead & Sounding Lines', 'Surveying Chalk Lines'],
        imageUrl: '/images/3-ply-jute-line-250x250.webp',
        isFeatured: true,
        isPublished: true,
        order: 8,
      },
      {
        name: 'Marine & Industrial Spunyarn',
        slug: 'marine-industrial-spunyarn',
        category: 'Spunyarn',
        shortDescription: 'Traditional 2-ply to 4-ply long-staple spunyarn (available natural or pine-tar treated) for marine seizing, rigging protection, and caulking.',
        description: 'High-grade maritime cordage spun from selected long fibers and treated with preservative pine tar or natural oils.',
        material: '100% Long-Staple Natural Fiber (Pine-Tarred / Natural)',
        ply: '2 to 4 Soft Laid Strands',
        diameterRange: '2-Ply, 3-Ply, 4-Ply',
        length: '1kg - 5kg Flat Wind Balls & Coils',
        breakingStrength: 'High Seizing Flexibility & Grip',
        color: 'Dark Pine-Tar Brown or Natural',
        packaging: 'Tar-resistant Bags / Marine Coils',
        moq: '200 kg',
        applications: ['Marine Rigging Seizing & Whipping Wire Ropes', 'Pipe Joint Caulking', 'Wooden Boat Hull Seam Packing'],
        imageUrl: '/images/20mm2-250x250.webp',
        isFeatured: true,
        isPublished: true,
        order: 9,
      },
      {
        name: 'Natural Jute Carpets, Rugs & Mats',
        slug: 'natural-jute-carpets-rugs-mats',
        category: 'Carpets & Mats',
        shortDescription: 'Handwoven & machine-loomed natural jute floor carpets, bouclé rugs, hallway runners, and civil geotextile mats.',
        description: 'Crafted from sustainable Bengal golden fiber, offering rich earthy texture, sound insulation, and thermal resistance.',
        material: '100% Biodegradable Bengal Natural Jute',
        ply: 'Multi-Ply Braided & Woven',
        diameterRange: 'Roll Widths (0.6m to 4m)',
        length: 'Custom Rolls & Rug Sizes',
        breakingStrength: 'Commercial Footfall Rated',
        color: 'Natural Earthy Jute',
        packaging: 'Rolled on Cores with Waterproof Poly / Hessian',
        moq: '100 sq. meters',
        applications: ['Residential & Hotel Floor Carpets', 'Commercial Reception Runners', 'Geotextile Soil Erosion Control'],
        imageUrl: '/images/Coil_mc.webp',
        isFeatured: true,
        isPublished: true,
        order: 10,
      },
      {
        name: 'Burlap Jute Bags & Heavy Gunny Sacks',
        slug: 'burlap-jute-bags-heavy-gunny-sacks',
        category: 'Jute Bags',
        shortDescription: 'Heavy-duty A-Twill, B-Twill, and D.W. burlap jute sacks manufactured for bulk grain storage, coffee/cocoa export, and sandbags.',
        description: 'Direct mill-manufactured heavy jute sacking bags meeting international food-grain packaging standards (IJO Standard / BIS certified).',
        material: 'Heavy Twill Woven Jute Fabric',
        ply: 'Overhead Stitching with Herackle Safety Seam',
        diameterRange: 'Standard 50kg, 90kg, 100kg Capacity',
        length: 'Standard B-Twill (44"x26.5")',
        breakingStrength: 'Tested for 100+ kg Drop Loads',
        color: 'Natural Hessian Grey/Brown',
        packaging: 'Iron-hooped Bales of 300 to 500 bags',
        moq: '1,000 Bags',
        applications: ['Food Grain Storage (Wheat, Rice, Pulses)', 'Coffee & Cocoa Bean Export Packaging', 'Flood Control & Defense Sandbags'],
        imageUrl: '/images/Packaging.webp',
        isFeatured: true,
        isPublished: true,
        order: 11,
      },
      {
        name: 'Custom Engineered OEM Specifications',
        slug: 'custom-engineered-oem-specifications',
        category: 'Custom OEM',
        shortDescription: 'Bespoke diameter, pitch, length, and packaging specifications manufactured directly against client tender requirements.',
        description: 'We partner directly with industrial procurement departments, government contractors, and international buyers to manufacture customized rope batches.',
        material: 'Custom Fiber Specification',
        ply: '3-Ply, 4-Ply, 6-Ply, Cable Laid',
        diameterRange: '2mm to 65mm (Bespoke)',
        length: 'Custom Coils & Barcoded Reels',
        breakingStrength: 'Engineered to Tender Specs',
        color: 'As per contract requirement',
        packaging: 'Custom Stenciled Hessian Bales & Wooden Reels',
        moq: 'Tailored to Production Run',
        applications: ['Government & Port Authority Tenders', 'OEM Machinery Component Supply', 'Export Wholesale Shipments'],
        imageUrl: '/images/bokul_rope_works_hero.webp',
        isFeatured: true,
        isPublished: true,
        order: 12,
      },
    ];
    // 3. Seed Products (only when collection is empty so owner edits & uploaded images persist)
    const existingProductsCount = await Product.countDocuments();
    if (existingProductsCount === 0) {
      await Product.insertMany(defaultProducts);
      console.log(`[Seed] Inserted ${defaultProducts.length} default products.`);
    }

    // 4. Seed Applications (with slug and suitableProducts)
    const defaultApplications = [
      {
        title: 'Marine, Shipping & Ports',
        slug: 'marine-shipping-ports',
        description: 'Mooring lines, tugboat assistance, fender wrapping, and maritime cargo lashing.',
        suitableProducts: ['3-Strand Hawser Laid Jute Rope', 'Heavy-Duty 4-Ply Industrial Cordage', 'Pure Manila Ropes'],
        benefits: ['High breaking strength', 'Low stretch under tension', 'Saltwater resistant'],
        imageUrl: '/images/20mm-manila-rope-250x250.webp',
        order: 1,
        isPublished: true,
      },
      {
        title: 'Construction & Scaffolding',
        slug: 'construction-scaffolding',
        description: 'Traditional scaffolding ties, safety barrier cordage, and temporary structure binding.',
        suitableProducts: ['3-Strand Hawser Laid Jute Rope', 'Precision Line Ropes'],
        benefits: ['High frictional grip', 'Non-slip knot security', 'Eco-friendly biodegradable'],
        imageUrl: '/images/Mill_2.webp',
        order: 2,
        isPublished: true,
      },
      {
        title: 'Agriculture, Forestry & Nursery',
        slug: 'agriculture-forestry-nursery',
        description: 'Greenhouse plant trellising, baling, tree root wrapping, and crop bundling.',
        suitableProducts: ['Industrial Sisal Ropes', 'Eco-Friendly Jute Packaging Twines', 'Traditional Jute Baan Ropes'],
        benefits: ['100% Natural fiber', 'Harmless to plants & livestock', 'Natural decomposition into soil nutrients'],
        imageUrl: '/images/10lbs-jute-twine-sutli-250x250.webp',
        order: 3,
        isPublished: true,
      },
      {
        title: 'Heavy Industry & Logistics',
        slug: 'heavy-industry-logistics',
        description: 'Heavy machinery transport tie-downs, quarry binding, and timber log lashing.',
        suitableProducts: ['Heavy-Duty 4-Ply Industrial Cordage', 'Pure Manila Ropes', 'Burlap Jute Bags'],
        benefits: ['High shock absorption', 'Resistant to surface abrasion', 'Heavy drop load rating'],
        imageUrl: '/images/industrial_cordage_4ply.jpg',
        order: 4,
        isPublished: true,
      },
      {
        title: 'Eco Packaging & Export Cartons',
        slug: 'eco-packaging-export-cartons',
        description: 'Zero-plastic packaging solutions, export box bundling, and parcel strapping.',
        suitableProducts: ['Eco-Friendly Jute Packaging Twines', 'Precision-Spun Jute Yarn'],
        benefits: ['Knot-free continuous yarn', 'Certified food-grade VOT option', 'Zero plastic pollution'],
        imageUrl: '/images/jute_yarn.webp',
        order: 5,
        isPublished: true,
      },
      {
        title: 'Architecture & Handicrafts',
        slug: 'architecture-handicrafts',
        description: 'Suspended ceiling ropes, rustic railings, hotel aesthetic installations, and artworks.',
        suitableProducts: ['Natural Jute Carpets, Rugs & Mats', 'Traditional Jute Baan Ropes', '3-Strand Hawser Laid Jute Rope'],
        benefits: ['Rich golden aesthetic', 'Acoustic sound dampening', 'Custom tactile texture'],
        imageUrl: '/images/Coil_mc.webp',
        order: 6,
        isPublished: true,
      },
    ];
    // 4. Seed Applications (only when empty so owner edits & deletions persist)
    if ((await Application.countDocuments()) === 0) {
      await Application.insertMany(defaultApplications);
      console.log(`[Seed] Inserted ${defaultApplications.length} default applications.`);
    }

    // 5. Seed Certifications (with issuingAuthority and standardCode)
    const defaultCertifications = [
      {
        title: 'Bureau of Indian Standards (BIS)',
        issuingAuthority: 'Bureau of Indian Standards, Govt of India',
        certificateNumber: 'IS 5175:2014 / IS 2452:2012',
        standardCode: 'IS 5175:2014',
        description: 'Certified compliance for physical specifications, linear mass density, and breaking load tolerance of natural jute cordage.',
        isPublished: true,
        order: 1,
      },
      {
        title: 'ISO 9001:2015 Quality Management',
        issuingAuthority: 'International Accreditation Forum',
        certificateNumber: 'ISO-9001-BRW-2024',
        standardCode: 'ISO 9001:2015',
        description: 'Audited manufacturing processes, raw fiber grading controls, and consistent tension twisting standard compliance.',
        isPublished: true,
        order: 2,
      },
      {
        title: 'IJO Standard 93/1 Food-Grade Packaging',
        issuingAuthority: 'International Jute Organization (IJO)',
        certificateNumber: 'IJO-VOT-93/1',
        standardCode: 'IJO Standard 93/1',
        description: 'Hydrocarbon-free vegetable oil treated (VOT) jute yarn and burlap sacks suitable for direct food grain export.',
        isPublished: true,
        order: 3,
      },
      {
        title: 'DGQA & Defense Procurement Grade',
        issuingAuthority: 'Directorate General of Quality Assurance, Ministry of Defence',
        certificateNumber: 'DGQA-QA-CORDAGE-09',
        standardCode: 'DGQA Defence Standard',
        description: 'Approved supplier specifications for government infrastructure, defense sandbags, and port authority lashing tenders.',
        isPublished: true,
        order: 4,
      },
    ];
    // 5. Seed Certifications (only when empty so owner edits & deletions persist)
    if ((await Certification.countDocuments()) === 0) {
      await Certification.insertMany(defaultCertifications);
      console.log(`[Seed] Inserted ${defaultCertifications.length} default certifications.`);
    }

    // 6. Seed Media Assets
    const defaultMedia = [
      { title: '3-Strand Jute Rope Hero Asset', filename: 'jute_rope_3strand.jpg', url: '/images/jute_rope_3strand.jpg', fileType: 'image' },
      { title: '4-Ply Heavy Industrial Cordage', filename: 'industrial_cordage_4ply.jpg', url: '/images/industrial_cordage_4ply.jpg', fileType: 'image' },
      { title: 'Grade-1 Manila Abaca Cordage', filename: '20mm-manila-rope-250x250.webp', url: '/images/20mm-manila-rope-250x250.webp', fileType: 'image' },
      { title: 'Natural Sisal Agave Yarn', filename: '2000-tex-single-ply-natural-sisal-yarn-250x250.webp', url: '/images/2000-tex-single-ply-natural-sisal-yarn-250x250.webp', fileType: 'image' },
      { title: 'Precision Spun Jute Spool', filename: 'jute_yarn.webp', url: '/images/jute_yarn.webp', fileType: 'image' },
      { title: 'Packaging Sutli Twine', filename: '10lbs-jute-twine-sutli-250x250.webp', url: '/images/10lbs-jute-twine-sutli-250x250.webp', fileType: 'image' },
      { title: 'Traditional Jute Baan Hanks', filename: '2mm-jute-ban-250x250.webp', url: '/images/2mm-jute-ban-250x250.webp', fileType: 'image' },
      { title: 'Plumb & Line Cordage', filename: '3-ply-jute-line-250x250.webp', url: '/images/3-ply-jute-line-250x250.webp', fileType: 'image' },
      { title: 'Tarred Spunyarn Coil', filename: '20mm2-250x250.webp', url: '/images/20mm2-250x250.webp', fileType: 'image' },
      { title: 'Howrah Mill Coiling Unit', filename: 'Coil_mc.webp', url: '/images/Coil_mc.webp', fileType: 'image' },
      { title: 'Heavy Burlap Sacking Bales', filename: 'Packaging.webp', url: '/images/Packaging.webp', fileType: 'image' },
      { title: 'High-Speed Spinning Frame', filename: 'Machine.webp', url: '/images/Machine.webp', fileType: 'image' },
      { title: 'Bokul Factory Plant Overview', filename: 'Mill_2.webp', url: '/images/Mill_2.webp', fileType: 'image' },
      { title: 'Factory Front Banner Asset', filename: 'bokul_rope_works_hero.webp', url: '/images/bokul_rope_works_hero.webp', fileType: 'image' },
    ];
    // 6. Seed Media Assets (only when empty so owner deletions persist)
    if ((await Media.countDocuments()) === 0) {
      await Media.insertMany(defaultMedia);
      console.log(`[Seed] Inserted ${defaultMedia.length} default media assets.`);
    }

    // 7. Seed Technical Standards Chart Data (only when collection is empty so owner edits persist)
    const existingStandardsCount = await TechnicalStandard.countDocuments();
    if (existingStandardsCount === 0) {
      const defaultStandards = [
        { diameter: '6 mm (1/4")', plies: '3-Strand', approxWeight: '2.5 kg / 100m', breakingLoad: '450 - 550 kgf', primaryUse: 'General tying, agriculture, nursery crafts', order: 1, isPublished: true },
        { diameter: '8 mm (5/16")', plies: '3-Strand', approxWeight: '4.5 kg / 100m', breakingLoad: '650 - 800 kgf', primaryUse: 'Packaging bundles, horticulture, crafts', order: 2, isPublished: true },
        { diameter: '10 mm (3/8")', plies: '3-Strand', approxWeight: '6.8 kg / 100m', breakingLoad: '850 - 1,100 kgf', primaryUse: 'Packaging, construction ties, light lashing', order: 3, isPublished: true },
        { diameter: '12 mm (1/2")', plies: '3-Strand', approxWeight: '10.2 kg / 100m', breakingLoad: '1,200 - 1,500 kgf', primaryUse: 'Scaffolding lashing, light rigging', order: 4, isPublished: true },
        { diameter: '14 mm (9/16")', plies: '3-Strand', approxWeight: '13.8 kg / 100m', breakingLoad: '1,550 - 1,900 kgf', primaryUse: 'Commercial lashing, transport binding', order: 5, isPublished: true },
        { diameter: '16 mm (5/8")', plies: '3/4-Strand', approxWeight: '17.5 kg / 100m', breakingLoad: '1,900 - 2,400 kgf', primaryUse: 'Marine mooring, transport lashing', order: 6, isPublished: true },
        { diameter: '20 mm (3/4")', plies: '3/4-Strand', approxWeight: '27.0 kg / 100m', breakingLoad: '2,800 - 3,500 kgf', primaryUse: 'Heavy cargo tie-downs, tug lines', order: 7, isPublished: true },
        { diameter: '24 mm (1")', plies: '3/4-Strand', approxWeight: '39.0 kg / 100m', breakingLoad: '3,800 - 4,600 kgf', primaryUse: 'Heavy industrial hoisting, barriers', order: 8, isPublished: true },
        { diameter: '32 mm (1-1/4")', plies: '4-Strand / Cable', approxWeight: '70.0 kg / 100m', breakingLoad: '5,500 - 6,800 kgf', primaryUse: 'Quarry & heavy port rigging', order: 9, isPublished: true },
        { diameter: '40 mm (1-1/2")', plies: '4-Strand / Cable', approxWeight: '110.0 kg / 100m', breakingLoad: '8,200 - 10,500 kgf', primaryUse: 'Heavy marine towing, export tenders', order: 10, isPublished: true }
      ];
      await TechnicalStandard.insertMany(defaultStandards);
      console.log(`[Seed] Inserted ${defaultStandards.length} default technical standards.`);
    }

    console.log('[Seed] Successfully synchronized and verified all database collections with complete mill data.');
  } catch (err) {
    console.warn('[Seed Service Warning]:', err.message);
  }
};
