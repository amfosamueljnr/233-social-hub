import { motion } from "framer-motion";
import { Target, Eye, Award, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ceoPortrait from "@/assets/Darlington-Koranteng-Antwi-Deway-Express.webp";

const About = () => {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const values = [
    {
      icon: Target,
      title: "Mission",
      description: "To deliver innovative and results-driven marketing solutions that help our clients achieve their business goals and stand out in their industries.",
    },
    {
      icon: Eye,
      title: "Vision",
      description: "To be Ghana's most trusted and innovative 360° marketing agency, known for transforming brands and creating lasting impact.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We pursue excellence in every project, ensuring the highest quality standards in all our services and client interactions.",
    },
    {
      icon: Users,
      title: "Partnership",
      description: "We build lasting relationships with our clients, becoming trusted partners in their growth and success journey.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-24 bg-secondary/50 relative overflow-hidden">
        {/* Geometric accents */}
        <div className="absolute top-10 right-10 w-64 h-64 bg-accent-green/10 geometric-triangle" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-accent-gold/10 geometric-diamond" />
        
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
              About <span className="text-primary">233 Social Hub</span>
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed">
              We are Ghana's premier 360° digital and creative marketing agency, dedicated to elevating brands through innovative strategies, compelling content, and exceptional execution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-background">
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 mb-24">
            {values.slice(0, 2).map((value, index) => (
              <motion.div
                key={value.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUpVariants}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="h-full card-hover border-border/50">
                  <CardContent className="p-10">
                    <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
                      <value.icon className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="font-heading font-bold text-3xl mb-6">{value.title}</h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Core Values */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariants}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading font-bold text-4xl lg:text-5xl mb-6">Our Core Values</h2>
            <p className="text-xl text-muted-foreground container-narrow">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10">
            {values.slice(2).map((value, index) => (
              <motion.div
                key={value.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUpVariants}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="h-full card-hover border-border/50">
                  <CardContent className="p-10">
                    <div className="w-20 h-20 bg-accent-green/10 rounded-2xl flex items-center justify-center mb-8">
                      <value.icon className="w-10 h-10 text-accent-green" />
                    </div>
                    <h3 className="font-heading font-bold text-3xl mb-6">{value.title}</h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CEO Message */}
      <section className="section-padding bg-secondary/50">
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariants}
            transition={{ duration: 0.6 }}
          >
            <Card className="border-border/50">
              <CardContent className="p-10 lg:p-16">
                <div className="grid lg:grid-cols-[320px,1fr] gap-12 items-center">
                  <div className="mx-auto">
                    <img
                      src={ceoPortrait}
                      alt="Darlington A. Koranteng - CEO"
                      className="rounded-2xl w-full h-auto shadow-lg"
                    />
                  </div>
                  <div className="space-y-6">
                    <h2 className="font-heading font-bold text-3xl lg:text-4xl">
                      Message from Our CEO
                    </h2>
                    <p className="text-primary font-semibold text-lg">Darlington A. Koranteng</p>
                    <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
                      <p>
                        At 233 Social Hub, we believe that every brand has a unique story to tell. Our mission is to help you tell that story in the most compelling and impactful way possible.
                      </p>
                      <p>
                        With over five years of experience in the marketing industry, we've had the privilege of working with incredible brands across Ghana and beyond. What sets us apart is our commitment to understanding your business, your audience, and your goals before we craft strategies that deliver real results.
                      </p>
                      <p>
                        Whether you're looking to expand your digital presence, create stunning branded materials, or produce content that resonates with your audience, we're here to make it happen. Let's build something extraordinary together.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
