import { useState, useEffect } from 'react';
import { MANUFACTURING_STEPS } from '../data/productsData';
import { fetchProcessSteps } from '../services/api';
import { IconShieldCheck } from './Icons';

export default function ManufacturingProcess({ onOpenQuote }) {
  const [liveSteps, setLiveSteps] = useState(null);

  useEffect(() => {
    let active = true;
    fetchProcessSteps()
      .then((data) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        setLiveSteps(
          data.map((st) => ({
            step: String(st.stepNumber || 1).padStart(2, '0'),
            icon: '⚙️',
            title: st.title,
            desc: st.description,
            keyParameters: Array.isArray(st.keyParameters) ? st.keyParameters : [],
          }))
        );
      })
      .catch(() => {
        // Fallback to static rich data
      });
    return () => {
      active = false;
    };
  }, []);

  const steps = liveSteps || MANUFACTURING_STEPS;

  return (
    <section id="process" className="section process-section">
      <div className="container">
        <div className="section-header">
          <div className="section-subtitle">Manufacturing Excellence</div>
          <h2 className="section-title">From Bengal Golden Fiber to Industrial Rope</h2>
          <p className="section-desc">
            Our multi-stage manufacturing process combines authentic West Bengal jute craftsmanship with mechanical precision, ensuring uniform tension, low elongation, and consistent breaking strength.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step, index) => (
            <div key={index} className="process-step-card">
              <div className="step-header">
                <span className="step-num">{step.step}</span>
                <span className="step-icon">{step.icon}</span>
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
              {Array.isArray(step.keyParameters) && step.keyParameters.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '12px' }}>
                  {step.keyParameters.map((param, pIdx) => (
                    <span
                      key={pIdx}
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        color: 'var(--primary)',
                        background: 'var(--primary-light)',
                        border: '1px solid var(--primary-border)',
                        borderRadius: '999px',
                        padding: '3px 9px',
                      }}
                    >
                      {param}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="process-quality-banner">
          <div className="p-quality-left">
            <div className="p-quality-badge">
              <IconShieldCheck size={24} />
            </div>
            <div>
              <h4>Standardized Batch Tolerances & Quality Pledge</h4>
              <p>
                Every production run undergoes strict linear mass verification and tensile strain measurement to verify consistency across bulk export consignments.
              </p>
            </div>
          </div>
          <div>
            <button className="btn-primary" onClick={() => onOpenQuote()}>
              Request Quality Certifications & Quote →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
