import { useState, useEffect, useRef } from 'react';
import {
  Code2,
  Palette,
  Monitor,
  Layers,
  Globe,
  Smartphone,
  Mail,
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Database,
  Server,
  Layout,
  PenTool,
  Cpu,
  Cloud,
  Terminal,
  Brush,
  Image,
  Video,
  Sparkles,
  BarChart3,
  TrendingUp,
  FileSpreadsheet,
  Table,
  type LucideProps,
} from 'lucide-react';

// Custom brand icon components
const GithubIcon = ({ className, ...props }: LucideProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className, ...props }: LucideProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FigmaIcon = ({ className, ...props }: LucideProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
    <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
  </svg>
);

// ===================== ANIMATED SECTION WRAPPER =====================
function AnimatedSection({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ===================== SKILL BADGE =====================
function SkillBadge({ icon: Icon, label, color }: { icon: React.ElementType; label: string; color: string }) {
  return (
    <div className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300 hover:scale-105 cursor-default">
      <Icon className={`w-4 h-4 ${color}`} />
      <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{label}</span>
    </div>
  );
}

// ===================== PROJECT CARD =====================
function ProjectCard({
  image,
  category,
  title,
  description,
  tech,
  link,
  index,
}: {
  image: string;
  category: string;
  title: string;
  description: string;
  tech: string[];
  link: string;
  index: number;
}) {
  return (
    <AnimatedSection delay={index * 150}>
      <div className="group relative rounded-2xl overflow-hidden bg-slate-800/50 border border-white/10 hover:border-indigo-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10">
        <div className="relative overflow-hidden aspect-video">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/90 text-white backdrop-blur-sm">
              {category}
            </span>
          </div>
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <a
              href={link}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-medium hover:bg-white/30 transition-colors"
            >
              View Project <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
            {title}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">{description}</p>
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-700/50 text-gray-300 border border-white/5"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

// ===================== MAIN APP =====================
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#contact' },
  ];

  const skills = {
    'Full Stack Development': {
      icon: Code2,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      description:
        'Building end-to-end web applications with modern frameworks, RESTful APIs, and scalable cloud infrastructure.',
      technologies: [
        { icon: Code2, label: 'React' },
        { icon: Terminal, label: 'Node.js' },
        { icon: Database, label: 'PostgreSQL' },
        { icon: Server, label: 'Express' },
        { icon: Cloud, label: 'AWS' },
        { icon: Layout, label: 'Next.js' },
        { icon: Terminal, label: 'TypeScript' },
        { icon: Database, label: 'MongoDB' },
        { icon: Cpu, label: 'GraphQL' },
        { icon: Server, label: 'Docker' },
      ],
    },
    'UI/UX Design': {
      icon: Layers,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      description:
        'Crafting intuitive user experiences through research-driven design, wireframing, prototyping, and usability testing.',
      technologies: [
        { icon: FigmaIcon, label: 'Figma' },
        { icon: Smartphone, label: 'Responsive Design' },
        { icon: PenTool, label: 'Prototyping' },
        { icon: Monitor, label: 'Wireframing' },
        { icon: Sparkles, label: 'Design Systems' },
        { icon: Layout, label: 'User Research' },
        { icon: Smartphone, label: 'Mobile-First' },
        { icon: Sparkles, label: 'Accessibility' },
      ],
    },
    'Graphic Design': {
      icon: Brush,
      color: 'text-pink-400',
      bgColor: 'bg-pink-500/10',
      borderColor: 'border-pink-500/20',
      description:
        'Creating compelling visual identities, marketing materials, and digital assets that communicate brand stories effectively.',
      technologies: [
        { icon: Image, label: 'Brand Identity' },
        { icon: PenTool, label: 'Illustration' },
        { icon: Video, label: 'Motion Graphics' },
        { icon: Palette, label: 'Adobe Suite' },
        { icon: Image, label: 'Typography' },
        { icon: Palette, label: 'Color Theory' },
        { icon: Video, label: 'Video Editing' },
        { icon: PenTool, label: 'Logo Design' },
      ],
    },
    'Data Analysis': {
      icon: BarChart3,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/20',
      description:
        'Transforming raw data into actionable insights through statistical analysis, data visualization, and machine learning techniques. Certified in professional data analysis.',
      technologies: [
        { icon: FileSpreadsheet, label: 'Excel' },
        { icon: Terminal, label: 'Python' },
        { icon: BarChart3, label: 'Pandas' },
        { icon: Database, label: 'SQL' },
        { icon: TrendingUp, label: 'Matplotlib' },
        { icon: Table, label: 'Tableau' },
        { icon: BarChart3, label: 'NumPy' },
        { icon: Terminal, label: 'Jupyter' },
        { icon: TrendingUp, label: 'Seaborn' },
        { icon: Database, label: 'Power BI' },
      ],
    },
  };

  const projects = [
    {
      image: '/images/project-dashboard.png',
      category: 'Full Stack',
      title: 'AnalyticsPro Dashboard',
      description:
        'A comprehensive SaaS analytics platform with real-time data visualization, custom reporting, and team collaboration features.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'D3.js', 'Redis'],
      link: '#',
    },
    {
      image: '/images/project-ecommerce.png',
      category: 'Full Stack',
      title: 'LuxeShop E-Commerce',
      description:
        'Full-featured e-commerce platform with inventory management, payment processing, and an admin dashboard for store owners.',
      tech: ['Next.js', 'Stripe', 'MongoDB', 'Tailwind CSS'],
      link: '#',
    },
    {
      image: '/images/project-landing-page.png',
      category: 'UI/UX',
      title: 'CloudSync SaaS Landing Page',
      description:
        'High-converting landing page design for a cloud storage startup, featuring A/B tested layouts and conversion-optimized flows.',
      tech: ['Figma', 'React', 'Framer Motion', 'GSAP'],
      link: '#',
    },
    {
      image: '/images/project-mobile-app.png',
      category: 'UI/UX',
      title: 'FitTrack Mobile App',
      description:
        'Complete UI/UX design for a fitness tracking mobile application with habit tracking, social features, and personalized workout plans.',
      tech: ['Figma', 'Prototyping', 'User Research', 'Swift UI'],
      link: '#',
    },
    {
      image: '/images/project-branding.png',
      category: 'Graphic Design',
      title: 'HorizonTech Brand Identity',
      description:
        'Complete brand identity system including logo design, business cards, letterhead, color palette, and brand guidelines document.',
      tech: ['Illustrator', 'Photoshop', 'InDesign', 'Branding'],
      link: '#',
    },
    {
      image: '/images/hero-bg.jpg',
      category: 'Graphic Design',
      title: 'Digital Art Collection',
      description:
        'A series of abstract digital artworks exploring the intersection of technology and nature, created for a gallery exhibition.',
      tech: ['Photoshop', 'After Effects', '3D Rendering', 'Illustration'],
      link: '#',
    },
    {
      image: '/images/project-data-analysis.png',
      category: 'Data Analysis',
      title: 'Sales Analytics Dashboard',
      description:
        'End-to-end data analysis project processing 50K+ sales records. Built interactive dashboards with trend analysis, cohort segmentation, and predictive revenue modeling.',
      tech: ['Python', 'Pandas', 'Tableau', 'SQL', 'Matplotlib'],
      link: '#',
    },
    {
      image: '/images/data-analysis-viz.png',
      category: 'Data Analysis',
      title: 'Customer Behavior Analysis',
      description:
        'Comprehensive customer behavior study using statistical methods and machine learning. Delivered churn prediction models, segmentation analysis, and actionable business recommendations.',
      tech: ['Python', 'Scikit-learn', 'Seaborn', 'NumPy', 'Jupyter'],
      link: '#',
    },
    {
      image: '/images/data-course-certificate.png',
      category: 'Data Analysis',
      title: 'Data Analysis Professional Certificate',
      description:
        'Completed an intensive professional data analysis program covering statistics, data visualization, Python programming, SQL querying, and machine learning fundamentals.',
      tech: ['Python', 'SQL', 'Excel', 'Statistics', 'Machine Learning'],
      link: '#',
    },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => {
          if (activeFilter === 'Full Stack') return p.category === 'Full Stack';
          if (activeFilter === 'UI/UX') return p.category === 'UI/UX';
          if (activeFilter === 'Graphic Design') return p.category === 'Graphic Design';
          if (activeFilter === 'Data Analysis') return p.category === 'Data Analysis';
          return true;
        });

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* ==================== NAVBAR ==================== */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-slate-950/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-slate-900/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <a href="#home" className="flex items-center gap-2 group">
               <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-sm group-hover:shadow-lg group-hover:shadow-indigo-500/30 transition-shadow">
                 AM
               </div>
               <span className="font-bold text-lg hidden sm:block">
                 Ahmed<span className="text-indigo-400">Mohamed</span>
               </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-all"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="ml-4 px-5 py-2 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 transition-colors"
              >
                Let's Talk
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-b border-white/10">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="block px-4 py-3 rounded-lg text-center font-semibold bg-indigo-600 text-white mt-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Let's Talk
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ==================== HERO SECTION ==================== */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-bg.jpg"
            alt="Hero background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/80 to-slate-950" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.15),transparent_70%)]" />
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-indigo-500 animate-float opacity-60" />
        <div className="absolute top-1/3 right-20 w-3 h-3 rounded-full bg-purple-500 animate-float opacity-40" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 rounded-full bg-cyan-500 animate-float opacity-50" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-1/4 right-1/3 w-2 h-2 rounded-full bg-pink-500 animate-float opacity-30" style={{ animationDelay: '1.5s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <div className="animate-fade-in-up opacity-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-indigo-300 font-medium">Available for freelance work</span>
            </div>

            <h1 className="animate-fade-in-up opacity-0 delay-100 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
              I build{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">
                digital experiences
              </span>
              <br />
              that inspire.
            </h1>

            <p className="animate-fade-in-up opacity-0 delay-200 text-lg sm:text-xl text-gray-400 leading-relaxed mb-8 max-w-xl">
              Full Stack Developer, UI/UX Designer, Graphic Designer & Data Analyst crafting modern web applications,
              intuitive interfaces, compelling visual identities, and data-driven insights from concept to launch.
            </p>

            <div className="animate-fade-in-up opacity-0 delay-300 flex flex-wrap gap-4">
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold transition-all hover:shadow-lg hover:shadow-indigo-500/25"
              >
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 hover:border-white/40 hover:bg-white/5 font-semibold transition-all"
              >
                Get in Touch
              </a>
            </div>

            {/* Stats */}
            <div className="animate-fade-in-up opacity-0 delay-400 mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-lg">
              {[
                { value: '50+', label: 'Projects' },
                { value: '5+', label: 'Years Exp.' },
                { value: '30+', label: 'Happy Clients' },
                { value: '4', label: 'Core Skills' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-6 h-6 text-gray-500" />
          </div>
        </div>
      </section>

      {/* ==================== ABOUT SECTION ==================== */}
      <section id="about" className="py-24 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-4">
                About Me
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Turning ideas into{' '}
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  reality
                </span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
                I'm a passionate creative technologist who bridges the gap between design, development, and data.
                With expertise spanning full stack engineering, user experience design, visual storytelling, and data analysis,
                I deliver complete solutions that look beautiful, work flawlessly, and are backed by data-driven insights.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection delay={200}>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-500/10">
                  <img
                    src="/images/project-landing-page.png"
                    alt="Creative workspace"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
                {/* Certificate overlay */}
                <div className="absolute -bottom-4 -right-4 w-40 sm:w-48 rounded-xl overflow-hidden border-2 border-white/20 shadow-xl shadow-emerald-500/10">
                  <img
                    src="/images/data-course-certificate.png"
                    alt="Data Analysis Certificate"
                    className="w-full aspect-video object-cover"
                  />
                </div>
                {/* Data viz overlay */}
                <div className="absolute -top-4 -left-4 w-28 sm:w-36 rounded-xl overflow-hidden border-2 border-white/20 shadow-xl shadow-blue-500/10">
                  <img
                    src="/images/data-analysis-viz.png"
                    alt="Data Visualization"
                    className="w-full aspect-video object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl opacity-10 blur-3xl" />
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl opacity-10 blur-3xl" />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <div className="space-y-4">
                {[
                  {
                    icon: Code2,
                    title: 'Full Stack Development',
                    desc: 'I build robust, scalable web applications using modern frameworks like React, Node.js, and cloud services. From database architecture to pixel-perfect frontends, I handle the entire development lifecycle.',
                    color: 'text-blue-400',
                    bg: 'bg-blue-500/10',
                  },
                  {
                    icon: Layers,
                    title: 'UI/UX Design',
                    desc: 'I design intuitive, accessible interfaces backed by user research and data. Every interaction is carefully crafted to create seamless experiences that delight users and drive business goals.',
                    color: 'text-purple-400',
                    bg: 'bg-purple-500/10',
                  },
                  {
                    icon: Brush,
                    title: 'Graphic Design',
                    desc: 'I create compelling visual identities, marketing collateral, and digital assets that tell your brand story. From logos to social media campaigns, I bring creative visions to life.',
                    color: 'text-pink-400',
                    bg: 'bg-pink-500/10',
                  },
                  {
                    icon: BarChart3,
                    title: 'Data Analysis',
                    desc: 'I transform raw data into actionable insights using Python, SQL, and visualization tools. Certified in professional data analysis with hands-on experience in statistical modeling, machine learning, and dashboard creation.',
                    color: 'text-emerald-400',
                    bg: 'bg-emerald-500/10',
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-colors group"
                  >
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center`}>
                      <item.icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-lg mb-1 group-hover:text-indigo-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ==================== SKILLS SECTION ==================== */}
      <section id="skills" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-4">
                Skills & Expertise
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                My{' '}
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  toolkit
                </span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                A diverse set of skills that allows me to take projects from initial concept to final deployment,
                covering every aspect of the digital product lifecycle.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {Object.entries(skills).map(([title, skill], i) => (
              <AnimatedSection key={title} delay={i * 200}>
                <div
                  className={`relative p-8 rounded-2xl ${skill.bgColor} border ${skill.borderColor} hover:shadow-lg transition-all duration-300 group`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                      <skill.icon className={`w-6 h-6 ${skill.color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-white">{title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">{skill.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {skill.technologies.map((tech) => (
                      <SkillBadge key={tech.label} icon={tech.icon} label={tech.label} color={skill.color} />
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PORTFOLIO SECTION ==================== */}
      <section id="portfolio" className="py-24 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-4">
                Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Featured{' '}
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  projects
                </span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                A curated selection of my recent work across development, design, and branding.
                Each project represents my commitment to quality and attention to detail.
              </p>
            </div>
          </AnimatedSection>

          {/* Filter buttons */}
          <AnimatedSection delay={200}>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {['all', 'Full Stack', 'UI/UX', 'Graphic Design', 'Data Analysis'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeFilter === filter
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {filter === 'all' ? 'All Projects' : filter}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Project Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, i) => (
              <ProjectCard
                key={project.title + i}
                index={i}
                {...project}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROCESS SECTION ==================== */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-4">
                My Process
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                How I{' '}
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  work
                </span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                A streamlined, collaborative process that ensures every project is delivered on time, on budget,
                and above expectations.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Discovery',
                desc: 'Understanding your goals, audience, and requirements through in-depth research and consultation.',
                icon: Globe,
                color: 'from-blue-500 to-cyan-500',
              },
              {
                step: '02',
                title: 'Design',
                desc: 'Creating wireframes, prototypes, and visual designs that align with your brand and user needs.',
                icon: Palette,
                color: 'from-purple-500 to-pink-500',
              },
              {
                step: '03',
                title: 'Develop',
                desc: 'Building robust, scalable solutions using modern technologies with clean, maintainable code.',
                icon: Code2,
                color: 'from-indigo-500 to-violet-500',
              },
              {
                step: '04',
                title: 'Deploy',
                desc: 'Launching your project with thorough testing, optimization, and ongoing support for success.',
                icon: Cloud,
                color: 'from-emerald-500 to-teal-500',
              },
            ].map((item, i) => (
              <AnimatedSection key={item.step} delay={i * 150}>
                <div className="relative group text-center">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}
                  >
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="absolute top-0 right-0 text-6xl font-black text-white/[0.03] group-hover:text-white/[0.06] transition-colors">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CONTACT SECTION ==================== */}
      <section id="contact" className="py-24 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-4">
                Contact
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Let's work{' '}
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  together
                </span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Have a project in mind? I'd love to hear about it. Let's discuss how I can help bring your
                vision to life.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <AnimatedSection delay={200}>
              <div className="space-y-8">
                {[
                  { icon: Mail, label: 'Email', value: 'am3607949@gmail.com', href: 'mailto:am3607949@gmail.com' },
                  { icon: GithubIcon, label: 'GitHub', value: 'github.com/ahmedmohamed', href: '#' },
                  { icon: LinkedinIcon, label: 'LinkedIn', value: 'linkedin.com/in/ahmed-mohmed180', href: 'https://www.linkedin.com/in/ahmed-mohmed180/' },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-center gap-4 p-5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/15 hover:bg-white/[0.06] transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                      <item.icon className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">{item.label}</div>
                      <div className="text-white font-medium group-hover:text-indigo-400 transition-colors">
                        {item.value}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-600 ml-auto group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                  </a>
                ))}

                {/* Availability badge */}
                <div className="p-6 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                    <span className="font-semibold text-white">Currently Available</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    I'm currently accepting new projects and collaborations. Whether you need a complete
                    website redesign, a new web application, or stunning brand visuals — let's chat about
                    how I can help.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection delay={400}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Thank you for your message! I will get back to you soon.');
                }}
                className="space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                  <select
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                  >
                    <option value="" className="bg-slate-900">Select a topic</option>
                    <option value="web" className="bg-slate-900">Web Development</option>
                    <option value="ui" className="bg-slate-900">UI/UX Design</option>
                    <option value="graphic" className="bg-slate-900">Graphic Design</option>
                    <option value="fullstack" className="bg-slate-900">Full Project (Dev + Design)</option>
                    <option value="other" className="bg-slate-900">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project..."
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold transition-all hover:shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2"
                >
                  Send Message
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-xs">
                AM
              </div>
                <span className="font-bold">
                Ahmed<span className="text-indigo-400">Mohamed</span>
              </span>
            </div>

            <p className="text-gray-500 text-sm text-center">
              © {new Date().getFullYear()} Ahmed Mohamed. All rights reserved. Designed & developed with ❤️
            </p>

            <div className="flex items-center gap-4">
              {[
                { icon: GithubIcon, href: '#', label: 'GitHub' },
                { icon: LinkedinIcon, href: 'https://www.linkedin.com/in/ahmed-mohmed180/', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:am3607949@gmail.com', label: 'Email' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-gray-400 hover:text-white"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
