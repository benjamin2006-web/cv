// components/Contact.jsx
import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const translations = {
  en: {
    title: 'Get In Touch',
    name: 'Full Name',
    namePlaceholder: 'Enter your full name',
    email: 'Email Address',
    emailPlaceholder: 'Enter your email',
    message: 'Message',
    messagePlaceholder: 'Enter your message',
    sendGmail: 'Send via Gmail',
    sendWhatsApp: 'Send via WhatsApp',
    sending: 'Sending...',
  },
  rw: {
    title: 'Twandikire',
    name: 'Izina Ryuzuye',
    namePlaceholder: 'Andika izina ryawe',
    email: 'Imeyili',
    emailPlaceholder: 'Andika imeyili yawe',
    message: 'Ubutumwa',
    messagePlaceholder: 'Andika ubutumwa bwawe',
    sendGmail: 'Ohereza kuri Gmail',
    sendWhatsApp: 'Ohereza kuri WhatsApp',
    sending: 'Iri koherezwa...',
  },
};

const Contact = ({ language, showSuccessModal }) => {
  const t = translations[language];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = true;
    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    )
      newErrors.email = true;
    if (!formData.message.trim()) newErrors.message = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const sendViaGmail = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);
    try {
      await emailjs.send(
        'service_k2v2jfu',
        'template_xxxxxx', // Replace with your template ID
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        'LiwG5Dwpc8w9V_ZxJii3Z',
      );
      showSuccessModal();
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Email send failed:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const sendViaWhatsApp = () => {
    if (!validate()) return;
    const message = `*Portfolio Message*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A%0A*Message:*%0A${formData.message}`;
    window.open(`https://wa.me/250792098874?text=${message}`, '_blank');
    showSuccessModal();
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id='contact' className='contact-section'>
      <div className='container-custom'>
        <h2 className='section-title'>{t.title}</h2>
        <div className='contact-wrapper'>
          <form className='contact-form' onSubmit={sendViaGmail}>
            <div className='form-group'>
              <label>{t.name}</label>
              <input
                type='text'
                name='name'
                value={formData.name}
                onChange={handleChange}
                placeholder={t.namePlaceholder}
                className={errors.name ? 'error' : ''}
              />
            </div>

            <div className='form-group'>
              <label>{t.email}</label>
              <input
                type='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                placeholder={t.emailPlaceholder}
                className={errors.email ? 'error' : ''}
              />
            </div>

            <div className='form-group'>
              <label>{t.message}</label>
              <textarea
                name='message'
                rows='5'
                value={formData.message}
                onChange={handleChange}
                placeholder={t.messagePlaceholder}
                className={errors.message ? 'error' : ''}
              ></textarea>
            </div>

            <div className='form-buttons'>
              <button type='submit' className='btn-gmail' disabled={sending}>
                <i className='bi bi-envelope'></i>
                {sending ? t.sending : t.sendGmail}
              </button>
              <button
                type='button'
                className='btn-whatsapp'
                onClick={sendViaWhatsApp}
              >
                <i className='bi bi-whatsapp'></i>
                {t.sendWhatsApp}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
