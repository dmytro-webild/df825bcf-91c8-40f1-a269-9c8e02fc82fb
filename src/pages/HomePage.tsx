import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import PricingAxisColumns from "@/components/sections/pricing/PricingAxisColumns";
import TeamHairlineColumns from "@/components/sections/team/TeamHairlineColumns";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/ring-diamond/model.84fab1a6de5f.glb"
        scale={1.44}
      />

      <LoaderRingProgress

      />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="ZG 01"
          modelPose={{}}
          colorLabel="Material"
          items={[
            {
              name: "Gold Plated"
            }
          ]}
          modelLabel="Edition"
          model="ZG-100"
          introDelay={2.6}
          media="model"
          productImageAlt="Handcrafted gold necklace on display bust"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="CATALOG"
          title="ZETTIE"
          items={[
            {
              title: "Gold Necklace",
              type: "Classic Gold",
              value: "R450"
            },
            {
              title: "Artisan Bracelet",
              type: "Boho Layered",
              value: "R320"
            },
            {
              title: "Signature Ring",
              type: "Daily Gold",
              value: "R250"
            },
            {
              title: "Bloom Pendant",
              type: "Floral Silver",
              value: "R380"
            },
            {
              title: "Drop Earrings",
              type: "Evening Pearl",
              value: "R400"
            },
            {
              title: "Bangle Set",
              type: "Chunky Bold",
              value: "R550"
            },
            {
              title: "Chain Set",
              type: "Layering Set",
              value: "R600"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/jewelry-lifestyle-fashion-accessories_460848-14018.jpg"
          productImageAlt="Jewelry lifestyle Fashion accessories"
        />
      </div>

      <div id="pricing" data-webild-section="PricingAxisColumns" data-webild-section-id="PricingAxisColumns-1" data-section="pricing">
        <PricingAxisColumns
          counter="03 options"
          title="Gem Bundles"
          description="Handcrafted accessory bundles designed for every occasion with direct WhatsApp ordering."
          items={[
            {
              name: "Single Piece",
              price: "R250",
              features: [
                "1 Handcrafted Gem",
                "Custom Packaging",
                "Direct WhatsApp Order"
              ],
              button: {
                text: "Order Single",
                href: "https://wa.me/27627388213"
              }
            },
            {
              name: "Duo Set",
              price: "R480",
              features: [
                "2 Matching Pieces",
                "Velvet Gift Pouch",
                "Direct WhatsApp Order"
              ],
              button: {
                text: "Order Duo Set",
                href: "https://wa.me/27627388213"
              }
            },
            {
              name: "Full Suite",
              price: "R850",
              features: [
                "3 Handcrafted Items",
                "Luxury Gift Box",
                "Direct WhatsApp Order"
              ],
              button: {
                text: "Order Full Suite",
                href: "https://wa.me/27627388213"
              }
            }
          ]}
          model={{
            rx: -27,
            ry: 360,
            radius: 7,
            scale: 0.85,
            sm: {
              radius: 9
            }
          }}
          media="model"
        />
      </div>

      <div id="team" data-webild-section="TeamHairlineColumns" data-webild-section-id="TeamHairlineColumns-1" data-section="team">
        <TeamHairlineColumns
          title="Our Team"
          model={{
            rx: -15,
            ry: 380,
            radius: 7,
            scale: 0.9,
            sm: {
              radius: 9
            }
          }}
          media="image"
          description="Meet the creative minds behind every Zettie Gems piece."
          items={[
            {
              name: "Zettie",
              role: "Lead Designer",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-elegantly-dressed-woman-seller-packs-precious-earrings-box-her-client-luxury-jewelry-store_613910-6610.jpg",
              imageAlt: "Portrait of elegantly dressed woman seller packs precious earrings in a box for her client in a luxury jewelry store."
            },
            {
              name: "Mbali",
              role: "Head Artisan",
              imageSrc: "https://img.b2bpic.net/free-photo/high-view-various-precious-stones_23-2148643244.jpg",
              imageAlt: "High view various precious stones"
            },
            {
              name: "Kamo",
              role: "Customer Experience",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-cheerful-smiling-beautiful-brunette-curly-girl-knitted-sweater-grey-neckwarmer-holding-cup-beige-wall_176420-8869.jpg",
              imageAlt: "Close up portrait of cheerful smiling beautiful brunette curly girl in knitted sweater and grey neckwarmer holding cup over beige wall"
            },
            {
              name: "Chloe Turner",
              role: "Jewelry Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-smiling-woman-is-working-beads-jewellery-her-own-workplace_613910-17294.jpg",
              imageAlt: "Happy smiling woman is working on beads jewellery at her own workplace."
            },
            {
              name: "Tyler Murphy",
              role: "Studio Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/shop-cashier-seller-operating-payment-process-with-pos-terminal-credit-card-customer-paying-cloth-checkout-shopping-purchase-concept_74855-12002.jpg",
              imageAlt: "Shop cashier or seller operating payment process with pos terminal and credit card. Customer paying for cloth at checkout. Shopping or purchase concept"
            },
            {
              name: "Natalie Graham",
              role: "Quality Craftsman",
              imageSrc: "https://img.b2bpic.net/free-photo/male-jeweler-working-shop_23-2150914216.jpg",
              imageAlt: "Male jeweler working in the shop"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "Zettie Gems jewelry is stunning. Ordering on WhatsApp was seamless and fast!",
              name: "Sarah M.",
              role: "Verified Buyer"
            },
            {
              quote: "The handcrafted necklace is breathtaking. Exceptional detail and fast delivery.",
              name: "Owen Reid",
              role: "Loyal Customer"
            },
            {
              quote: "Every piece feels unique and elegant. Ordering via WhatsApp was super smooth.",
              name: "Lauren Webb",
              role: "Accessory Collector"
            },
            {
              quote: "Beautiful craftsmanship and lovely packaging. Will definitely order again!",
              name: "Kevin Hayes",
              role: "Gift Shopper"
            }
          ]}
          model={{
            ry: 380,
            rx: -15,
            radius: 7,
            scale: 0.75,
            sm: {
              radius: 9
            }
          }}
          media="image"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          title="Questions"
          items={[
            {
              question: "How do I order?",
              answer: "Simply send a message with your chosen accessories to 0627 388 213 via WhatsApp."
            },
            {
              question: "Is delivery available?",
              answer: "Yes, we offer delivery options based on your location."
            },
            {
              question: "What is the turnaround time?",
              answer: "We aim to process and ship your order within 2-3 business days."
            },
            {
              question: "Are all accessories handcrafted?",
              answer: "Yes, 100% of our accessories are carefully handcrafted with quality materials for a unique, elegant finish."
            },
            {
              question: "Can I request custom designs?",
              answer: "We welcome custom requests. Message us directly on WhatsApp at 0627 388 213 to discuss your design idea."
            }
          ]}
          model={{
            rx: -15,
            ry: 370,
            radius: 10,
            scale: 0.8,
            sm: {
              radius: 10,
              scale: 0.95
            }
          }}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Order via WhatsApp"
          model={{
            ry: 380,
            rx: -15,
            radius: 6,
            scale: 0.77
          }}
          media="image"
          details={[
            {
              label: "WhatsApp",
              value: "0627 388 213",
              href: "https://wa.me/27627388213"
            },
            {
              label: "Email",
              value: "hello@zettiegems.com",
              href: "mailto:hello@zettiegems.com"
            },
            {
              label: "Order Hours",
              value: "Mon to Sat, 8:00 to 18:00"
            },
            {
              label: "Delivery",
              value: "Handcrafted pieces delivered to door"
            }
          ]}
          nameLabel="Your Name"
          emailLabel="Email Address"
          messageLabel="Order Inquiry"
          submitText="Send Message"
          successText="Thank you. We will confirm your order on WhatsApp soon."
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
