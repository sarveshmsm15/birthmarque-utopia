import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { CAREER_CATEGORIES } from '../data/birthmarqueData';

export function BoostModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', opacity: 0.8 }}
          aria-label="Close modal"
        >
          <X size={22} />
        </button>

        <h3 className="heading-4" style={{ marginBottom: '0.5rem' }}>
          Boost Your Brand
        </h3>
        <p className="par-4" style={{ opacity: 0.75, marginBottom: '1.5rem' }}>
          Schedule an appointment or tell us about your brand goals. We usually respond within 30 minutes.
        </p>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
            <CheckCircle2 size={46} style={{ margin: '0 auto 1rem' }} />
            <p className="heading-5">Thank you! Our Marquers will connect with you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.9rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.9rem' }}>
              <input className="modal-input" type="text" required placeholder="Full name *" />
              <input className="modal-input" type="email" required placeholder="Email ID *" />
              <input className="modal-input" type="tel" required placeholder="Mobile Number *" />
              <input className="modal-input" type="url" placeholder="Business website" />
              <input className="modal-input" type="text" placeholder="Primary Social Media Handle" />
              <input className="modal-input" type="text" placeholder="How did you hear about us?" />
            </div>

            <select className="modal-input" required defaultValue="">
              <option value="" disabled>
                Select an option *
              </option>
              <option value="360 Degrees Branding">360 Degrees Branding</option>
              <option value="Identity Manual">Identity Manual</option>
              <option value="Marketing Collaterals">Marketing Collaterals</option>
              <option value="Digital Asset Creation">Digital Asset Creation</option>
              <option value="Website Creation">Website Creation</option>
              <option value="Lead Generation">Lead Generation</option>
              <option value="Brand Shoot">Brand Shoot</option>
            </select>

            <input
              className="modal-input"
              type="text"
              placeholder="What do you want to accomplish if you were to hire us?"
            />
            <textarea
              className="modal-input"
              rows={3}
              placeholder="What do we need to know about the project?"
            />

            <button type="submit" className="button-main button-main--filled" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function EnquiryModal({ open, onClose }) {
  const [source, setSource] = useState('Google');
  const [city, setCity] = useState('Tamil Nadu');
  const [done, setDone] = useState(false);

  if (!open) return null;

  const sources = ['Google', 'An Influencer', 'A Friend', 'Youtube', 'Facebook or Instagram'];
  const regions = ['Mumbai', 'Hyderabad', 'Karnataka', 'Tamil Nadu', 'Kerala'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setDone(true);
    setTimeout(() => {
      setDone(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: '34rem' }} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', opacity: 0.8 }}
          aria-label="Close enquiry"
        >
          <X size={22} />
        </button>

        <h3 className="heading-4" style={{ marginBottom: '1.25rem' }}>
          Quick Enquiry
        </h3>

        {done ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <CheckCircle2 size={42} style={{ margin: '0 auto 0.75rem' }} />
            <p className="heading-5">Enquiry Received!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.25rem' }}>
            <div>
              <p className="par-3" style={{ marginBottom: '0.65rem', fontWeight: 500 }}>
                1. Where did you First come across Birth Marque?
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {sources.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSource(s)}
                    style={{
                      padding: '0.45rem 0.9rem',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.3)',
                      background: source === s ? '#ffffff' : 'transparent',
                      color: source === s ? '#08173e' : '#ffffff',
                      fontSize: '0.85rem',
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="par-3" style={{ marginBottom: '0.65rem', fontWeight: 500 }}>
                2. Where are you from?
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {regions.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setCity(r)}
                    style={{
                      padding: '0.45rem 0.9rem',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.3)',
                      background: city === r ? '#ffffff' : 'transparent',
                      color: city === r ? '#08173e' : '#ffffff',
                      fontSize: '0.85rem',
                    }}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="button-main button-main--filled" style={{ justifyContent: 'center' }}>
              Next
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function VideoModal({ video, onClose }) {
  if (!video) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: '58rem', padding: '1.25rem' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem' }}>
          <div>
            <div className="heading-6">{video.name || video.title}</div>
            {video.role && (
              <div className="par-4" style={{ opacity: 0.7 }}>
                {video.role}
              </div>
            )}
          </div>
          <button type="button" onClick={onClose} aria-label="Close video">
            <X size={22} />
          </button>
        </div>
        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: '0.75rem', overflow: 'hidden' }}>
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
            title={video.name || video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
          />
        </div>
      </div>
    </div>
  );
}

export function CareersModal({ open, onClose, onApply }) {
  const [selectedRole, setSelectedRole] = useState('');

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: '54rem' }} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', opacity: 0.8 }}
          aria-label="Close careers"
        >
          <X size={22} />
        </button>

        <h3 className="heading-4" style={{ marginBottom: '0.5rem' }}>
          Careers at Birth Marque
        </h3>
        <p className="par-4" style={{ opacity: 0.75, marginBottom: '1.5rem' }}>
          Join 60+ Marquers across Designing, Marketing, Sales, Client Servicing, Finance, Web Development, and Studio.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
          {CAREER_CATEGORIES.map((cat) => (
            <div
              key={cat.category}
              style={{
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: '0.85rem',
                padding: '1rem',
                background: 'rgba(255,255,255,0.04)',
              }}
            >
              <div className="heading-6" style={{ marginBottom: '0.65rem', color: '#8ab4ff' }}>
                {cat.category}
              </div>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.45rem' }}>
                {cat.roles.map((role) => (
                  <li key={role}>
                    <button
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      style={{
                        textAlign: 'left',
                        fontSize: '0.875rem',
                        opacity: selectedRole === role ? 1 : 0.82,
                        textDecoration: selectedRole === role ? 'underline' : 'none',
                      }}
                    >
                      → {role}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <span className="par-4" style={{ opacity: 0.8 }}>
            {selectedRole ? `Selected role: ${selectedRole}` : 'Select any role above or send an open application.'}
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onApply();
            }}
            className="button-main button-main--filled"
          >
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
}
