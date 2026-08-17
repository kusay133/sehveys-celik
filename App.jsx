import './App.css'
import heroImage from './assets/works/WhatsApp Image 2026-08-17 at 12.25.54.jpeg'
import projectImage1 from './assets/works/WhatsApp Image 2026-08-17 at 12.19.14 (2).jpeg'
import projectImage2 from './assets/works/WhatsApp Image 2026-08-17 at 12.19.15.jpeg'
import projectImage3 from './assets/works/WhatsApp Image 2026-08-17 at 12.25.55 (1).jpeg'
import projectImage4 from './assets/works/WhatsApp Image 2026-08-17 at 12.25.55 (2).jpeg'

const services = [
  {
    icon: '🏗️',
    title: 'Çelik Konstrüksiyon',
    description: 'Endüstriyel ve ticari alanlarda güvenli ve dayanıklı çelik yapı çözümleri.',
  },
  {
    icon: '🚪',
    title: 'Demir Kapı ve Ferforje',
    description: 'Güvenlik, estetik ve kalite odaklı özel kapı ve ferforje üretimi.',
  },
  {
    icon: '🪜',
    title: 'Merdiven ve Korkuluk',
    description: 'Modern ve standartlara uygun merdiven, korkuluk ve dekoratif metal işçiliği.',
  },
  {
    icon: '🛒',
    title: 'Metal Arabalar / Özel İmalat',
    description: 'İhtiyaca özel metal taşıma ve üretim çözümleri.',
  },
  {
    icon: '🔧',
    title: 'Kaynak ve Metal İmalat',
    description: 'Yüksek hassasiyetle yapılan kaynak ve metal imalat hizmetleri.',
  },
  {
    icon: '🏭',
    title: 'Fabrika ve Depo Çelik Yapıları',
    description: 'Fabrika, depo ve saha yapılarında sağlam çelik yapılar inşa ediyoruz.',
  },
]

const projects = [
  {
    image: projectImage1,
    title: 'Çelik Konstrüksiyon',
    description: 'Fabrika ve depo çelik yapı imalatı ve montajı.',
  },
  {
    image: projectImage2,
    title: 'Demir Kapı',
    description: 'Güvenlik ve estetik birleşimiyle özel demir kapı üretimi.',
  },
  {
    image: projectImage3,
    title: 'Korkuluk ve Merdiven',
    description: 'Modern yaşam alanları için zarif ve sağlam metal çözümler.',
  },
  {
    image: projectImage4,
    title: 'Özel İmalat',
    description: 'Müşteriye özel tasarım ve üretim çözümleri ile farklı ihtiyaçlar.',
  },
]

const reasons = [
  'Kaliteli üretim',
  'Duyarlı ve titiz işçilik',
  'Özel ölçü ve istek bazlı üretim',
  'Montaj ve uygulama',
  'Zamanında teslimat',
  'Güvenilir iletişim',
]

const navItems = ['Anasayfa', 'Hizmetler', 'Projeler', 'İletişim']

const whatsappLink =
  'https://wa.me/905340739629?text=Merhaba%20Şehveys%20Çelik,%20teklif%20almak%20istiyorum.'

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand-block">
            <div className="brand-mark">Ş</div>
            <div>
              <p className="brand-name">Şehveys Çelik</p>
              <span className="brand-subtitle">Çelik Yapı ve Demir Doğrama</span>
            </div>
          </div>

          <nav className="main-nav" aria-label="Ana navigasyon">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}>
                {item}
              </a>
            ))}
          </nav>

          <a className="primary-button compact" href={whatsappLink} target="_blank" rel="noreferrer">
            WhatsApp'tan Teklif Al
          </a>
        </div>
      </header>

      <main>
        <section
          className="hero-section"
          id="anasayfa"
          style={{
            backgroundImage: `linear-gradient(120deg, rgba(9, 11, 14, 0.9), rgba(13, 17, 21, 0.68)), url(${heroImage})`,
          }}
        >
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Profesyonel metal imalat</span>
              <h1>
                Çelik Yapılar
                <br />
                ve Demir Doğrama
              </h1>
              <p>
                Çelik yapı, demir doğrama, korkuluk, kapı ve özel imalat çözümleri için güvenilir
                üretim ve montaj desteği sunuyoruz.
              </p>

              <div className="cta-row">
                <a className="primary-button" href={whatsappLink} target="_blank" rel="noreferrer">
                  WhatsApp'tan Teklif Al
                </a>
                <a className="secondary-button" href="#projeler">
                  Projelerimizi İncele
                </a>
              </div>

              <ul className="hero-points" aria-label="Öne çıkan özellikler">
                <li>Özel üretim</li>
                <li>Montaj</li>
                <li>Dayanıklı malzeme</li>
              </ul>
            </div>

            <div className="hero-visual" aria-label="İş sahası görseli">
              <div
                className="visual-card main-card"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(15, 18, 22, 0.2), rgba(15, 18, 22, 0.05)), url(${heroImage})`,
                }}
              >
                <div className="image-overlay" />
              </div>
            </div>
          </div>
        </section>

        <section className="services-section" id="hizmetler">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Hizmetlerimiz</span>
              <h2>İhtiyacınıza uygun çözümler</h2>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article key={service.title} className="service-card">
                  <div className="service-icon" aria-hidden="true">
                    {service.icon}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section" id="projeler">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Projelerimiz</span>
              <h2>Gerçekleştirdiğimiz işlerin galerisini inceleyin</h2>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article key={project.title} className="project-card">
                  <img src={project.image} alt={project.title} />
                  <div className="project-content">
                    <span className="project-tag">{project.title}</span>
                    <p>{project.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="hakkimizda">
          <div className="container about-grid">
            <div>
              <span className="eyebrow">Biz kimiz?</span>
              <h2>Yapı ve metal imalat alanında güvenilir iş ortaklığı</h2>
            </div>

            <p>
              Şehveys Çelik, çelik yapılar, demir doğrama ve özel imalat alanında işin kalite,
              güven ve estetiğiyle birleşmesini hedefleyen profesyonel bir çalışma anlayışına sahiptir.
              Her proje için doğru çözümü üretir, uygulamayı titizlikle tamamlarız.
            </p>
          </div>
        </section>

        <section className="why-us-section" id="neden-biz">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Neden Biz?</span>
              <h2>Çalışma prensibimiz</h2>
            </div>

            <div className="reasons-grid">
              {reasons.map((reason, index) => (
                <div key={reason} className="reason-item">
                  <span className="reason-number">0{index + 1}</span>
                  <p>{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="iletisim">
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="eyebrow">İletişim</span>
              <h2>İhtiyacınız için hemen bizimle iletişime geçin</h2>
              <p>
                Projeniz için detaylı bilgi almak, fiyat teklifi istemek veya montaj süreci hakkında
                görüşmek için bizimle iletişime geçebilirsiniz.
              </p>

              <div className="contact-list">
                <a href="tel:+905340739629">📞 +90 534 073 96 29</a>
                <a href={whatsappLink} target="_blank" rel="noreferrer">💬 WhatsApp ile iletişim</a>
                <span>📍 Konum: Türkiye'de hizmet veriyoruz</span>
              </div>
            </div>

            <form
              className="quote-form"
              onSubmit={(event) => {
                event.preventDefault()
              }}
            >
              <h3>Teklif İste</h3>
              <input type="text" placeholder="Adınız ve Soyadınız" aria-label="Adınız ve Soyadınız" />
              <input type="tel" placeholder="Telefon Numaranız" aria-label="Telefon Numaranız" />
              <textarea rows="4" placeholder="Proje detayınızı yazın" aria-label="Proje detayınız" />
              <button type="submit">Teklif Al</button>
            </form>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
