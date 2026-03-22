"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplitKpi from "@/components/sections/hero/HeroSplitKpi";
import SplitAbout from "@/components/sections/about/SplitAbout";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import FeatureCardNineteen from "@/components/sections/feature/FeatureCardNineteen";
import TestimonialCardTen from "@/components/sections/testimonial/TestimonialCardTen";
import ContactText from "@/components/sections/contact/ContactText";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Award, Building2, CheckCircle, Package, Shield, Users, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="small"
      sizing="large"
      background="circleGradient"
      cardStyle="solid"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="PowerTech Transformers"
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Products", id: "products" },
            { name: "Why Us", id: "why-us" },
            { name: "Testimonials", id: "testimonials" }
          ]}
          button={{ text: "Contact Us", href: "#contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Industrial Power Solutions for Demanding Applications"
          description="Premium electrical transformers engineered for reliability, efficiency, and performance. Trusted by power distribution companies and industrial facilities worldwide. Certified products with proven track record."
          background={{ variant: "radial-gradient" }}
          kpis={[
            { value: "25+", label: "Years Industry Experience" },
            { value: "10,000+", label: "Transformers Deployed" },
            { value: "99.8%", label: "Reliability Rate" }
          ]}
          enableKpiAnimation={true}
          tag="Premium Industrial Equipment"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            { text: "View Products", href: "#products" },
            { text: "Contact Sales", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/centre-georges-pompidou-paris-france_181624-317.jpg"
          imageAlt="Professional electrical transformer industrial equipment"
          mediaAnimation="slide-up"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Leading Provider of Electrical Transformers"
          description="PowerTech Transformers specializes in manufacturing and distributing premium electrical transformers for power distribution, industrial, and utility applications. Our commitment to quality, innovation, and customer service has made us a trusted partner for electrical infrastructure projects."
          tag="About Our Company"
          tagIcon={Building2}
          tagAnimation="slide-up"
          buttons={[{ text: "Learn More", href: "#products" }]}
          buttonAnimation="slide-up"
          bulletPoints={[
            {
              title: "Quality Assurance",              description: "Every transformer undergoes rigorous testing and meets international standards for performance and safety.",              icon: CheckCircle
            },
            {
              title: "Expert Engineering",              description: "Our team of experienced engineers ensures optimal design for specific power distribution requirements.",              icon: Zap
            },
            {
              title: "Proven Reliability",              description: "Thousands of transformers operating continuously worldwide with minimal downtime.",              icon: Shield
            },
            {
              title: "Custom Solutions",              description: "We provide tailored transformer designs to meet unique application requirements and specifications."
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-vector/set-four-vintage-quality-badges_23-2147551086.jpg?_wi=1"
          imageAlt="Quality assurance certification mark"
          mediaAnimation="slide-up"
          textboxLayout="split"
          useInvertedBackground={false}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Premium Transformer Solutions"
          description="Comprehensive range of electrical transformers for diverse industrial and power distribution applications. Each product engineered for maximum efficiency and durability."
          tag="Product Catalog"
          tagIcon={Package}
          tagAnimation="slide-up"
          buttons={[{ text: "Request Quote", href: "#contact" }]}
          buttonAnimation="slide-up"
          products={[
            {
              id: "power-trans",              brand: "PowerTech",              name: "Power Transformers",              price: "On Request",              rating: 5,
              reviewCount: "150+",              imageSrc: "http://img.b2bpic.net/free-photo/sets-cooling-towers-data-center-building_1127-3435.jpg",              imageAlt: "High capacity power transformer for transmission networks"
            },
            {
              id: "dist-trans",              brand: "PowerTech",              name: "Distribution Transformers",              price: "On Request",              rating: 5,
              reviewCount: "280+",              imageSrc: "http://img.b2bpic.net/free-photo/gecko-climing-up_417767-453.jpg",              imageAlt: "Medium voltage distribution transformer for grid networks"
            },
            {
              id: "dry-trans",              brand: "PowerTech",              name: "Dry-Type Transformers",              price: "On Request",              rating: 5,
              reviewCount: "95+",              imageSrc: "http://img.b2bpic.net/free-photo/dvd-player-inside_1232-2591.jpg",              imageAlt: "Indoor dry type transformer for industrial facilities"
            },
            {
              id: "oil-trans",              brand: "PowerTech",              name: "Oil-Immersed Transformers",              price: "On Request",              rating: 5,
              reviewCount: "210+",              imageSrc: "http://img.b2bpic.net/free-photo/building-construction-work-site_23-2149184910.jpg",              imageAlt: "Large capacity oil cooled transformer for substations"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardNineteen
          title="Why Choose PowerTech Transformers"
          description="We deliver premium electrical solutions backed by decades of industry experience, rigorous quality standards, and unwavering commitment to customer satisfaction."
          tag="Our Advantages"
          tagIcon={Award}
          tagAnimation="slide-up"
          buttons={[{ text: "Contact Our Team", href: "#contact" }]}
          buttonAnimation="slide-up"
          features={[
            {
              id: 1,
              tag: "Quality",              title: "Certified Premium Materials",              subtitle: "ISO 9001 Certified Manufacturing",              description: "All components sourced from certified suppliers. Every unit tested to international standards ensuring superior performance and longevity.",              imageSrc: "http://img.b2bpic.net/free-vector/set-four-vintage-quality-badges_23-2147551086.jpg?_wi=2",              imageAlt: "Quality certification badge"
            },
            {
              id: 2,
              tag: "Delivery",              title: "Rapid Delivery",              subtitle: "Nationwide Logistics Network",              description: "Fast and reliable shipping to all locations. Transparent tracking and professional handling ensure your equipment arrives in perfect condition.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-delivery-man_23-2149035903.jpg",              imageAlt: "Fast delivery logistics"
            },
            {
              id: 3,
              tag: "Support",              title: "Expert Technical Support",              subtitle: "24/7 Professional Assistance",              description: "Dedicated team of engineers available to answer questions, provide specifications, and ensure smooth installation and operation.",              imageSrc: "http://img.b2bpic.net/free-photo/call-center-agent-helping-customers-regain-access-accounts_482257-126790.jpg",              imageAlt: "Technical support team"
            },
            {
              id: 4,
              tag: "Compliance",              title: "Full Compliance & Certification",              subtitle: "International Standards Certified",              description: "Our transformers meet all major international standards (IEC, ANSI, IEEE) ensuring compatibility and regulatory compliance worldwide.",              imageSrc: "http://img.b2bpic.net/free-vector/collection-vintage-graduation-logos_23-2147565920.jpg",              imageAlt: "International certification mark"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="Trusted by Industrial Leaders"
          description="See what industry professionals say about our premium electrical transformers and exceptional service."
          tag="Client Testimonials"
          tagIcon={Users}
          tagAnimation="slide-up"
          buttons={[{ text: "Become a Partner", href: "#contact" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          testimonials={[
            {
              id: "1",              title: "Exceptional Reliability",              quote: "PowerTech transformers have exceeded our expectations. Over 2 years of continuous operation with zero downtime. Professional support and superior engineering throughout.",              name: "Rajesh Kumar",              role: "Operations Director",              imageSrc: "http://img.b2bpic.net/free-photo/man-solar-panels-plant-using-laptop-improve-solar-cells-efficiency_482257-119894.jpg",              imageAlt: "Rajesh Kumar"
            },
            {
              id: "2",              title: "Outstanding Quality",              quote: "We've deployed PowerTech transformers across our entire distribution network. Quality is consistent, reliability is unmatched. Highly recommended for industrial applications.",              name: "Priya Sharma",              role: "Chief Technical Officer",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-businessman-with-folded-arms-looking-camera_23-2147955314.jpg",              imageAlt: "Priya Sharma"
            },
            {
              id: "3",              title: "Expert Support Team",              quote: "The technical team at PowerTech is incredibly responsive and knowledgeable. They provided detailed specifications and installation guidance. Premium service from start to finish.",              name: "Vikram Singh",              role: "Project Manager, Power Distribution",              imageSrc: "http://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1666.jpg",              imageAlt: "Vikram Singh"
            },
            {
              id: "4",              title: "Cost-Effective Solutions",              quote: "Best value for premium equipment. PowerTech delivers certified transformers at competitive prices without compromising quality or reliability.",              name: "Amit Patel",              role: "Procurement Manager",              imageSrc: "http://img.b2bpic.net/free-photo/serious-supervisor-white-helmet-holding-tablet-looking-manufacturing-process_74855-16458.jpg",              imageAlt: "Amit Patel"
            },
            {
              id: "5",              title: "Certified Excellence",              quote: "All our compliance requirements met with their ISO-certified products. PowerTech brings professional standards and reliability to every order.",              name: "Neha Gupta",              role: "Quality Assurance Lead",              imageSrc: "http://img.b2bpic.net/free-photo/male-engineer-female-factory-worker-hardhats-standing-talking-plant-floor-man-using-tablet_74855-16406.jpg",              imageAlt: "Neha Gupta"
            },
            {
              id: "6",              title: "Trusted Partnership",              quote: "We've been customers for 5+ years. Consistent quality, reliable delivery, and genuine care for our success. PowerTech is our preferred transformer supplier.",              name: "Suresh Reddy",              role: "Electrical Infrastructure Head",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-male-car-mechanic-car-repair-shop_23-2150367540.jpg",              imageAlt: "Suresh Reddy"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to power your operations with premium transformers? Contact our sales team today for product information, technical specifications, or custom quotes."
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={true}
          buttons={[
            { text: "Call Now: +91-XXXX-XXXXXX", href: "tel:+91" },
            { text: "Email: info@powertech.com", href: "mailto:info@powertech.com" },
            { text: "Telegram: @PowerTechTransformers", href: "https://t.me/PowerTechTransformers" }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="PowerTech Transformers"
          copyrightText="© 2025 PowerTech Transformers. All rights reserved. Premium electrical transformer solutions."
          columns={[
            {
              title: "Products",              items: [
                { label: "Power Transformers", href: "#products" },
                { label: "Distribution Transformers", href: "#products" },
                { label: "Dry-Type Transformers", href: "#products" },
                { label: "Oil-Immersed Transformers", href: "#products" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Our Advantages", href: "#features" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact Us", href: "#contact" }
              ]
            },
            {
              title: "Contact Info",              items: [
                { label: "Phone: +91-XXXX-XXXXXX", href: "tel:+91" },
                { label: "Email: info@powertech.com", href: "mailto:info@powertech.com" },
                { label: "Telegram: @PowerTechTransformers", href: "https://t.me/PowerTechTransformers" },
                { label: "Address: Industrial Zone, Tech City", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Certifications", href: "#" },
                { label: "Quality Standards", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}