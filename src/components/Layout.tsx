import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="hairline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="Zettie Gems"
          button={{
            text: "Order on WhatsApp",
            href: "#parts"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="hairline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmark
          title="ZETTIE GEMS"
          media="image"
          fit
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "Handcrafted Collection",
                  href: "#parts"
                },
                {
                  text: "Pricing & Packages",
                  href: "#pricing"
                },
                {
                  text: "About Zettie Gems",
                  href: "#hero"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "Meet the Artisans",
                  href: "#team"
                },
                {
                  text: "Customer Reviews",
                  href: "#testimonials"
                },
                {
                  text: "Ordering FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Order & Contact",
              links: [
                {
                  text: "WhatsApp Order: 0627 388 213",
                  href: "https://wa.me/27627388213"
                },
                {
                  text: "Customer Support",
                  href: "#contact"
                },
                {
                  text: "Instagram",
                  href: "#"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 Zettie Gems",
              href: "#hero"
            },
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
