import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import '../styles/Contact.css';

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await emailjs.sendForm(
        'service_8f0j6qk', // À remplacer par votre Service ID
        'template_zyzickq',
        formRef.current,
        'YvqU1mDfoliFuoKMN'
      );
      setSuccess(true);
      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      setError('Une erreur est survenue. Veuillez réessayer.');
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title animate-fade-in">Contact</h2>
        <p className="section-description animate-fade-in delay-100">
          N'hésitez pas à me contacter pour discuter de vos projets
        </p>

        <div className="contact-content">
          <div className="contact-info animate-fade-in delay-200">
            <div className="contact-card">
              <h3>Discutons de votre projet</h3>
              <p>
                Je suis toujours ouvert à discuter de nouveaux projets, idées
                créatives ou opportunités de collaboration.
              </p>
              <div className="contact-details">
                <div className="contact-item hover-lift">
                  <i className="fas fa-envelope"></i>
                  <span>max.deroubaix@gmail.com</span>
                </div>
                <div className="contact-item hover-lift">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Paris, France</span>
                </div>
              </div>
              <div className="social-links">
                <a
                  href="https://www.linkedin.com/in/maxderoubaix/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-linkedin"></i>
                </a>
                <a
                  href="https://github.com/Pacifistera"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-github"></i>
                </a>
              </div>
            </div>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="contact-form animate-fade-in delay-300"
          >
            <div className="form-group">
              <label htmlFor="name">Nom</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Votre nom"
                className="hover-glow"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Votre email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Sujet</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                placeholder="Sujet de votre message"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                placeholder="Votre message"
                rows="5"
              ></textarea>
            </div>

            {error && <div className="error-message">{error}</div>}
            {success && (
              <div className="success-message">
                Message envoyé avec succès !
              </div>
            )}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Envoi en cours...' : 'Envoyer le message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
