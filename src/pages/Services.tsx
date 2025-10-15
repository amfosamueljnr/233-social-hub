import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Megaphone,
  Printer,
  Camera,
  TrendingUp,
  Users,
  Sparkles,
  X,
  ArrowRight,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// ✅ Service header images
import serviceDigital from "@/assets/african-american-blogger-reviewing-studio-light-camera.jpg";
import servicePrinting from "@/assets/empty-triangle-billboard.jpg";
import serviceContent from "@/assets/cute-african-american-woman-making-video-her-blog-using-tripod-mounted-digital-camera-young-female-blogger-vlogger-camera.jpg";

// ✅ Manually imported works (Printing)
import printing1 from "@/assets/Works/printing-1.png";
import printing2 from "@/assets/Works/printing-2.png";
import printing3 from "@/assets/Works/printing-3.png";
import printing4 from "@/assets/Works/printing-4.png";
import printing5 from "@/assets/Works/printing-5.png";
import printing6 from "@/assets/Works/printing-6.png";
import printing7 from "@/assets/Works/printing-7.png";
import printing8 from "@/assets/Works/printing-8.png";
import printing9 from "@/assets/Works/printing-9.png";

// ✅ Manually imported works (Digital)
import digital1 from "@/assets/Works/digital-1.png";
import digital2 from "@/assets/Works/digital-2.png";
import digital3 from "@/assets/Works/digital-3.png";
import digital4 from "@/assets/Works/digital-4.png";
import digital5 from "@/assets/Works/digital-5.png";
import digital6 from "@/assets/Works/digital-6.png";
import digital7 from "@/assets/Works/digital-7.png";
import digital8 from "@/assets/Works/digital-8.png";
import digital9 from "@/assets/Works/digital-9.png";

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState("Printing & Branding");
  const [selectedWork, setSelectedWork] = useState<any>(null);

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const services = [
    {
      id: "printing",
      title: "Printing & Branding",
      description:
        "Create lasting impressions with premium printing and comprehensive branding solutions.",
      icon: Printer,
      image: servicePrinting,
      features: [
        { text: "Billboards & Banners", icon: Sparkles },
        { text: "Corporate Stationery", icon: Users },
        { text: "Event Branding", icon: TrendingUp },
      ],
      stats: [
        { label: "Projects Completed", value: "120+" },
        { label: "Happy Clients", value: "100+" },
        { label: "Brand Installs", value: "300+" },
      ],
    },
    {
      id: "digital",
      title: "Digital & Influencer Marketing",
      description:
        "Amplify your brand reach with strategic digital campaigns and influencer partnerships.",
      icon: Megaphone,
      image: serviceDigital,
      features: [
        { text: "Social Media Ads", icon: Sparkles },
        { text: "Influencer Collaborations", icon: Users },
        { text: "Campaign Analytics", icon: TrendingUp },
      ],
      stats: [
        { label: "Campaigns Run", value: "80+" },
        { label: "Audience Reached", value: "2M+" },
        { label: "ROI Growth", value: "65%" },
      ],
    },
    {
      id: "content",
      title: "Content Creation & Events",
      description:
        "Engage your audience with compelling content and memorable event experiences.",
      icon: Camera,
      image: serviceContent,
      features: [
        { text: "Video & Photography", icon: Sparkles },
        { text: "Social Media Content", icon: Users },
        { text: "Event Coverage", icon: TrendingUp },
      ],
      stats: [
        { label: "Videos Produced", value: "150+" },
        { label: "Event Shoots", value: "50+" },
        { label: "Creative Team", value: "15+" },
      ],
    },
  ];

  // ✅ Manually mapped works
  const printingWorks = [
    { id: "printing-1", title: "Printing Work 1", category: "Printing & Branding", image: printing1 },
    { id: "printing-2", title: "Printing Work 2", category: "Printing & Branding", image: printing2 },
    { id: "printing-3", title: "Printing Work 3", category: "Printing & Branding", image: printing3 },
    { id: "printing-4", title: "Printing Work 4", category: "Printing & Branding", image: printing4 },
    { id: "printing-5", title: "Printing Work 5", category: "Printing & Branding", image: printing5 },
    { id: "printing-6", title: "Printing Work 6", category: "Printing & Branding", image: printing6 },
    { id: "printing-7", title: "Printing Work 7", category: "Printing & Branding", image: printing7 },
    { id: "printing-8", title: "Printing Work 8", category: "Printing & Branding", image: printing8 },
    { id: "printing-9", title: "Printing Work 9", category: "Printing & Branding", image: printing9 },
  ];

  const digitalWorks = [
    { id: "digital-1", title: "Digital Work 1", category: "Digital & Influencer Marketing", image: digital1 },
    { id: "digital-2", title: "Digital Work 2", category: "Digital & Influencer Marketing", image: digital2 },
    { id: "digital-3", title: "Digital Work 3", category: "Digital & Influencer Marketing", image: digital3 },
    { id: "digital-4", title: "Digital Work 4", category: "Digital & Influencer Marketing", image: digital4 },
    { id: "digital-5", title: "Digital Work 5", category: "Digital & Influencer Marketing", image: digital5 },
    { id: "digital-6", title: "Digital Work 6", category: "Digital & Influencer Marketing", image: digital6 },
    { id: "digital-7", title: "Digital Work 7", category: "Digital & Influencer Marketing", image: digital7 },
    { id: "digital-8", title: "Digital Work 8", category: "Digital & Influencer Marketing", image: digital8 },
    { id: "digital-9", title: "Digital Work 9", category: "Digital & Influencer Marketing", image: digital9 },
  ];

  const works = [...printingWorks, ...digitalWorks];
  const categories = ["Printing & Branding", "Digital & Influencer Marketing"];
  const filteredWorks = works.filter((w) => w.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-secondary/50 overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent-gold/10 geometric-diamond" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-green/10 geometric-triangle" />

        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="font-heading font-bold text-5xl lg:text-6xl xl:text-7xl mb-8 leading-tight">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed">
              Comprehensive 360° marketing solutions designed to elevate your brand and drive measurable results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-background">
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariants}
              transition={{ duration: 0.6 }}
            >
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                <div>
                  <div className="mb-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-3xl mb-6">
                      <service.icon className="w-10 h-10 text-primary" />
                    </div>
                    <h2 className="font-heading font-bold text-4xl lg:text-5xl mb-6">{service.title}</h2>
                    <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="space-y-4 mb-10">
                    {service.features.map((feature) => (
                      <div key={feature.text} className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-accent-green/10 rounded-2xl flex items-center justify-center">
                          <feature.icon className="w-6 h-6 text-accent-green" />
                        </div>
                        <span className="font-medium text-base">{feature.text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-10">
                    {service.stats.map((stat) => (
                      <div key={stat.label} className="text-center p-6 bg-secondary/50 rounded-2xl border border-border/50">
                        <div className="text-2xl lg:text-3xl font-bold text-primary mb-2">{stat.value}</div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <Button asChild variant="hero" size="lg">
                    <Link to="/contact">
                      Work With Us <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                </div>

                <div className="overflow-hidden rounded-3xl card-hover border border-border/50">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover aspect-square"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Works Section */}
      <section className="section-padding bg-secondary/50 relative overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 geometric-diamond" />

        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 container-narrow"
          >
            <h2 className="font-heading font-bold text-4xl lg:text-5xl xl:text-6xl mb-6">
              Our <span className="text-primary">Works</span>
            </h2>
            <p className="text-xl lg:text-2xl text-muted-foreground mb-10 leading-relaxed">
              Explore our portfolio of successful projects and creative campaigns
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-8 py-3 rounded-full font-semibold transition-all text-sm ${
                    selectedCategory === category
                      ? "bg-primary text-white shadow-lg scale-105"
                      : "bg-white text-foreground hover:bg-primary/10 border border-border/50"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="wait">
              {filteredWorks.map((work, i) => (
                <motion.div
                  key={work.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                >
                  <Card
                    className="group overflow-hidden card-hover h-full cursor-pointer border-border/50"
                    onClick={() => setSelectedWork(work)}
                  >
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={work.image}
                        alt={work.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/50 transition-colors duration-300">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-4 py-2 bg-accent-gold/90 text-black font-semibold rounded-full text-sm">
                          {work.category}
                        </span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding-sm bg-accent-gold relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white geometric-diamond" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white geometric-triangle" />
        </div>
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading font-bold text-4xl lg:text-5xl mb-6">
              Let's Build Your Success Story
            </h2>
            <p className="text-xl lg:text-2xl mb-10 text-foreground/90 leading-relaxed">
              Ready to take your brand to the next level? Contact us today for a free consultation.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary-hover text-white shadow-lg">
              <Link to="/contact">Schedule a Consultation <ArrowRight className="ml-2" /></Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
