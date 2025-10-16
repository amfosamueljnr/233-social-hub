import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ArrowRight, Megaphone, Printer, Camera, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroGeometric from "@/assets/social-media-marketing-concept-marketing.jpg";
import serviceDigital from "@/assets/african-american-blogger-reviewing-studio-light-camera.jpg";
import servicePrinting from "@/assets/empty-triangle-billboard.jpg";
import serviceContent from "@/assets/cute-african-american-woman-making-video-her-blog-using-tripod-mounted-digital-camera-young-female-blogger-vlogger-camera.jpg";
import customerPor from "@/assets/freelancer-desk-working-from-home-apartment-office.jpg";
import partnerPrintLounge from "@/assets/print-lounge-partner.png";
import partnerElubrand from "@/assets/elu-parnter.png";
import partnerStancomm from "@/assets/stancomm-partner.png";
import partnerAriesPress from "@/assets/aries-partner.png";

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const shapeARef = useRef<HTMLDivElement>(null);
  const shapeBRef = useRef<HTMLDivElement>(null);
  const shapeCRef = useRef<HTMLDivElement>(null);
  const [currentPartnerIndex, setCurrentPartnerIndex] = useState(0);

  const services = [
    {
      title: "Digital & Influencer Marketing",
      description: "Amplify your brand reach with strategic digital campaigns and influencer partnerships.",
      icon: Megaphone,
      image: serviceDigital,
      link: "/services#digital",
    },
    {
      title: "Printing & Branding",
      description: "Create lasting impressions with premium printing and comprehensive branding solutions.",
      icon: Printer,
      image: servicePrinting,
      link: "/services#printing",
    },
    {
      title: "Content Creation & Events",
      description: "Engage your audience with compelling content and memorable event experiences.",
      icon: Camera,
      image: serviceContent,
      link: "/services#content",
    },
  ];

  const partners = [
    { name: "Print Lounge", logo: "PL" },
    { name: "Elubrand Management", logo: "EM" },
    { name: "Stancomm", logo: "SC" },
    { name: "Aries Press Ltd", logo: "AP" },
  ];

  const workSamples = [
    { title: "Brand Campaign 2024", category: "Digital", image: serviceDigital },
    { title: "Corporate Branding", category: "Printing", image: servicePrinting },
    { title: "Product Launch Event", category: "Events", image: serviceContent },
    { title: "Social Media Strategy", category: "Digital", image: serviceDigital },
  ];

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  // GSAP ScrollTrigger parallax for hero & shapes (lazy-loaded)
  useEffect(() => {
    let plugin: any;
    const init = async () => {
      const mod = await import("gsap/ScrollTrigger");
      plugin = mod.ScrollTrigger;
      gsap.registerPlugin(plugin);
      const ctx = gsap.context(() => {
      if (!heroRef.current) return;
      gsap.to(heroRef.current, {
        yPercent: -10,
        ease: "none",
          scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      if (shapeARef.current) {
        gsap.to(shapeARef.current, {
          yPercent: -15,
          xPercent: -5,
          rotate: 8,
            scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (shapeBRef.current) {
        gsap.to(shapeBRef.current, {
          yPercent: 12,
          xPercent: 8,
          rotate: -6,
            scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (shapeCRef.current) {
        gsap.to(shapeCRef.current, {
          scale: 1.1,
          yPercent: -8,
            scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      });
      return ctx;
    };
    let ctx: any;
    init().then((c) => {
      ctx = c;
    });
    return () => ctx?.revert?.();
  }, []);

  // Partners carousel auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPartnerIndex((prev) => (prev + 1) % partners.length);
    }, 7500); // 30s / 4 partners
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[--gradient-hero]">
        {/* Geometric Background */}
        <div
          ref={heroRef}
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroGeometric})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        
        {/* Dark Overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50 z-[1]" />

        
        {/* Geometric Overlay Shapes */}
        <div className="absolute inset-0 z-[2]">
          <motion.div
            ref={shapeARef}
            animate={{ 
              rotate: [0, 5, 0],
              y: [0, -20, 0]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-10 w-48 h-48 bg-accent-green/15 backdrop-blur-sm geometric-triangle"
          />
          <motion.div
            ref={shapeBRef}
            animate={{ 
              rotate: [0, -5, 0],
              x: [0, 15, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-32 right-20 w-56 h-56 bg-accent-gold/15 backdrop-blur-sm geometric-diamond"
          />
          <motion.div
            ref={shapeCRef}
            animate={{ 
              rotate: [0, 10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 right-10 w-32 h-32 bg-primary/15 backdrop-blur-sm"
            style={{ clipPath: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)" }}
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="container-narrow text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-6 text-white text-balance leading-[1.1]"
            >
              233 Social Hub
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl lg:text-3xl text-white/95 mb-10 max-w-3xl mx-auto font-normal leading-relaxed"
            >
              Empowering Brands through Creative Digital Experiences
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button asChild variant="hero" size="lg" className="shadow-2xl">
                <a href="https://wa.me/233209289105">
                  Work With Us <ArrowRight className="ml-2" />
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted By - Mobile swipeable & md+ marquee */}
<section className="py-12 bg-secondary/30 border-y border-border/50">
  <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8">
    <p className="text-center text-xs font-semibold text-muted-foreground mb-6 uppercase tracking-widest">
      Our Partners
    </p>

    {/* Partner Logos Array */}
    {/** You can manage your logos easily here */}
    {/*
      Example folder structure:
      /assets/partners/
        - print-lounge.png
        - elubrand.png
        - stancomm.png
        - aries-press.png
    */}
    {/*
      You can add more partners by appending to the array.
    */}
    {/*
      The same data is used for both mobile (swipe) and desktop (marquee)
    */}
  </div>

  <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8">
    {/* Define partner logos */}
    {(() => {
      const partners = [
        { name: "Print Lounge", image: partnerPrintLounge },
        { name: "Elubrand Management", image: partnerElubrand },
        { name: "Stancomm", image: partnerStancomm },
        { name: "Aries Press Ltd", image: partnerAriesPress },
      ];

      return (
        <>
          {/* Mobile: swipeable, snap-based */}
          <div className="md:hidden">
            <div className="overflow-x-auto no-scrollbar">
              <div className="flex gap-6 snap-x snap-mandatory px-2">
                {partners.map((partner) => (
                  <div
                    key={partner.name}
                    className="snap-center shrink-0 w-44 flex flex-col items-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-white border border-border/40 flex items-center justify-center overflow-hidden shadow-sm">
                      <img
                        src={partner.image}
                        alt={partner.name}
                        className="object-contain w-16 h-16"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <span className="mt-3 text-xs font-medium text-foreground/80">
                      {partner.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop: continuous marquee */}
          <div className="hidden md:block relative overflow-hidden">
            <div className="whitespace-nowrap [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <div className="marquee flex items-center gap-12 pr-[50%]">
                {[...partners, ...partners].map((partner, idx) => (
                  <div
                    key={`${partner.name}-${idx}`}
                    className="inline-flex flex-col items-center"
                  >
                    <div className="w-24 h-24 rounded-full bg-white border border-border/40 flex items-center justify-center overflow-hidden shadow-sm">
                      <img
                        src={partner.image}
                        alt={partner.name}
                        className="object-contain w-20 h-20"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <span className="mt-3 text-sm font-medium text-foreground/80">
                      {partner.name}
                    </span>
                  </div>
                ))}
              </div>
              <div className="marquee flex items-center gap-12 pr-[50%]">
                {[...partners, ...partners].map((partner, idx) => (
                  <div
                    key={`${partner.name}-${idx}`}
                    className="inline-flex flex-col items-center"
                  >
                    <div className="w-24 h-24 rounded-full bg-white border border-border/40 flex items-center justify-center overflow-hidden shadow-sm">
                      <img
                        src={partner.image}
                        alt={partner.name}
                        className="object-contain w-20 h-20"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <span className="mt-3 text-sm font-medium text-foreground/80">
                      {partner.name}
                    </span>
                  </div>
                ))}
              </div>
              <div className="marquee flex items-center gap-12 pr-[50%]">
                {[...partners, ...partners].map((partner, idx) => (
                  <div
                    key={`${partner.name}-${idx}`}
                    className="inline-flex flex-col items-center"
                  >
                    <div className="w-24 h-24 rounded-full bg-white border border-border/40 flex items-center justify-center overflow-hidden shadow-sm">
                      <img
                        src={partner.image}
                        alt={partner.name}
                        className="object-contain w-20 h-20"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <span className="mt-3 text-sm font-medium text-foreground/80">
                      {partner.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      );
    })()}
  </div>
</section>


      {/* About Preview */}
      <section className="section-padding bg-background relative overflow-hidden">
        {/* Subtle geometric accent */}
        <div className="absolute top-10 right-0 w-96 h-96 bg-accent-green/5 geometric-triangle" />
        
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="font-heading font-bold text-4xl lg:text-5xl xl:text-6xl leading-tight">
                Who We Are
              </h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                233 Social Hub is Ghana's premier 360° digital and creative marketing agency. We transform brands through strategic marketing, stunning design, and impactful campaigns that deliver measurable results.
              </p>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                With over 5 years of experience and 100+ satisfied clients, we're committed to elevating brands across Ghana and beyond.
              </p>
              <div className="pt-4">
                <Button asChild variant="outline" size="lg">
                  <Link to="/about">
                    Learn More About Us <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-6">
                <img
                  src={customerPor}
                  alt="233 Social Hub Team"
                  className="rounded-2xl shadow-lg hover-lift w-full h-auto"
                />
                <img
                  src={serviceContent}
                  alt="Creative Work"
                  className="rounded-2xl shadow-lg hover-lift mt-12 w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services + Works Combined */}
      <section className="section-padding bg-secondary/50 relative overflow-hidden">
        {/* Geometric accent */}
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-gold/5 geometric-diamond" />
        
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 container-narrow"
          >
            <h2 className="font-heading font-bold text-4xl lg:text-5xl xl:text-6xl mb-6">What We Do</h2>
            <p className="text-lg lg:text-xl text-muted-foreground">Comprehensive solutions tailored to your brand's unique needs</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <Card className="group overflow-hidden card-hover h-full bg-card border-border/50">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={service.image}
                      alt={`${service.title} - 233 Social Hub`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    <div className="absolute bottom-6 left-6">
                      <service.icon className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  <CardContent className="p-8">
                    <h3 className="font-heading font-bold text-2xl mb-4">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                    <Link
                      to={service.link}
                      className="text-primary font-semibold inline-flex items-center hover:gap-3 transition-all group/link"
                    >
                      Learn More <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mt-20 mb-10 container-narrow"
          >
            <h3 className="font-heading font-bold text-3xl lg:text-4xl mb-4">Selected Works</h3>
            <p className="text-base lg:text-lg text-muted-foreground">Freepik-style hover overlays with crisp, high-contrast visuals</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workSamples.map((work, index) => (
              <motion.div
                key={work.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUpVariants}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link to="/services" className="group block">
                  <Card className="overflow-hidden card-hover h-full border-border/50">
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={work.image}
                        alt={`${work.title} - ${work.category}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                          <p className="text-xs font-semibold mb-2 text-accent-gold uppercase tracking-wide">{work.category}</p>
                          <h3 className="font-semibold text-base">{work.title}</h3>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-16"
          >
            <Button asChild variant="outline" size="lg">
              <Link to="/services">
                View All Projects <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </motion.div> */}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding-sm bg-accent-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white geometric-diamond" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white geometric-triangle" />
        </div>
        
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-heading font-bold text-4xl lg:text-5xl mb-6">
              Ready to elevate your brand?
            </h2>
            <p className="text-xl lg:text-2xl mb-10 text-foreground/90 leading-relaxed">
              Let's create something amazing together. Contact us today for a free consultation.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary-hover text-white shadow-lg">
              <a href="https://wa.me/233209289105">
                Work With Us <ArrowRight className="ml-2" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
