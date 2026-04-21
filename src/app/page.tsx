"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="mediumLarge"
        background="blurBottom"
        cardStyle="gradient-bordered"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Experience",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Mautamu Haven"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Authentic Flavors, Unforgettable Moments"
      description="Experience the warmth of Mautamu Haven, where every dish is a celebration of taste and refinement."
      buttons={[
        {
          text: "View Menu",
          href: "#menu",
        },
        {
          text: "Book a Table",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/chocolate-fondue-with-sugar-dust-vanilla-ice-cream-image_114579-2313.jpg?_wi=1"
      imageAlt="luxury restaurant table setting"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="A Legacy of Taste"
      description="Mautamu Haven combines time-honored traditional recipes with contemporary culinary techniques to provide you with an unrivaled dining experience in Nairobi."
      metrics={[
        {
          value: "10k+",
          title: "Happy Guests",
        },
        {
          value: "15+",
          title: "Award Winning Dishes",
        },
        {
          value: "24/7",
          title: "Service Excellence",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/fine-cuisine-design-made-by-chef-his-restaurant-kitchen_482257-10353.jpg?_wi=1"
      mediaAnimation="slide-up"
      imageAlt="professional chef cooking gourmet"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Drive-Through Convenience",
          description: "Quick, delicious meals for those on the move without compromising quality.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/top-view-french-fries-with-mustard-chili-pepper_23-2148701442.jpg",
            imageAlt: "gourmet crispy potato chips",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/high-angle-salad-with-different-ingredients-dark-bowl_23-2148537176.jpg",
            imageAlt: "fresh garden salad bowl",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/chocolate-fondue-with-sugar-dust-vanilla-ice-cream-image_114579-2313.jpg?_wi=2",
          imageAlt: "gourmet crispy potato chips",
        },
        {
          title: "Fast Delivery",
          description: "Bringing our kitchen to your doorstep within minutes, hot and fresh.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/side-view-chocolate-martini-with-spices-cinnamon-glass-table_140725-12787.jpg",
            imageAlt: "tropical juice cocktail presentation",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/baked-fish-with-sauce-asian-seafood-concept_1150-23601.jpg",
            imageAlt: "ugali and beef dish",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/fine-cuisine-design-made-by-chef-his-restaurant-kitchen_482257-10353.jpg?_wi=2",
          imageAlt: "gourmet crispy potato chips",
        },
        {
          title: "Luxury Dining",
          description: "An elegant space perfect for dates, meetings, or family celebrations.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/fried-fish-with-lemon-slices-garlic_140725-6641.jpg",
            imageAlt: "grilled fish platter gourmet",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/grilled-steak-with-rosemary-peppercorns_84443-85654.jpg",
            imageAlt: "gourmet beef steak meal",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-posing-indoors_23-2151038687.jpg",
          imageAlt: "gourmet crispy potato chips",
        },
      ]}
      showStepNumbers={true}
      title="Why Choose Mautamu"
      description="We don't just serve food, we curate experiences that linger on your palate long after your meal is finished."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Signature Ugali & Beef",
          price: "KSh 850",
          variant: "Main Course",
          imageSrc: "http://img.b2bpic.net/free-photo/street-food-still-life_23-2151535283.jpg",
          imageAlt: "ugali and beef dish",
        },
        {
          id: "2",
          name: "Mautamu Special Chips",
          price: "KSh 450",
          variant: "Appetizer",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-crucnhy-potato-chips-with-yogurt-white-background-high-quality-photo_114579-37880.jpg",
          imageAlt: "gourmet crispy potato chips",
        },
        {
          id: "3",
          name: "Grilled Lemon Fish",
          price: "KSh 1,200",
          variant: "Main Course",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-plate-cooked-mussels-with-copy-space_23-2148234980.jpg",
          imageAlt: "grilled fish platter gourmet",
        },
        {
          id: "4",
          name: "Succulent Steak Plate",
          price: "KSh 1,500",
          variant: "Main Course",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-eggplants-tomatoes-served-with-glass-wine_141793-745.jpg",
          imageAlt: "gourmet beef steak meal",
        },
        {
          id: "5",
          name: "Garden Fresh Salad",
          price: "KSh 600",
          variant: "Appetizer",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-crispy-topping-with-bone_140725-6184.jpg",
          imageAlt: "fresh garden salad bowl",
        },
        {
          id: "6",
          name: "Tropical Refreshment",
          price: "KSh 350",
          variant: "Drink",
          imageSrc: "http://img.b2bpic.net/free-photo/cherry-plum-sprinkled-with-salt-glass-cold-drink_140725-2264.jpg",
          imageAlt: "tropical juice cocktail presentation",
        },
      ]}
      title="Our Signature Dishes"
      description="From traditional staples to modern creations, our menu features the best of our culinary craft."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="The atmosphere at Mautamu Haven is truly unmatched. The Ugali & Beef is easily the best in Nairobi. A must-visit experience!"
      rating={5}
      author="Sarah Jenkins"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-posing-indoors_23-2151038687.jpg",
          alt: "happy customer dining experience",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-couple-having-lunch-luxury-restaurant_23-2150598413.jpg",
          alt: "smiling restaurant customer portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-couple-paying-bill-after-lunch-bar-man-is-using-smart-phone-contactless-payment_637285-631.jpg",
          alt: "refined dining client portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-man-apron-cleaning-table_1170-586.jpg",
          alt: "happy culinary enthusiast customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/successful-young-man-stylish-hat-relaxing-alone-cozy-cafeteria-lunch-break-looking-with-happy-expression_273609-1935.jpg",
          alt: "satisfied customer dining out",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "98%",
          title: "Customer Satisfaction",
          items: [
            "Consistent flavor",
            "Fast service",
          ],
        },
        {
          id: "m2",
          value: "4.8",
          title: "Average Rating",
          items: [
            "Google Reviews",
            "TripAdvisor",
          ],
        },
        {
          id: "m3",
          value: "500+",
          title: "Monthly Reservations",
          items: [
            "Dinner service",
            "Events",
          ],
        },
      ]}
      title="Why Our Guests Return"
      description="Consistent quality and unmatched service standards define every visit to our Haven."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do I need a reservation?",
          content: "While we welcome walk-ins, reservations are recommended for peak dining hours to ensure a seamless experience.",
        },
        {
          id: "f2",
          title: "Do you offer delivery?",
          content: "Yes, we provide fast city-wide delivery for all menu items directly through our partners and direct orders.",
        },
        {
          id: "f3",
          title: "Is there parking available?",
          content: "We have secure, ample parking space available for all our dining guests.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Get quick answers about our dining services and reservation policies."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Visit Us"
      title="Reserve Your Moment"
      description="Ready for an unforgettable dining experience? Contact us now or visit Mautamu Haven for the best flavors in Nairobi."
      imageSrc="http://img.b2bpic.net/free-photo/happy-friends-front-bar_23-2147680611.jpg"
      mediaAnimation="slide-up"
      imageAlt="luxury restaurant entrance exterior"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Mautamu Haven"
      copyrightText="© 2025 Mautamu Haven. All rights reserved."
      socialLinks={[
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
