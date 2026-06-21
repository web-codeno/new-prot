import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';

export default function HomePage() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section id="home" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0A0A0B',
        paddingTop: '5rem',
        backgroundImage: 'linear-gradient(135deg, #0A0A0B 0%, #111113 100%)',
      }}>
        <div className="container-max" style={{ textAlign: 'center' }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            color: '#F0F0F5',
            marginBottom: '1rem',
            lineHeight: 1.2,
          }}>
            Nexify — One Hub for All Your Digital Needs
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: '#8A8A9A',
            marginBottom: '2rem',
            maxWidth: '600px',
            margin: '0 auto 2rem',
          }}>
            Professional digital design and development services for modern businesses
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{
              backgroundColor: '#00D4AA',
              color: '#0A0A0B',
              padding: '1rem 2rem',
              borderRadius: '0.375rem',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '1rem',
            }}>
              View Pricing
            </button>
            <button style={{
              backgroundColor: 'transparent',
              color: '#00D4AA',
              padding: '1rem 2rem',
              borderRadius: '0.375rem',
              border: '1px solid #00D4AA',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '1rem',
            }}>
              Chat on WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{
        padding: '4rem 0',
        backgroundColor: '#111113',
        borderTop: '1px solid #1E1E22',
      }}>
        <div className="container-max">
          <h2 style={{ fontSize: '2.5rem', color: '#F0F0F5', textAlign: 'center', marginBottom: '3rem' }}>
            Why Choose Nexify?
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
          }}>
            {[
              { title: '100+', subtitle: 'Projects Completed', icon: '✦' },
              { title: '50+', subtitle: 'Satisfied Clients', icon: '✦' },
              { title: 'Fast', subtitle: 'Delivery', icon: '⚡' },
              { title: '24/7', subtitle: 'Support', icon: '🛡' },
            ].map((stat, i) => (
              <div key={i} style={{
                padding: '2rem',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '0.5rem',
                textAlign: 'center',
              }}>
                <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{stat.icon}</p>
                <p style={{ fontSize: '1.8rem', color: '#00D4AA', fontWeight: '700', marginBottom: '0.5rem' }}>
                  {stat.title}
                </p>
                <p style={{ color: '#8A8A9A' }}>{stat.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{
        padding: '4rem 0',
        backgroundColor: '#0A0A0B',
      }}>
        <div className="container-max">
          <h2 style={{ fontSize: '2.5rem', color: '#F0F0F5', textAlign: 'center', marginBottom: '3rem' }}>
            Our Services
          </h2>
          <p style={{ textAlign: 'center', color: '#8A8A9A', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
            Comprehensive digital solutions tailored to your business needs
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
          }}>
            {[
              { title: 'Web Development', description: 'Custom websites and web applications' },
              { title: 'UI/UX Design', description: 'Beautiful and intuitive user experiences' },
              { title: 'Logo Design', description: 'Memorable brand identity' },
              { title: 'Graphics Design', description: 'Professional visual content' },
              { title: 'Social Media', description: 'Content creation and management' },
              { title: 'Consulting', description: 'Strategic digital guidance' },
            ].map((service, i) => (
              <div key={i} style={{
                padding: '2rem',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '0.5rem',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 212, 170, 0.1)';
                e.currentTarget.style.boxShadow = '0 0 30px #00D4AA33';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              >
                <h3 style={{ color: '#F0F0F5', marginBottom: '0.5rem' }}>{service.title}</h3>
                <p style={{ color: '#8A8A9A', fontSize: '0.95rem' }}>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{
        padding: '4rem 0',
        backgroundColor: '#111113',
        borderTop: '1px solid #1E1E22',
      }}>
        <div className="container-max">
          <h2 style={{ fontSize: '2.5rem', color: '#F0F0F5', textAlign: 'center', marginBottom: '3rem' }}>
            Simple, Transparent Pricing
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            maxWidth: '1000px',
            margin: '0 auto',
          }}>
            {[
              { name: 'Starter', price: 'PKR 25,000', items: ['5 Page Website', 'Mobile Responsive', 'Basic SEO'] },
              { name: 'Professional', price: 'PKR 50,000', items: ['10 Page Website', 'Mobile Responsive', 'Advanced SEO', 'Email Integration'] , popular: true },
              { name: 'Enterprise', price: 'Custom', items: ['Unlimited Pages', 'Custom Features', 'Premium Support', 'Analytics Dashboard'] },
            ].map((plan, i) => (
              <div key={i} style={{
                padding: '2rem',
                backgroundColor: plan.popular ? 'rgba(0, 212, 170, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                border: plan.popular ? '2px solid #00D4AA' : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '0.5rem',
                position: 'relative',
              }}>
                {plan.popular && (
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: '#00D4AA',
                    color: '#0A0A0B',
                    padding: '0.25rem 1rem',
                    borderRadius: '0.25rem',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                  }}>
                    POPULAR
                  </div>
                )}

                <h3 style={{ color: '#F0F0F5', marginBottom: '0.5rem' }}>{plan.name}</h3>
                <p style={{ fontSize: '1.5rem', color: '#00D4AA', fontWeight: '700', marginBottom: '1.5rem' }}>
                  {plan.price}
                </p>

                <ul style={{ listStyle: 'none', padding: 0, marginBottom: '1.5rem' }}>
                  {plan.items.map((item, j) => (
                    <li key={j} style={{ color: '#8A8A9A', marginBottom: '0.5rem' }}>
                      ✓ {item}
                    </li>
                  ))}
                </ul>

                <button style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: plan.popular ? '#00D4AA' : 'transparent',
                  color: plan.popular ? '#0A0A0B' : '#00D4AA',
                  border: plan.popular ? 'none' : '1px solid #00D4AA',
                  borderRadius: '0.375rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{
        padding: '4rem 0',
        backgroundColor: '#0A0A0B',
      }}>
        <div className="container-max">
          <h2 style={{ fontSize: '2.5rem', color: '#F0F0F5', textAlign: 'center', marginBottom: '3rem' }}>
            Get In Touch
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            maxWidth: '800px',
            margin: '0 auto',
          }}>
            {/* Contact Form */}
            <div style={{
              padding: '2rem',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '0.5rem',
            }}>
              <h3 style={{ color: '#F0F0F5', marginBottom: '1.5rem' }}>Send us a Message</h3>
              <form>
                <div style={{ marginBottom: '1rem' }}>
                  <input
                    type="text"
                    placeholder="Your Name"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '0.375rem',
                      color: '#F0F0F5',
                      fontFamily: 'inherit',
                    }}
                  />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '0.375rem',
                      color: '#F0F0F5',
                      fontFamily: 'inherit',
                    }}
                  />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <textarea
                    placeholder="Your message..."
                    rows={4}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '0.375rem',
                      color: '#F0F0F5',
                      fontFamily: 'inherit',
                    }}
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    backgroundColor: '#00D4AA',
                    color: '#0A0A0B',
                    border: 'none',
                    borderRadius: '0.375rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* WhatsApp Card */}
            <div style={{
              padding: '2rem',
              backgroundColor: 'rgba(0, 212, 170, 0.1)',
              border: '2px solid #00D4AA',
              borderRadius: '0.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              textAlign: 'center',
            }}>
              <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>💬</p>
              <h3 style={{ color: '#F0F0F5', marginBottom: '1rem' }}>Prefer WhatsApp?</h3>
              <p style={{ color: '#8A8A9A', marginBottom: '1.5rem' }}>
                Chat with us directly on WhatsApp for quick responses
              </p>
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  padding: '0.75rem 1.5rem',
                  backgroundColor: '#00D4AA',
                  color: '#0A0A0B',
                  textDecoration: 'none',
                  borderRadius: '0.375rem',
                  fontWeight: '600',
                }}
              >
                Chat Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
