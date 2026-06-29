import { useState } from "react";
import { Switch, Route, Router as WouterRouter, Link, useParams } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import NotFound from "@/pages/not-found";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Phone,
  Mail,
  Clock,
  Download,
  TrendingUp,
  Search,
  Share2,
  PenLine,
  MousePointerClick,
  Menu,
  X,
  ArrowLeft,
  BookOpen,
  Star,
  Users,
} from "lucide-react";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";
import coursesData from "@/data/courses.json";
import aboutData from "@/data/about.json";
import siteData from "@/data/site.json";

type InlinePart = { text: string; bold?: boolean };

const queryClient = new QueryClient();

type Course = (typeof coursesData)[number];

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp className="h-5 w-5" />,
  Search: <Search className="h-5 w-5" />,
  Share2: <Share2 className="h-5 w-5" />,
  PenLine: <PenLine className="h-5 w-5" />,
  MousePointerClick: <MousePointerClick className="h-5 w-5" />,
  Mail: <Mail className="h-5 w-5" />,
};

const socialIcons: Record<string, React.ElementType> = {
  instagram: FaInstagram,
  facebook: FaFacebook,
  linkedin: FaLinkedin,
};

/* ─── Shared Navbar ─────────────────────────────────────────── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const { navbar } = siteData;

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <img src="/logo.png" alt={navbar.logoAlt} className="h-10 md:h-12 w-auto" />
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {navbar.links.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-primary transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            className="hidden md:flex bg-primary hover:bg-primary/90 text-white rounded"
            onClick={() => {
              const el = document.getElementById("courses");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            {navbar.ctaButton}
          </Button>
          <button
            className="md:hidden p-2 rounded-md text-foreground hover:bg-muted transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-border px-4 py-4 space-y-1 shadow-md">
          {navbar.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-2"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button
            className="w-full bg-primary hover:bg-primary/90 text-white rounded mt-3"
            onClick={() => setOpen(false)}
          >
            {navbar.ctaButton}
          </Button>
        </div>
      )}
    </header>
  );
}

/* ─── Shared Footer ─────────────────────────────────────────── */
function Footer() {
  const { toast } = useToast();
  const { footer } = siteData;

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    form.reset();
    toast({ title: footer.contactForm.successTitle, description: footer.contactForm.successDesc });
  };

  const socialEntries = Object.entries(footer.social) as [string, string][];

  return (
    <footer id="contact" className="bg-foreground text-white pt-12 md:pt-16 pb-8">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8 md:gap-12 mb-10 md:mb-12">
        <div className="space-y-5 md:space-y-6">
          <div className="bg-white p-2 rounded inline-block">
            <img src="/logo.png" alt={footer.tagline} className="h-9 md:h-10 w-auto" />
          </div>
          <p className="text-white/80 font-medium max-w-sm text-sm md:text-base">
            {footer.tagline}
            <span className="inline-flex gap-1 ml-2 align-middle">
              <span className="w-3 h-3 rounded-full bg-[#FF9933] inline-block" />
              <span className="w-3 h-3 rounded-full bg-white inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#138808] inline-block" />
            </span>
          </p>
          <div className="flex gap-3 md:gap-4">
            {socialEntries.map(([key, href]) => {
              const Icon = socialIcons[key];
              if (!Icon) return null;
              const label = key.charAt(0).toUpperCase() + key.slice(1);
              return (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="h-9 w-9 md:h-10 md:w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  <Icon className="h-4 w-4 md:h-5 md:w-5" />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h4 className="text-base md:text-lg font-bold mb-4 md:mb-6">{footer.headings.quickLinks}</h4>
          <ul className="space-y-2 md:space-y-3">
            {footer.quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-white/80 hover:text-secondary transition-colors text-sm md:text-base">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            className="mt-5 md:mt-6 bg-secondary hover:bg-secondary/90 text-white gap-2"
            onClick={() =>
              toast({ title: footer.downloadSuccessTitle, description: footer.downloadSuccessDesc })
            }
          >
            <Download className="h-4 w-4" />
            {footer.downloadButton}
          </Button>
        </div>

        <div>
          <h4 className="text-base md:text-lg font-bold mb-4 md:mb-6">{footer.headings.talkToExperts}</h4>
          <div className="space-y-3 md:space-y-4 mb-5 md:mb-6">
            <a href={`tel:${footer.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/80 hover:text-white transition-colors">
              <Phone className="h-4 w-4 md:h-5 md:w-5 text-secondary flex-shrink-0" />
              <span className="text-sm md:text-base">{footer.phone}</span>
            </a>
            <a href={`mailto:${footer.email}`} className="flex items-center gap-3 text-white/80 hover:text-white transition-colors">
              <Mail className="h-4 w-4 md:h-5 md:w-5 text-secondary flex-shrink-0" />
              <span className="text-sm md:text-base">{footer.email}</span>
            </a>
          </div>
          <form className="space-y-3" onSubmit={handleContact}>
            <Input required placeholder={footer.contactForm.namePlaceholder} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-10" />
            <Input required type="email" placeholder={footer.contactForm.emailPlaceholder} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 h-10" />
            <Textarea required placeholder={footer.contactForm.messagePlaceholder} className="bg-white/10 border-white/20 text-white placeholder:text-white/50 min-h-[80px]" />
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white">{footer.contactForm.submitButton}</Button>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 pt-6 md:pt-8 border-t border-white/10 text-center text-xs md:text-sm text-white/60">
        {footer.copyright}
      </div>
    </footer>
  );
}

/* ─── Course Card ───────────────────────────────────────────── */
function CourseCard({ course }: { course: Course }) {
  return (
    <div className="h-full">
      {/* <Link href={`/courses/${course.id}`} className="block h-full"> */}
        <div
          className="h-full bg-white rounded-2xl overflow-hidden flex flex-col border border-slate-100 shadow-sm"
        >
          <div className={`h-1.5 w-full flex-shrink-0 ${course.featured ? "bg-secondary" : "bg-primary/20"}`} />

          <div className="px-5 md:px-6 pt-5 md:pt-6 pb-4 flex items-start gap-3 md:gap-4">
            <div className="flex-shrink-0 w-10 h-10 md:w-11 md:h-11 rounded-xl flex items-center justify-center text-white bg-primary">
              {iconMap[course.icon] ?? <BookOpen className="h-5 w-5" />}
            </div>
            <div className="flex-1 min-w-0">
              {course.featured && (
                <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full bg-secondary text-white mb-2">
                  Featured
                </span>
              )}
              <h3 className="text-sm md:text-base font-bold text-foreground leading-snug">
                {course.title}
              </h3>
            </div>
          </div>

          <div className="px-5 md:px-6 pb-5 md:pb-6 flex flex-col flex-1">
            <p className="text-xs md:text-sm text-muted-foreground flex-1">{course.shortDesc}</p>
          </div>
        </div>
      {/* </Link> */}
    </div>
  );
}

/* ─── Hero Lead-gen Form ─────────────────────────────────────── */
function LeadForm() {
  const { toast } = useToast();
  const { leadForm } = siteData;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    form.reset();
    toast({ title: leadForm.successTitle, description: leadForm.successDesc });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-border p-6 md:p-8 max-w-md mx-auto w-full">
      <h2 className="text-xl md:text-2xl font-bold mb-5 md:mb-6 text-center text-foreground">{leadForm.title}</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-sm font-medium text-foreground block">{leadForm.fields.name}</label>
          <Input id="name" required placeholder={leadForm.fields.namePlaceholder} className="h-11 border-[#CBD5E1] rounded-md bg-white text-foreground" />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium text-foreground block">{leadForm.fields.email}</label>
          <Input id="email" type="email" required placeholder={leadForm.fields.emailPlaceholder} className="h-11 border-[#CBD5E1] rounded-md bg-white text-foreground" />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="phone" className="text-sm font-medium text-foreground block">{leadForm.fields.phone}</label>
          <Input id="phone" type="tel" required placeholder={leadForm.fields.phonePlaceholder} className="h-11 border-[#CBD5E1] rounded-md bg-white text-foreground" />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="interest" className="text-sm font-medium text-foreground block">{leadForm.fields.courseInterest}</label>
          <Select>
            <SelectTrigger id="interest" className="h-11 border-[#CBD5E1] rounded-md bg-white text-foreground w-full">
              <SelectValue placeholder={leadForm.fields.coursePlaceholder} />
            </SelectTrigger>
            <SelectContent>
              {coursesData.map((c) => (
                <SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button type="submit" className="w-full h-11 bg-primary hover:bg-primary/90 text-white rounded-md font-medium mt-2">
          {leadForm.submitButton}
        </Button>
      </form>
    </div>
  );
}

/* ─── About Section ─────────────────────────────────────────── */
function AboutSection() {
  return (
    <section id="about" className="py-14 md:py-20 bg-[#F8FAFC]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
            {aboutData.title}
          </h2>
          <div className="h-1 w-20 bg-secondary mx-auto mt-4 rounded" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-start">
          <div className="space-y-5">
            {(aboutData.paragraphs as InlinePart[][]).map((parts, pIdx) => (
              <p key={pIdx} className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {parts.map((part, i) =>
                  part.bold ? (
                    <strong key={i} className="font-semibold text-foreground">
                      {part.text}
                    </strong>
                  ) : (
                    <span key={i}>{part.text}</span>
                  )
                )}
              </p>
            ))}

            <div className="pt-4 border-t border-border">
              <h3 className="text-lg md:text-xl font-bold text-secondary mb-3">
                {aboutData.vision.title}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {aboutData.vision.text}
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border border-border md:sticky md:top-24">
            <img
              src={aboutData.image}
              alt={aboutData.imageAlt}
              className="w-full h-auto object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Home Page ─────────────────────────────────────────────── */
function Home() {
  const { hero, stats, whyUs, courses } = siteData;

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-[#F8FAFC] py-12 md:py-16 lg:py-24">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-5 md:space-y-6">
              <Badge variant="outline" className="bg-white border-primary/20 text-primary px-3 py-1 text-sm font-medium rounded-full">
                {hero.badge}
              </Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
                {hero.title}
              </h1>
              <p className="text-base md:text-lg lg:text-xl text-muted-foreground font-medium">
                {hero.subtitle}
              </p>
            </div>
            <LeadForm />
          </div>
        </section>

        {/* About Us */}
        <AboutSection />

        {/* Why DigiMegh */}
        <section className="py-14 md:py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10 md:mb-16">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
                {whyUs.title}
              </h2>
              <div className="h-1 w-20 bg-secondary mx-auto mt-4 rounded" />
            </div>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
                <img
                  src={whyUs.image}
                  alt={whyUs.imageAlt}
                  className="w-full h-auto object-cover aspect-video"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 md:gap-y-6 gap-x-4">
                {whyUs.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle className="text-secondary h-5 w-5 md:h-6 md:w-6 shrink-0 mt-0.5" />
                    <span className="text-foreground font-medium text-sm md:text-base">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-primary py-12 md:py-16 text-white relative">
          <div className="absolute top-0 left-0 w-full h-1 flex">
            <div className="flex-1 bg-[#FF9933]" />
            <div className="flex-1 bg-white" />
            <div className="flex-1 bg-[#138808]" />
          </div>
          <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-2">
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-secondary">{stat.value}</div>
                <div className="text-xs sm:text-sm md:text-base font-medium text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Courses */}
        <section id="courses" className="py-14 md:py-20 bg-[#F8FAFC]">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10 md:mb-16">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">{courses.sectionTitle}</h2>
              <div className="h-1 w-20 bg-secondary mx-auto mt-4 rounded" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7 auto-rows-fr">
              {coursesData.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

/* ─── Enroll Form (detail page) ─────────────────────────────── */
function EnrollForm({ course }: { course: Course }) {
  const { toast } = useToast();
  const { footer, courseDetail } = siteData;
  const ef = courseDetail.enrollForm;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    form.reset();
    toast({
      title: "Enrollment submitted!",
      description: `We'll contact you about "${course.title}" within 24 hours.`,
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-border overflow-hidden lg:sticky lg:top-24">
      <div className="h-1.5 w-full flex">
        <div className="flex-1 bg-primary" />
        <div className="flex-1 bg-secondary" />
      </div>

      <div className="p-5 sm:p-6 lg:p-7">
        <div className="flex items-start gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
            <Star className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-foreground leading-tight">{ef.title}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{ef.subtitle}</p>
          </div>
        </div>

        <form className="space-y-3 sm:space-y-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="enroll-name" className="text-xs font-semibold text-foreground uppercase tracking-wide block">{ef.fields.name}</label>
              <Input id="enroll-name" required placeholder={ef.fields.namePlaceholder} className="h-10 text-sm border-[#CBD5E1] rounded-lg bg-white" />
            </div>
            <div className="space-y-1">
              <label htmlFor="enroll-phone" className="text-xs font-semibold text-foreground uppercase tracking-wide block">{ef.fields.phone}</label>
              <Input id="enroll-phone" type="tel" required placeholder={ef.fields.phonePlaceholder} className="h-10 text-sm border-[#CBD5E1] rounded-lg bg-white" />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="enroll-email" className="text-xs font-semibold text-foreground uppercase tracking-wide block">{ef.fields.email}</label>
            <Input id="enroll-email" type="email" required placeholder={ef.fields.emailPlaceholder} className="h-10 text-sm border-[#CBD5E1] rounded-lg bg-white" />
          </div>

          <div className="flex items-center gap-2 bg-primary/5 border border-primary/15 rounded-lg px-3 py-2.5">
            <BookOpen className="h-4 w-4 text-primary flex-shrink-0" />
            <span className="text-xs sm:text-sm font-medium text-primary truncate">{course.title}</span>
          </div>

          <div className="hidden sm:block space-y-1">
            <label htmlFor="enroll-message" className="text-xs font-semibold text-foreground uppercase tracking-wide block">{ef.fields.message}</label>
            <Textarea id="enroll-message" placeholder={ef.fields.messagePlaceholder} className="border-[#CBD5E1] rounded-lg text-sm min-h-[72px]" />
          </div>

          <Button type="submit" className="w-full h-11 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold text-sm tracking-wide">
            {ef.submitButton}
          </Button>
        </form>

        <div className="mt-4 pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
          <a href={`tel:${footer.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors min-w-0">
            <Phone className="h-3.5 w-3.5 text-secondary flex-shrink-0" />
            <span className="truncate">{footer.phone}</span>
          </a>
          <a href={`mailto:${footer.email}`} className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors min-w-0">
            <Mail className="h-3.5 w-3.5 text-secondary flex-shrink-0" />
            <span className="truncate">{footer.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Course Detail Page ─────────────────────────────────────── */
function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const { courseDetail } = siteData;
  const course = coursesData.find((c) => c.id === id);

  if (!course) return <NotFound />;

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      <main>
        <section
          className="relative text-white overflow-hidden"
          style={{ background: "linear-gradient(135deg, #020b18 0%, #061630 45%, #0a2147 100%)" }}
        >
          <div className="absolute top-0 left-0 w-full h-1 flex z-10">
            <div className="flex-1 bg-[#FF9933]" />
            <div className="flex-1 bg-white" />
            <div className="flex-1 bg-[#138808]" />
          </div>

          <div
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
            style={{ background: "radial-gradient(circle, #1aafd0 0%, transparent 70%)" }}
          />
          <div
            className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
            style={{ background: "radial-gradient(circle, #1aafd0 0%, transparent 70%)" }}
          />
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative z-10 container mx-auto px-4 pt-6 pb-12 md:pb-16">
            <Link
              href="/#courses"
              className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-10 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              {courseDetail.backLink}
            </Link>

            <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
              <div className="flex-shrink-0">
                <div
                  className="w-20 h-20 md:w-24 md:h-24 rounded-3xl flex items-center justify-center text-white shadow-2xl"
                  style={{ background: "linear-gradient(135deg, #1aafd0 0%, #0d7fa3 100%)" }}
                >
                  <span className="[&>svg]:h-9 [&>svg]:w-9 md:[&>svg]:h-11 md:[&>svg]:w-11">
                    {iconMap[course.icon] ?? <BookOpen className="h-9 w-9" />}
                  </span>
                </div>
              </div>

              <div className="flex-1">
                {course.featured && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-secondary/20 text-secondary border border-secondary/30 mb-4 tracking-wide uppercase">
                    <Star className="h-3 w-3" />
                    Featured Course
                  </span>
                )}
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-4 tracking-tight">
                  {course.title}
                </h1>
                <p className="text-white/60 text-sm md:text-base max-w-2xl leading-relaxed">
                  {course.fullDesc}
                </p>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap gap-4">
              <div className="flex items-center gap-2.5 bg-white/8 backdrop-blur-sm border border-white/10 rounded-full px-5 py-2.5 text-sm font-medium">
                <Clock className="h-4 w-4 text-secondary flex-shrink-0" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/8 backdrop-blur-sm border border-white/10 rounded-full px-5 py-2.5 text-sm font-medium">
                <Users className="h-4 w-4 text-secondary flex-shrink-0" />
                <span>{course.language}</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/8 backdrop-blur-sm border border-white/10 rounded-full px-5 py-2.5 text-sm font-medium">
                <Star className="h-4 w-4 text-secondary flex-shrink-0" />
                <span>{courseDetail.certificateLabel}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F8FAFC]">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8 md:gap-10">

              <div className="lg:col-span-2 space-y-6 md:space-y-8">

                {/* Curriculum */}
                <div className="bg-white rounded-2xl border border-border p-6 md:p-8 shadow-sm">
                  <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <BookOpen className="h-4 w-4 text-primary" />
                    </span>
                    {courseDetail.curriculumTitle}
                  </h2>
                  <ol className="space-y-3">
                    {course.modules.map((mod, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center mt-0.5">
                          {i + 1}
                        </span>
                        <span className="text-sm md:text-base text-foreground font-medium">{mod}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Highlights */}
                <div className="bg-white rounded-2xl border border-border p-6 md:p-8 shadow-sm">
                  <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                      <Star className="h-4 w-4 text-secondary" />
                    </span>
                    {courseDetail.highlightsTitle}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {course.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                        <span className="text-sm md:text-base text-foreground font-medium">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Download Syllabus */}
                <div className="bg-white rounded-2xl border border-border p-6 md:p-8 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-foreground mb-1">{courseDetail.syllabus.title}</h3>
                    <p className="text-sm text-muted-foreground">{courseDetail.syllabus.description}</p>
                  </div>
                  <Button
                    className="bg-secondary hover:bg-secondary/90 text-white gap-2 flex-shrink-0"
                    onClick={() =>
                      toast({ title: courseDetail.syllabus.successTitle, description: courseDetail.syllabus.successDesc })
                    }
                  >
                    <Download className="h-4 w-4" />
                    {courseDetail.syllabus.button}
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-1 order-first lg:order-last">
                <EnrollForm course={course} />
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

/* ─── Router ─────────────────────────────────────────────────── */
function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/courses/:id" component={CourseDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
