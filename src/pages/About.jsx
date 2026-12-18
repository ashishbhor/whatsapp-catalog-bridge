

// The two uploaded Pexels images are used here as hosted URLs so this component
// stays in one file. Replace these URLs with local imports if you prefer.
const IMAGES = {
  hero: "https://images.pexels.com/photos/5705082/pexels-photo-5705082.jpeg?auto=compress&cs=tinysrgb&w=1600",
  couples:
    "https://images.pexels.com/photos/6279276/pexels-photo-6279276.jpeg?auto=compress&cs=tinysrgb&w=1800",
};

// Update these details before publishing.
const SHOP_DETAILS = {
  address: "Chandrabhushan Complex, Titwala",
  phone: "+91 93217 58868",
  hours: "Monday–Saturday · 10:00 AM–8:30 PM",
};

const FESTIVALS = [
  {
    name: "Diwali",
    note: "Elegant hampers, lights, sweets, and keepsakes.",
    icon: "sparkles",
    color: "bg-[#FFF0D9] text-[#9A551F]",
  },
  {
    name: "Christmas",
    note: "Cozy boxes, festive décor, and joyful surprises.",
    icon: "star",
    color: "bg-[#EAF3EC] text-[#326348]",
  },
  {
    name: "Eid",
    note: "Thoughtful gifts made for sharing and togetherness.",
    icon: "moon",
    color: "bg-[#EAF1F7] text-[#365C78]",
  },
  {
    name: "Raksha Bandhan",
    note: "Sweet sibling gifts, rakhis, and curated combos.",
    icon: "gift",
    color: "bg-[#FCE9E6] text-[#9B4C42]",
  },
  {
    name: "Valentine’s Day",
    note: "Romantic keepsakes and gifts for your favourite person.",
    icon: "heart",
    color: "bg-[#FBE8EE] text-[#A64060]",
  },
  {
    name: "Every Celebration",
    note: "Birthdays, anniversaries, weddings, and special days.",
    icon: "calendar",
    color: "bg-[#EFEAFA] text-[#66508E]",
  },
];

const COUPLE_GIFTS = [
  "Matching keepsake sets",
  "Date-night gift boxes",
  "Personalized photo gifts",
  "Anniversary hampers",
];

const VALUES = [
  {
    icon: "heart",
    title: "Chosen with care",
    text: "Every collection is selected to feel personal, warm, and memorable.",
  },
  {
    icon: "ribbon",
    title: "Wrapped beautifully",
    text: "Presentation matters, so every gift leaves a lovely first impression.",
  },
  {
    icon: "smile",
    title: "Made for joy",
    text: "From small surprises to big milestones, we help you celebrate well.",
  },
];

const ICONS = {
  gift: (
    <>
      <path d="M20 12v10H4V12" />
      <path d="M2 7h20v5H2z" />
      <path d="M12 22V7" />
      <path d="M12 7H7.5A2.5 2.5 0 0 1 5 4.5 2.5 2.5 0 0 1 7.5 2C11 2 12 7 12 7Z" />
      <path d="M12 7h4.5A2.5 2.5 0 0 0 19 4.5 2.5 2.5 0 0 0 16.5 2C13 2 12 7 12 7Z" />
    </>
  ),
  heart: (
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
  ),
  sparkles: (
    <>
      <path d="m12 3-1.3 3.7L7 8l3.7 1.3L12 13l1.3-3.7L17 8l-3.7-1.3L12 3Z" />
      <path d="m5 14-.8 2.2L2 17l2.2.8L5 20l.8-2.2L8 17l-2.2-.8L5 14Z" />
      <path d="m19 13-1 2.9-3 1.1 3 1.1 1 2.9 1-2.9 3-1.1-3-1.1-1-2.9Z" />
    </>
  ),
  star: (
    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2Z" />
  ),
  moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
      <path d="m9 16 2 2 4-4" />
    </>
  ),
  ribbon: (
    <>
      <circle cx="12" cy="8" r="6" />
      <path d="M8.2 13 7 22l5-3 5 3-1.2-9" />
    </>
  ),
  smile: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  map: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  quote: (
    <>
      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h3c0 4-1 5-4 5v3Z" />
      <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h3c0 4-1 5-4 5v3Z" />
    </>
  ),
};

function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[name]}
    </svg>
  );
}

function Eyebrow({ icon, children, dark = false }) {
  return (
    <div
      className={`mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] ${
        dark
          ? "border-white/20 bg-white/10 text-[#FFE6DD]"
          : "border-[#E9D8D0] bg-white text-[#7D3E35]"
      }`}
    >
      <Icon name={icon} className="h-4 w-4" />
      {children}
    </div>
  );
}

export default function About() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FFF9F5] font-sans text-[#2D211D] selection:bg-[#F5C6BC] selection:text-[#4F231D]">
      {/* Hero */}
      <section className="relative mt-20 border-b border-[#EADFD9] sm:mt-18">
        <div
          aria-hidden="true"
          className="absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#F7DDD5] opacity-70 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <Eyebrow icon="gift">Welcome to GP Gift Shop</Eyebrow>
            <h1 className="max-w-xl text-4xl font-black leading-[1.08] tracking-[-0.035em] text-[#3D2520] sm:text-5xl lg:text-6xl">
              Gifts that say what words sometimes can’t.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#6F5B53]">
              From a tiny “thinking of you” surprise to the biggest days of your
              life, GP Gift Shop helps you turn every feeling into something
              beautiful, thoughtful, and unforgettable.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#couples"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#7D3E35] px-6 py-3 text-base font-bold text-white transition hover:bg-[#693128] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E9BBB0]"
              >
                Explore couple gifts
                <Icon name="arrow" className="h-5 w-5" />
              </a>
              <a
                href="#festivals"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#D8C2BA] bg-white px-6 py-3 text-base font-bold text-[#51352F] transition hover:border-[#AF7A6E] hover:bg-[#FFF4EF] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E9BBB0]"
              >
                Shop every celebration
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:justify-self-end">
            <div className="absolute -left-2 -top-2 h-full w-full rounded-xl border-2 border-[#D9B7AC] sm:-left-5 sm:-top-5" />
            <div className="relative overflow-hidden rounded-xl border border-[#E0D0CA] bg-white p-3 shadow-[0_18px_50px_rgba(70,40,32,0.12)]">
              <img
                src={IMAGES.hero}
                alt="A person holding a joyful stack of gift boxes"
                className="h-[320px] w-full rounded-lg object-cover object-center min-[420px]:h-[380px] sm:h-[460px] lg:h-[560px]"
                decoding="async"
                fetchPriority="high"
              />
            </div>
            <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-lg border border-[#E7D8D1] bg-white px-4 py-3 shadow-[0_8px_24px_rgba(70,40,32,0.12)] sm:-left-8">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#FBE7E1] text-[#8C4439]">
                <Icon name="heart" className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-extrabold text-[#3D2520]">
                  Packed with love
                </span>
                <span className="block text-sm text-[#806B63]">
                  Made to feel personal
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* A warm message */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div>
            <div className="mb-6 grid h-14 w-14 place-items-center rounded-xl bg-[#F6DFD8] text-[#7D3E35]">
              <Icon name="quote" className="h-7 w-7" />
            </div>
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#9B6257]">
              A note from us
            </p>
            <h2 className="mt-3 text-2xl font-black tracking-[-0.025em] text-[#3D2520] sm:text-3xl lg:text-4xl">
              Every gift carries a little piece of your heart.
            </h2>
          </div>
          <div className="border-l-2 border-[#E7C9C0] pl-6 sm:pl-8">
            <p className="text-lg leading-8 text-[#685750]">
              At GP Gift Shop, we believe gifting is not about how much you
              spend—it is about making someone feel seen. That is why we bring
              together charming details, thoughtful combinations, and beautiful
              wrapping to help you create moments people remember long after the
              ribbon is opened.
            </p>
            <p className="mt-5 font-bold text-[#7D3E35]">
              Whatever the occasion, we are here to help you gift from the
              heart.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {VALUES.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-[#E8DCD6] bg-white p-6 transition motion-safe:hover:-translate-y-1 hover:border-[#D7B8AE]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#FFF0EB] text-[#8A443A]">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-xl font-extrabold text-[#3D2520]">
                {item.title}
              </h3>
              <p className="mt-2 leading-7 text-[#77645C]">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Couples */}
      <section id="couples" className="scroll-mt-8 bg-[#4B2823] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-12 lg:py-24">
          <div className="overflow-hidden rounded-xl border border-white/20 bg-white/10 p-3">
            <img
              src={IMAGES.couples}
              alt="A couple holding beautifully wrapped gifts in front of a festive wreath"
              className="h-[280px] w-full rounded-lg object-cover sm:h-[360px] lg:h-[460px]"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="lg:pl-8">
            <Eyebrow icon="heart" dark>
              Special gifts for couples
            </Eyebrow>
            <h2 className="text-3xl font-black tracking-[-0.025em] sm:text-4xl">
              Two hearts. One beautifully chosen surprise.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#E6D4CE]">
              Celebrate your story with gifts designed for shared
              memories—sweet, useful, romantic, and always a little unexpected.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {COUPLE_GIFTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-[#FFF8F5]"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#F3BEB1] text-[#4B2823]">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  <span className="font-semibold">{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="/couple-gifts"
              className="mt-9 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#F3BEB1] px-6 py-3 font-extrabold text-[#4B2823] transition hover:bg-[#FFD3C8] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
            >
              Check out couple gifts
              <Icon name="arrow" className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Festivals */}
      <section id="festivals" className="scroll-mt-8 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow icon="sparkles">Gifts for every festival</Eyebrow>
            <h2 className="text-3xl font-black tracking-[-0.025em] text-[#3D2520] sm:text-4xl">
              A thoughtful gift for every reason to celebrate.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#756159]">
              Find festive favourites, family gifts, romantic surprises, and
              meaningful little moments—all in one happy place.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FESTIVALS.map((festival) => (
              <article
                key={festival.name}
                className="group rounded-xl border border-[#E9DFDA] bg-[#FFFCFA] p-6 transition motion-safe:hover:-translate-y-1 hover:border-[#D4B2A8] hover:bg-white"
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-xl ${festival.color}`}
                >
                  <Icon name={festival.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-[#3D2520]">
                  {festival.name}
                </h3>
                <p className="mt-2 leading-7 text-[#77645C]">{festival.note}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#8A443A]">
                  Find the perfect gift
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition group-hover:translate-x-1"
                  />
                </span>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="/festival-gifts"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#CDA99E] bg-[#FFF6F2] px-6 py-3 font-extrabold text-[#6E352D] transition hover:bg-[#FBE8E1] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E9BBB0]"
            >
              Explore all festival gifts
              <Icon name="arrow" className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Visit the shop */}
      <section className="border-t border-[#EADFD9] bg-[#F4EEE9]">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="grid overflow-hidden rounded-xl border border-[#DDCEC6] bg-white lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-[#7D3E35] p-8 text-white sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-[#FFD8CE]">
                <Icon name="map" className="h-6 w-6" />
              </span>
              <p className="mt-7 text-sm font-extrabold uppercase tracking-[0.18em] text-[#F3C5BB]">
                Visit GP Gift Shop
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-[-0.025em]">
                Let’s find something special together.
              </h2>
              <p className="mt-4 leading-7 text-[#F1DED8]">
                Drop in, tell us who you are celebrating, and we will help you
                choose a gift that feels just right.
              </p>
            </div>

            <div className="grid gap-6 p-8 sm:p-10">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#FBE9E3] text-[#7D3E35]">
                  <Icon name="map" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-extrabold text-[#3D2520]">Shop address</p>
                  <p className="mt-1 leading-7 text-[#77645C]">
                    {SHOP_DETAILS.address}
                  </p>
                </div>
              </div>
              <div className="h-px bg-[#ECE2DD]" />
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#FBE9E3] text-[#7D3E35]">
                  <Icon name="phone" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-extrabold text-[#3D2520]">Call us</p>
                  <a
                    href={`tel:${SHOP_DETAILS.phone.replace(/\s/g, "")}`}
                    className="mt-1 inline-block leading-7 text-[#77645C] underline-offset-4 hover:text-[#7D3E35] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A96559]"
                  >
                    {SHOP_DETAILS.phone}
                  </a>
                </div>
              </div>
              <div className="h-px bg-[#ECE2DD]" />
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#FBE9E3] text-[#7D3E35]">
                  <Icon name="clock" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-extrabold text-[#3D2520]">Opening hours</p>
                  <p className="mt-1 leading-7 text-[#77645C]">
                    {SHOP_DETAILS.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-[#816F67]">
            GP Gift Shop · Thoughtful gifts, beautiful moments.
          </p>
        </div>
      </section>
    </main>
  );
}
