import { Icons } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
// import { FaFacebook, FaInstagram } from "react-icons/fa";
// import { FaLinkedin, FaTwitter } from "react-icons/fa6";

import Link from "next/link";
import { mySocials, navItems } from "@/lib/constants";
import Image from "next/image";

function StackedCircularFooter() {
  return (
    <footer className="relative py-12 mt-12">
      <div className="absolute inset-0 max-md:hidden bottom-0 z-1 h-[400px] w-full bg-transparent bg-[linear-gradient(to_right,#57534e_1px,transparent_1px),linear-gradient(to_bottom,#57534e_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_100%,#000_70%,transparent_110%)] dark:bg-[linear-gradient(to_right,#a8a29e_1px,transparent_1px),linear-gradient(to_bottom,#a8a29e_1px,transparent_1px)]"></div>
      <div className="container mx-auto px-4 md:px-6 z-2">
        <div className="flex flex-col items-center">
          <div className="mb-8 rounded-full bg-primary/10 p-8">
            <Icons.logo className="icon-class w-6" />
          </div>
          <nav className="mb-8 flex flex-wrap justify-center gap-6">
            {navItems.map((item, index) => (
              <Link key={index} href={item.url} className="hover:text-primary">
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="mb-8 flex space-x-4">
            {mySocials.map((social, index) => (
              <Link key={index} href={social.href}>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Image
                    src={social.icon}
                    alt={social.name}
                    width={5}
                    height={5}
                    className="w-5 h-5"
                  />
                  <span className="sr-only">{social.name}</span>
                </Button>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              © 2025. All rights reserved. Made with &#x2665;&#xfe0f; By
              <Link
                href="http://shanisharrma.vercel.app"
                className="text-accent"
              >
                {" "}
                shanisharrma
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { StackedCircularFooter };
