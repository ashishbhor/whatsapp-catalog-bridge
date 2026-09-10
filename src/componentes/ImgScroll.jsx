import {
  Users,
  Star,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

import house1 from "../assets/review1.jpg";
import house2 from "../assets/gift12.jpg";
import house3 from "../assets/gift13.jpg";
import house4 from "../assets/gift16.jpg";
import house5 from "../assets/gift14.jpg";
import house6 from "../assets/gift15.jpg";

export default function CustomerReviews() {
  const features = [
    {
      icon: Users,
      title: "Trusted by",
      subtitle: "500+ customers",
    },
    {
      icon: Star,
      title: "Real customers",
      subtitle: "real experiences",
    },
    {
      icon: MessageCircle,
      title: "Hundreds of happy",
      subtitle: "customer reviews",
    },
    {
      icon: ShieldCheck,
      title: "Reliable service",
      subtitle: "you can trust",
    },
  ];

  const images = [
    house1,
    house2,
    house3,
    house4,
    house5,
    house6,
  ];

  const leftImages = [...images, ...images];
  const rightImages = [...images, ...images];

  return (
    <>
      <style>
        {`
          @keyframes customerMarqueeDown {
            from {
              transform: translateY(-50%);
            }
            to {
              transform: translateY(0);
            }
          }

          @keyframes customerMarqueeUp {
            from {
              transform: translateY(0);
            }
            to {
              transform: translateY(-50%);
            }
          }

          .customer-marquee-down {
            animation: customerMarqueeDown 24s linear infinite;
          }

          .customer-marquee-up {
            animation: customerMarqueeUp 24s linear infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .customer-marquee-down,
            .customer-marquee-up {
              animation-play-state: paused;
            }
          }
        `}
      </style>

      <section className="bg-black px-6 py-16 text-white lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          <div className="flex flex-col">
            <p className="mb-5 text-sm font-light uppercase tracking-widest text-green-300">
              Customer Reviews
            </p>

            <h2 className="max-w-2xl text-5xl font-light leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Loved by 500+ customers
            </h2>

            <p className="mt-6 max-w-xl text-base font-light leading-7 text-neutral-400 sm:text-lg">
              See what our customers have to say about their experience with
              GP Gift Shop. Real feedback from real people who trusted us with
              their creative work.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-800">
                      <Icon
                        className="h-5 w-5 text-amber-600"
                        strokeWidth={1.5}
                      />
                    </div>

                    <div>
                      <p className="text-sm font-light leading-5 text-neutral-300">
                        {feature.title}
                      </p>

                      <p className="text-sm font-light leading-5 text-amber-600">
                        {feature.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative hidden h-150 overflow-hidden lg:block">
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-linear-to-b from-black via-black/70 to-transparent" />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-linear-to-t from-black via-black/70 to-transparent" />

            <div className="absolute left-0 top-0 w-[42%]">
              <div className="customer-marquee-down flex flex-col gap-4">
                {leftImages.map((image, index) => (
                  <div
                    key={`left-${index}`}
                    className="h-64 shrink-0 overflow-hidden rounded-2xl"
                  >
                    <img
                      src={image}
                      alt="Customer review"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute right-0 top-0 w-[42%]">
              <div className="customer-marquee-up flex flex-col gap-4">
                {rightImages.map((image, index) => (
                  <div
                    key={`right-${index}`}
                    className="h-64 shrink-0 overflow-hidden rounded-2xl"
                  >
                    <img
                      src={image}
                      alt="Customer review"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:hidden">
            {images.map((image, index) => (
              <div
                key={index}
                className="aspect-square overflow-hidden rounded-xl"
              >
                <img
                  src={image}
                  alt="Customer review"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}