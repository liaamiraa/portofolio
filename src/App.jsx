import './App.css';
import profilePhoto from './assets/Profile.png';
import heroPhoto from './assets/foto_lia.jpeg';
import { useEffect, useState } from 'react';

const img = (path) => `${import.meta.env.BASE_URL}${encodeURI(path.replace(/^\/+/, ''))}`;

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' }
];

// Section dengan background gelap (header berganti warna otomatis)
const darkSections = ['home', 'skills', 'contact'];

const filters = [
  'All',
  'Visualization',
  'UI/UX Design',
  'Web & Mobile Development',
  'Graphic Design'
];

const skills = [
  { name: 'Python', logo: '/images/Logo/Python.png' },
  { name: 'SQL', logo: '/images/Logo/SQL.png' },
  { name: 'Tableau', logo: '/images/Logo/Tableau.png' },
  { name: 'Excel', logo: '/images/Logo/Exel.png' },
  { name: 'Figma', logo: '/images/Logo/Figma.png' },
  { name: 'Canva', logo: '/images/Logo/Canva.png' },
  { name: 'VSCode', logo: '/images/Logo/Visual Studio Code.png' },
  { name: 'Pandas', logo: '/images/Logo/Pandas.png' },
  { name: 'Jupyter', logo: '/images/Logo/Jupyter.png' },
  { name: 'Android Studio', logo: '/images/Logo/Android Studio.png' }
];

const projects = [
  {
    id: 1,
    title: 'US Superstore Sales Overview (H1 2015)',
    category: 'Visualization',
    image: '/images/Project/Dashboard Superstore.png',
    gallery: ['/images/Project/Dashboard Superstore.png'],
    about: [
      'Proyek ini merupakan visualisasi data penjualan Superstore US periode Januari hingga Juni 2015 yang dikembangkan menggunakan Tableau. Dashboard ini bertujuan untuk menganalisis performa penjualan dan profitabilitas berdasarkan wilayah, kategori produk, serta tren penjualan bulanan.',
      'Visualisasi disajikan melalui beberapa elemen interaktif, meliputi Key Performance Indicators (KPI), grafik tren penjualan bulanan berdasarkan wilayah, perbandingan total penjualan antarwilayah, analisis penjualan berdasarkan kategori produk, serta kontribusi penjualan setiap bulan.',
      'Melalui dashboard ini, pengguna dapat memperoleh gambaran mengenai performa bisnis, mengidentifikasi wilayah dan kategori produk dengan kontribusi penjualan tertinggi, serta memahami pola perubahan penjualan sebagai dasar dalam pengambilan keputusan bisnis.'
    ],
    tools: ['Tableau']
  },
  {
    id: 2,
    title: 'US Superstore Profit Map by State',
    category: 'Visualization',
    image: '/images/Project/Profit by State.png',
    gallery: ['/images/Project/Profit by State.png'],
    about: [
      'Proyek ini merupakan visualisasi data profitabilitas US Superstore periode Januari hingga Juni 2015 yang dikembangkan menggunakan Tableau. Dashboard ini bertujuan untuk menganalisis distribusi keuntungan berdasarkan wilayah geografis di setiap negara bagian Amerika Serikat.',
      'Visualisasi menggunakan peta geografis (Filled Map) dengan gradasi warna untuk menggambarkan perbedaan tingkat profit pada setiap negara bagian. Warna biru menunjukkan profit yang lebih tinggi, sedangkan warna oranye menunjukkan kondisi profit yang lebih rendah atau mengalami kerugian.',
      'Melalui visualisasi ini, pengguna dapat mengidentifikasi negara bagian dengan tingkat profit tertinggi maupun terendah, memahami persebaran keuntungan secara geografis, serta mengetahui wilayah yang berpotensi memerlukan evaluasi strategi bisnis.'
    ],
    tools: ['Tableau']
  },
  {
    id: 3,
    title: 'Retail Sales & Order Priority Dashboard',
    category: 'Visualization',
    image: '/images/Project/Sales Performance Dashboard.png',
    gallery: ['/images/Project/Sales Performance Dashboard.png'],
    about: [
      'Proyek ini merupakan dashboard visualisasi data penjualan periode Januari hingga April 2010 yang dikembangkan menggunakan Tableau. Dashboard ini bertujuan untuk memberikan gambaran menyeluruh mengenai performa penjualan dan keuntungan berdasarkan beberapa aspek bisnis.',
      'Visualisasi mencakup tren penjualan bulanan menggunakan grafik garis, perbandingan total penjualan berdasarkan departemen, analisis total keuntungan berdasarkan kategori produk, serta distribusi jumlah pesanan berdasarkan tingkat prioritas.',
      'Melalui dashboard ini, pengguna dapat mengidentifikasi perubahan tren penjualan, mengetahui departemen dengan kontribusi penjualan tertinggi, mengevaluasi kategori produk yang menghasilkan keuntungan terbesar, serta memahami distribusi prioritas pesanan. Hasil visualisasi dapat membantu proses pemantauan performa bisnis dan mendukung pengambilan keputusan berdasarkan data.'
    ],
    tools: ['Tableau']
  },
  {
    id: 4,
    title: 'HarmoniLife – Mental Wellness Application',
    category: 'UI/UX Design',
    image: '/images/Project/Harmoni Life.png',
    gallery: ['/images/Project/Harmoni Life.png'],
    link: {
      label: 'View Prototype',
      url: 'https://www.figma.com/proto/YOcXW3FalGisJhqBCqcmzJ/HarmoniLife--Copy-?node-id=2133-570&p=f&viewport=444%2C64%2C0.06&t=Bsdnze0zI7Qdmayl-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2133%3A570&page-id=0%3A1'
    },
    about: [
      'HarmoniLife merupakan konsep aplikasi mobile yang dirancang untuk membantu pengguna, khususnya remaja dan Generasi Z, dalam membangun kebiasaan hidup yang lebih sehat, positif, dan seimbang.',
      'Aplikasi ini berfokus pada kesejahteraan emosional dan gaya hidup sehari-hari melalui berbagai fitur interaktif yang membantu pengguna mengenali suasana hati, mengatur aktivitas positif, menjaga pola tidur, serta memberikan ruang untuk mengekspresikan perasaan.'
    ],
    goalsIntro: 'Tujuan utama pengembangan HarmoniLife adalah:',
    goals: [
      'Membantu pengguna lebih mengenali dan memahami kondisi emosionalnya.',
      'Mendorong terbentuknya kebiasaan positif dalam kehidupan sehari-hari.',
      'Meningkatkan kesadaran akan pentingnya menjaga keseimbangan antara kesehatan emosional dan gaya hidup.',
      'Menyediakan ruang personal yang nyaman untuk refleksi dan pengembangan diri.'
    ],
    features: [
      'Positive Activity Schedule',
      'Daily Challenges',
      'Mood Tracker',
      'Daily Boost',
      'Water Reminder',
      'Mini Games',
      'Sleep Tracker',
      'Wellness Articles',
      'Journaling Space'
    ],
    tools: ['Figma']
  },
  {
    id: 5,
    title: 'EduBuddy – AI Learning Companion',
    category: 'Web & Mobile Development',
    image: '/images/Project/EduBuddy.png',
    gallery: ['/images/Project/EduBuddy.png'],
    about: [
      'EduBuddy merupakan aplikasi pembelajaran berbasis Artificial Intelligence (AI) yang dirancang untuk membantu siswa dan mahasiswa memahami materi pembelajaran dengan cara yang lebih interaktif dan praktis.',
      'Aplikasi ini menghadirkan AI Tutor sebagai teman belajar yang dapat menjawab pertanyaan dan memberikan penjelasan mengenai berbagai materi. Selain itu, EduBuddy juga menyediakan fitur latihan soal, pembuatan kuis berdasarkan materi yang diunggah, serta evaluasi hasil belajar untuk mendukung proses pembelajaran mandiri.',
      'Dalam pengembangannya, EduBuddy menggunakan Python dengan framework Flask sebagai backend, HTML, CSS, dan JavaScript untuk frontend, serta integrasi Google Gemini API untuk mendukung fitur AI. Aplikasi juga dikembangkan dengan konsep Progressive Web App (PWA) agar dapat memberikan pengalaman penggunaan seperti aplikasi web yang dapat dipasang pada perangkat.'
    ],
    features: [
      'AI Tutor untuk membantu memahami materi pembelajaran.',
      'Quiz Generator berdasarkan materi yang diunggah.',
      'Upload materi dalam format PDF, DOCX, PPTX, dan gambar.',
      'Quiz dan evaluasi hasil belajar.',
      'Progressive Web App (PWA).'
    ],
    tools: [
      'Python',
      'Flask',
      'HTML',
      'CSS',
      'JavaScript',
      'Google Gemini API',
      'PWA'
    ]
  },
  {
    id: 6,
    title: 'GoMeal – Food Ordering Application',
    category: 'Web & Mobile Development',
    image: '/images/Project/GoMeal.png',
    gallery: ['/images/Project/GoMeal.png'],
    about: [
      'GoMeal merupakan aplikasi pemesanan makanan berbasis Android yang dikembangkan untuk memudahkan pengguna dalam melihat menu, memesan makanan, menggunakan voucher promo, dan melihat riwayat pesanan.',
      'Aplikasi ini dibuat menggunakan Android Studio dengan bahasa pemrograman Java, serta menggunakan PHP sebagai penghubung antara aplikasi dan database MySQL. API dikembangkan dan di-hosting agar data dapat diakses secara online.'
    ],
    features: [
      'Login & Register untuk akun pengguna.',
      'Menu & Food Details untuk melihat pilihan makanan.',
      'Shopping Cart untuk mengelola pesanan.',
      'Checkout untuk menyelesaikan pemesanan.',
      'Promo & Voucher untuk memberikan potongan harga.',
      'Order History untuk melihat riwayat transaksi.'
    ],
    tools: [
      'Android Studio',
      'Java',
      'PHP',
      'MySQL',
      'XAMPP',
      'cPanel Hosting',
      'REST API'
    ]
  },
  {
    id: 7,
    title: 'HIMASI – Instagram Feed Design',
    category: 'Graphic Design',
    image: '/images/Project/Open Regist - SI FEST.jpeg',
    gallery: [
      '/images/Project/Open Regist - SI FEST.jpeg',
      '/images/Project/Calling Out.png',
      '/images/Project/FEEDS SC.png'
    ],
    about: [
      'Membuat desain Instagram feeds untuk HIMASI dengan mengusung konsep visual yang berbeda pada setiap konten, mulai dari tema magical fantasy hingga pixel art. Desain menggabungkan pemilihan warna, ilustrasi, tipografi, dan elemen visual yang disesuaikan dengan identitas masing-masing kegiatan.',
      'Konten dirancang untuk menyampaikan informasi pembukaan registrasi, rangkaian acara, serta informasi media partner dan sponsor dengan tampilan yang kreatif, menarik, dan informatif.'
    ],
    tools: ['Canva']
  },
  {
    id: 8,
    title: 'HIMASI – Event Poster Design',
    category: 'Graphic Design',
    image: '/images/Project/All poster si fest.png',
    gallery: [
      '/images/Project/All poster si fest.png',
      '/images/Project/Poster SC Talkshow.png',
      '/images/Project/Poster SI FEST - Monsoonsim.png'
    ],
    about: [
      'Merancang serangkaian poster kegiatan HIMASI untuk menyampaikan informasi acara secara menarik dan informatif. Setiap poster memiliki konsep visual yang berbeda, mulai dari perpaduan warna gradasi dan ilustrasi fantasi hingga gaya retro pixel art.',
      'Desain mencakup informasi kegiatan, pembicara, jadwal, benefit, persyaratan, hingga registrasi. Pemilihan warna, tipografi, ilustrasi, dan tata letak disesuaikan dengan tema masing-masing acara agar informasi mudah dipahami sekaligus memiliki daya tarik visual.'
    ],
    tools: ['Canva']
  },
  {
    id: 9,
    title: 'Instagram Content Design – Toko Sanitas',
    category: 'Graphic Design',
    image: '/images/Project/SNT - Rice Mold Set Panda.png',
    gallery: [
      '/images/Project/SNT - Rice Mold Set Panda.png',
      '/images/Project/SNT - Cup rice Mold.png',
      '/images/Project/SNT - Cup Rice Mold2.png',
      '/images/Project/SNT - Saf-Instant Gold.jpg',
      '/images/Project/SNT - Butter Corman Pastry.png',
      '/images/Project/SNT - Cherry Bertangkai.png',
      '/images/Project/SNT - Cherry Bertangkai2.png',
      '/images/Project/SNT - Tulip Noir.jpg'
    ],
    about: [
      'Membuat desain Instagram feeds untuk Sanitas yang berfokus pada promosi produk, pengenalan produk, serta penyampaian informasi dan keunggulan produk. Desain menggabungkan foto produk, tipografi, warna, dan elemen visual yang menarik untuk menciptakan konten yang informatif sekaligus komunikatif.',
      'Konten mencakup promosi berbagai produk, tips penggunaan, informasi keunggulan produk, hingga penawaran harga. Setiap desain disesuaikan dengan karakter produk untuk memperkuat daya tarik visual dan meningkatkan ketertarikan audiens terhadap produk yang ditawarkan.'
    ],
    tools: ['Figma']
  }
];

// TODO: ganti dengan sertifikat asli. Jika punya gambar sertifikat,
// isi field image, contoh: '/images/Certificate/nama-file.png'
const certificates = [];

/* ICONS */
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
  </svg>
);

const contacts = [
  {
    id: 'email',
    icon: <MailIcon />,
    title: 'Email Saya',
    text: 'Untuk peluang kolaborasi dan proyek',
    label: 'yliaamira@gmail.com',
    href: 'mailto:yliaamira@gmail.com'
  },
  {
    id: 'linkedin',
    icon: <LinkedInIcon />,
    title: 'Terhubung di LinkedIn',
    text: 'Untuk jejaring profesional',
    label: 'Yulia Amira',
    href: 'https://www.linkedin.com/in/yulia-amira-72b113455?utm_source=share_via&utm_content=profile&utm_medium=member_android'
  },
  {
    id: 'github',
    icon: <GithubIcon />,
    title: 'Ikuti di GitHub',
    text: 'Lihat proyek terbaru saya',
    label: 'liaamiraa',
    href: 'https://github.com/liaamiraa'
  }
];

function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSection, setActiveSection] = useState('home');

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  // Highlight menu sesuai section yang sedang dilihat
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Animasi muncul saat di-scroll
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  // Popup: kunci scroll & tutup dengan Escape
  useEffect(() => {
    if (!selectedProject) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <nav
        className={`navbar ${darkSections.includes(activeSection) ? 'on-dark' : ''}`}
      >
        <div className="nav-links">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* HOME */}
      <section className="hero" id="home">
        <span className="hero-orb orb-1" aria-hidden="true" />
        <span className="hero-orb orb-2" aria-hidden="true" />

        <div className="hero-content">
          <h1>
            <span>Welcome to</span>
            <br />
            My Portofolio
          </h1>

          <h2 className="hero-subtitle">College Students.</h2>

          <p className="hero-description">
            Saya senang mengeksplorasi data, desain, dan teknologi untuk
            mengubah ide menjadi wawasan yang bermakna dan solusi digital
            yang berdampak. Lewat proses belajar dan mencoba hal baru, saya
            ingin menciptakan karya yang tidak hanya menarik secara visual,
            tetapi juga bermanfaat.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Lihat Projek
            </a>

            <a href="#contact" className="secondary-button">
              Hubungi Saya
            </a>
          </div>
        </div>

        <div className="hero-side">
          <div className="photo-glow hero-photo-wrap">
            <img
              src={heroPhoto}
              alt="Foto Yulia Amira"
              className="hero-photo"
            />
          </div>
        </div>
      </section>

      {/* ABOUT ME */}
      <section className="about-section" id="about">
        <div className="about-heading reveal">
          <h2>About Me</h2>
        </div>

        <div className="about-content reveal">
          <div className="photo-glow about-photo">
            <img src={profilePhoto} alt="Foto profil Yulia Amira" />
          </div>

          <div className="about-description">
            <p className="about-greeting">Halo, saya Yulia Amira!</p>

            <p>
              Saya mahasiswa Sistem Informasi di Universitas Budi Luhur
              yang memiliki ketertarikan pada bidang data dan teknologi.
            </p>

            <p>
              Saya senang mempelajari bagaimana data dapat diolah menjadi
              informasi yang bermakna. Selain itu, saya juga tertarik pada
              desain UI/UX serta pengembangan aplikasi dan website.
            </p>

            <p>
              Bagi saya, setiap proses belajar adalah kesempatan untuk
              berkembang, mencoba hal baru, dan menghasilkan karya yang
              bermanfaat. Saya terus meningkatkan kemampuan analisis,
              kreativitas, dan pemahaman terhadap perkembangan teknologi.
            </p>

            <a      
              href={`${import.meta.env.BASE_URL}Yulia-Amira-CV.pdf`}
              target="_blank"
              rel="noreferrer"
              className="cv-button"
            >
              View CV
            </a>
          </div>
        </div>

        {/* EDUCATION & EXPERIENCE */}
        <div className="journey-section reveal">
          <div className="journey-column">
            <h2>Education</h2>

            <div className="journey-card">
              <div className="journey-logo">
                <img
                  src={img('/images/Logo/Budi Luhur.png')}
                  alt="Budi Luhur University"
                />
              </div>
              <div className="journey-info">
                <h3>Budi Luhur University</h3>
                <p>Sistem Informasi</p>
                <span>2024 – Sekarang</span>
              </div>
            </div>

            <div className="journey-card">
              <div className="journey-logo">
                <img
                  src={img('/images/Logo/SMAN 9.jpeg')}
                  alt="SMA Negeri 9 Tangerang"
                />
              </div>
              <div className="journey-info">
                <h3>SMA 9 Tangerang</h3>
                <p>MIPA</p>
                <span>2021 – 2024</span>
              </div>
            </div>
          </div>

          <div className="journey-column">
            <h2>Experience</h2>

            <div className="journey-card">
              <div className="journey-logo">
                <img src={img('/images/Logo/HIMASI.jpeg')} alt="HIMASI" />
              </div>
              <div className="journey-info">
                <h3>Himpunan Mahasiswa Sistem Informasi</h3>
                <p>Public Relation Dept.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills-section" id="skills">
        <div className="skills-heading reveal">
          <h2>
            My <span>Skills.</span>
          </h2>
        </div>

        <div className="skills-grid reveal">
          {skills.map((skill, index) => (
            <div
              className="skill-tile"
              key={skill.name}
              title={skill.name}
              style={{ animationDelay: `${index * 0.35}s` }}
            >
              <img src={img(skill.logo)} alt={skill.name} />
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* MY PROJECTS */}
      <section className="projects-section" id="projects">
        <div className="section-heading reveal">
          <h2>
            My <span>Projects.</span>
          </h2>
        </div>

        <div className="project-filters reveal">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const isCollage =
              project.category === 'Graphic Design' &&
              project.gallery.length > 1;

            return (
              <button
                type="button"
                className="project-card"
                key={project.id}
                onClick={() => setSelectedProject(project)}
              >
                <div
                  className={`project-image ${
                    isCollage ? `collage collage-${project.gallery.length}` : ''
                  }`}
                >
                  {isCollage ? (
                    project.gallery.map((image, index) => (
                      <img
                        key={`${image}-${index}`}
                        src={img(image)}
                        alt={`${project.title} - ${index + 1}`}
                      />
                    ))
                  ) : (
                    <img src={img(project.image)} alt={project.title} />
                  )}
                  <div className="project-image-overlay">View Project</div>
                </div>

                <div className="project-info">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.about[0]}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* PROJECT DETAIL POPUP */}
        {selectedProject && (
          <div
            className="project-modal-backdrop"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                ×
              </button>

              <div className="modal-content">
                <h2>{selectedProject.title}</h2>

                {selectedProject.link && (
                  <a
                    href={selectedProject.link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="prototype-button"
                  >
                    {selectedProject.link.label}
                  </a>
                )}

                <div
                  className={`project-gallery ${
                    selectedProject.gallery.length === 1
                      ? 'single'
                      : `cols-${Math.min(selectedProject.gallery.length, 4)}`
                  }`}
                >
                  {selectedProject.gallery.map((image, index) => (
                    <img
                      key={`${image}-${index}`}
                      src={img(image)}
                      alt={`${selectedProject.title} - ${index + 1}`}
                    />
                  ))}
                </div>

                <div className="modal-project-description">
                  <h3>About The Project</h3>
                  {selectedProject.about.map((paragraph) => (
                    <p className="modal-description" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}

                  {selectedProject.goals && (
                    <>
                      <h3>Project Goals</h3>
                      <p className="modal-description">
                        {selectedProject.goalsIntro}
                      </p>
                      <ul className="modal-list">
                        {selectedProject.goals.map((goal) => (
                          <li key={goal}>{goal}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  {selectedProject.features && (
                    <>
                      <h3>Key Features</h3>
                      <ul className="modal-list">
                        {selectedProject.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  <h3>Tools &amp; Technologies</h3>
                  <div className="modal-tools">
                    {selectedProject.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* CERTIFICATES */}
      <section className="certificates-section" id="certificates">
        <div className="section-heading reveal">
          <h2>
            My <span>Certificates.</span>
          </h2>
          <p className="projects-intro">
            Sertifikat dan pencapaian yang mendukung proses belajar saya.
          </p>
        </div>

        <div className="certificates-grid reveal">
          {certificates.map((cert) => (
            <div className="certificate-card" key={cert.id}>
              <div className="certificate-media">
                {cert.image ? (
                  <img src={img(cert.image)} alt={cert.title} />
                ) : (
                  <span className="certificate-icon" aria-hidden="true">
                    ✦
                  </span>
                )}
              </div>
              <div className="certificate-info">
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
                <span>{cert.year}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="section-heading reveal">
          <h2>
            Get In <span>Touch.</span>
          </h2>
        </div>

        <div className="contact-grid reveal">
          {contacts.map((contact) => (
            <div className="contact-card" key={contact.id}>
              <div className="contact-icon">{contact.icon}</div>
              <h3>{contact.title}</h3>
              <p>{contact.text}</p>
              <a
                href={contact.href}
                target={contact.id === 'email' ? undefined : '_blank'}
                rel="noreferrer"
                className="contact-button"
              >
                {contact.label}
              </a>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Lia's Portofolio. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
