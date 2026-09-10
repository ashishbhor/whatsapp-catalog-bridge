import { ArrowUpRight } from "lucide-react";

export default function GiftShopFooter() {
  const links = [
    "Home",
    "Offers",
    "Gifts",
    "Frame",
    "Customized Items",
  ];

  const marqueeItems = [
    "Gift's",
    "Frame",
    "Customized Items",
    "Shirt",
    "Celebrate Every Moment",
    "Personalized With Care",
    "Made to Be Remembered",
  ];

  return (
    <footer className="w-full overflow-hidden bg-black text-white">
      <div className="grid grid-cols-1 border-t border-neutral-800 lg:grid-cols-2">
        <div className="flex flex-col justify-between border-b border-neutral-800 px-7 py-12 sm:px-10 lg:border-b-0 lg:border-r lg:px-14 lg:py-14">
          <div>
            <p className="text-sm uppercase tracking-widest text-neutral-500">
              GP Gift Shop
            </p>

            <h2 className="mt-5 max-w-xl text-4xl font-light leading-tight tracking-tight sm:text-5xl">
              Gifts made with care,
              <br />
              just like you give them.
            </h2>

            <p className="mt-6 max-w-md text-sm font-light leading-6 text-neutral-400 sm:text-base">
              We believe every gift carries a feeling. Just as you choose
              something special for the people you care about, we put the same
              care into creating every gift for you.
            </p>
          </div>

          <a
            href="https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG"
            target="_blank"
            className="group mt-10 inline-flex w-fit items-center gap-3 rounded-full border border-neutral-700 px-5 py-2.5 text-sm transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            WhatsApp
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </a>
        </div>

        <div className="flex flex-col justify-between px-7 py-12 sm:px-10 lg:px-14 lg:py-14">
          <div>
            <p className="text-sm uppercase tracking-widest text-neutral-500">
              Explore
            </p>

            <nav className="mt-5 flex flex-col">
              {links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="group flex items-center justify-between border-b border-neutral-800 py-4 text-lg font-light text-neutral-300 transition-colors duration-300 hover:text-white sm:text-xl"
                >
                  <span>{link}</span>

                  <ArrowUpRight
                    className="h-4 w-4 text-neutral-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                    strokeWidth={1.5}
                  />
                </a>
              ))}
            </nav>
          </div>

          <p className="mt-8 text-xs text-neutral-600">
            © 2026 GP Gift Shop. All rights reserved.
          </p>
        </div>
      </div>

      <div className="overflow-hidden border-t border-neutral-800 py-5">
        <div className="flex w-max animate-gift-marquee">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div
              key={index}
              className="mx-1.5 rounded-full border border-neutral-800 px-5 py-2 text-xs text-neutral-400 sm:px-6 sm:py-2.5 sm:text-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <style>
        {`
          @keyframes giftMarquee {
            from {
              transform: translateX(0);
            }

            to {
              transform: translateX(-50%);
            }
          }

          .animate-gift-marquee {
            animation: giftMarquee 28s linear infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .animate-gift-marquee {
              animation-play-state: paused;
            }
          }
        `}
      </style>
    </footer>
  );
}