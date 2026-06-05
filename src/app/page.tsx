"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Star, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="largeSmallSizeMediumTitles"
        background="blurBottom"
        cardStyle="subtle-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/gps-navigation-set-icons_24877-51656.jpg"
      logoAlt="Parking Spot Reminder Logo"
      brandName="Parking Spot Reminder"
      bottomLeftText="Smart Parking Solutions"
      bottomRightText="support@parkingspotreminder.com"
      button={{
        text: "Download App",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitDualMedia
      background={{
        variant: "plain",
      }}
      title="Never Forget Where You Parked Again."
      description="Parking Spot Reminder simplifies your life with one-tap location saving, turn-by-turn directions back to your car, and customizable parking meter alerts."
      tag="Your Parking Pal"
      tagIcon={Zap}
      buttons={[
        {
          text: "Download Now",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-holding-vertical-copy-space-mobile-phone_23-2148696868.jpg",
          imageAlt: "App screen showing one-tap parking save",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-man-holding-vertical-copy-space-mobile-phone_23-2148696865.jpg",
          imageAlt: "App screen showing walking directions to car",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/car-service-icon-sign-symbol_53876-120296.jpg",
          imageAlt: "Car Service Icon sign Symbol",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/person-s-hand-holding-smart-phone-showing-white-blank-screen-against-blurred-road_23-2148041400.jpg",
          imageAlt: "A person's hand holding smart phone showing white blank screen against blurred road",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/phone-mock-up-with-car-background_23-2148258043.jpg",
          imageAlt: "Phone mock-up with car in background",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Trusted by drivers worldwide"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Simplify Your Parking Experience"
      description={[
        "The Parking Spot Reminder app is designed for everyone who has ever wasted precious minutes searching for their vehicle. With a minimalist interface and powerful features, it’s the ultimate solution to parking woes.",
        "We believe technology should make daily life easier. Our app eliminates the stress of forgetting your parking spot, ensuring you always find your way back with confidence and ease.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "One-Tap Save",
          description: "Effortlessly save your GPS location with a single tap. No complex menus, just instant peace of mind.",
          imageSrc: "http://img.b2bpic.net/free-photo/male-hand-holding-passport-smartphone-with-international-vaccination-certificate-covid-19-qr-code-car_1268-17835.jpg",
          imageAlt: "One-tap save parking feature",
        },
        {
          title: "Walking Directions",
          description: "Get precise, turn-by-turn walking directions straight back to your vehicle, even in unfamiliar areas.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-couple-car-with-phone_23-2148999142.jpg",
          imageAlt: "Walking directions feature",
        },
        {
          title: "Meter Reminders",
          description: "Add parking meter expiration reminders to avoid costly tickets. Customize alerts to suit your needs.",
          imageSrc: "http://img.b2bpic.net/free-photo/alarm-clock-time-management-concept_53876-120124.jpg",
          imageAlt: "Parking meter reminder feature",
        },
      ]}
      title="Effortless Parking Management"
      description="Discover the intuitive features that make parking stress a thing of the past."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100K+",
          description: "Downloads",
        },
        {
          id: "m2",
          value: "4.8",
          description: "App Store Rating",
        },
        {
          id: "m3",
          value: "99%",
          description: "Parking Found Rate",
        },
      ]}
      title="Drivers Love Our App"
      description="Join thousands of satisfied users who have transformed their parking experience."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          handle: "@SarahJTech",
          testimonial: "This app is a lifesaver! I used to dread parking in new cities, but now I save my spot in seconds and find my car without stress. The meter reminders are a bonus!",
          imageSrc: "http://img.b2bpic.net/free-photo/women-supporting-breast-cancer-awareness_23-2152012330.jpg",
          imageAlt: "Sarah J. Avatar",
          icon: Star,
        },
        {
          id: "t2",
          name: "Michael Chen",
          handle: "@MikeC_Driver",
          testimonial: "Simple, effective, and incredibly useful. The walking directions feature is spot on. I've recommended it to all my friends.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-new-york-city-daytime_23-2149488497.jpg",
          imageAlt: "Michael Chen Avatar",
          icon: Star,
        },
        {
          id: "t3",
          name: "Emily R.",
          handle: "@EmilyRides",
          testimonial: "I never thought a parking app could make such a difference. The design is sleek, and it just works. No more circling the block!",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-home_23-2149412549.jpg",
          imageAlt: "Emily R. Avatar",
          icon: Star,
        },
        {
          id: "t4",
          name: "David Kim",
          handle: "@DKimOfficial",
          testimonial: "Essential for urban living. The one-tap save is brilliant, and the parking meter alerts have saved me from so many fines. Highly recommend!",
          imageSrc: "http://img.b2bpic.net/free-photo/androgynous-avatar-non-binary-queer-person_23-2151100149.jpg",
          imageAlt: "David Kim Avatar",
          icon: Star,
        },
        {
          id: "t5",
          name: "Alex P.",
          handle: "@Alex_Explorer",
          testimonial: "Perfect for tourists and locals alike. It's user-friendly and reliable. Finding my car after a busy day of sightseeing is now a breeze.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-caucasian-cute-young-female-model-clenches-fists_273609-28595.jpg",
          imageAlt: "Alex P. Avatar",
          icon: Star,
        },
      ]}
      title="What Our Users Say"
      description="Real stories from people who found their way back effortlessly."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Tech Innovators Daily",
        "Auto Gadget Review",
        "Urban Mobility Magazine",
        "Productivity Hub",
        "GPS World",
        "Travel Tech Insights",
        "Mobile Lifestyle Digest",
      ]}
      title="Featured In"
      description="Recognized by leading tech publications and automotive blogs for innovation."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "How accurate is the GPS location?",
          content: "Our app uses your phone's native GPS capabilities for high accuracy. In areas with strong signal, it's typically accurate within a few feet. For best results, ensure location services are enabled.",
        },
        {
          id: "q2",
          title: "Can I use it without an internet connection?",
          content: "Yes, GPS location saving works offline. Walking directions, however, may require an internet connection to download map data if not already cached on your device.",
        },
        {
          id: "q3",
          title: "Is the app available on both iOS and Android?",
          content: "Currently, Parking Spot Reminder is available for download on both the Apple App Store and Google Play Store.",
        },
        {
          id: "q4",
          title: "How do parking meter reminders work?",
          content: "You can set a reminder for your parking meter directly within the app. Just input the duration, and we'll send you timely alerts before it expires, helping you avoid fines.",
        },
        {
          id: "q5",
          title: "Is my data safe and private?",
          content: "We prioritize your privacy and data security. Your location data is used solely for the functionality of the app and is never shared with third parties. All data is encrypted.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find answers to common questions about how Parking Spot Reminder works."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      text="Ready to make parking effortless? Download Parking Spot Reminder today!"
      buttons={[
        {
          text: "Get the App Now",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoSrc="http://img.b2bpic.net/free-vector/gps-navigation-set-icons_24877-51656.jpg"
      logoAlt="Parking Spot Reminder Logo"
      logoText="Parking Spot Reminder"
      columns={[
        {
          title: "App",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Download",
              href: "#contact",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Parking Spot Reminder. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
