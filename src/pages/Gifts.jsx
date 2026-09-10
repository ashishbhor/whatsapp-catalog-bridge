

// Replace these sample image URLs with your own product photos whenever you are ready.
// Keeping them in one object makes the whole page easy to update.
const IMAGES = {
  giftStack:
    "https://images.pexels.com/photos/4397844/pexels-photo-4397844.jpeg",
  couple:
    "https://images.pexels.com/photos/6279276/pexels-photo-6279276.jpeg?auto=compress&cs=tinysrgb&w=1800",
  giftBox:
    "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85",
  mugs: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1200&q=85",
  photoFrame:
    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85",
  tshirt:
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85",
  banner:
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
  chain:
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=85",
  livingRoom:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1500&q=85",
  lamp: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85",
  decor:
    "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85",
};

// Change these routes to match your app.
const LINKS = {
  enquiry: "/contact",
  allGifts: "/gifts",
};

const CATEGORIES = [
  {
    id: "couples",
    name: "Couples gifts",
    note: "Romantic keepsakes & hampers",
    icon: "heart",
    accent: "bg-[#FBE8EE] text-[#9D3F5F]",
  },
  {
    id: "festivals",
    name: "Festival gifts",
    note: "Joy for every celebration",
    icon: "sparkles",
    accent: "bg-[#FFF0D9] text-[#96551F]",
  },
  {
    id: "customized",
    name: "Customized gifts",
    note: "Printed, engraved & personal",
    icon: "wand",
    accent: "bg-[#EAE8F8] text-[#5F518B]",
  },
  {
    id: "home-decor",
    name: "Home decoration",
    note: "Beautiful details for every room",
    icon: "home",
    accent: "bg-[#E6F0E9] text-[#38634A]",
  },
];

const COUPLE_PRODUCTS = [
  {
    name: "Together Forever Box",
    note: "A ready-to-gift hamper with sweet details for two.",
    image: IMAGES.giftBox,
    alt: "A beautifully wrapped gift box",
    tag: "Bestseller",
  },
  {
    name: "Matching Couple Mugs",
    note: "Personalize names, dates, or a favourite line.",
    image: IMAGES.mugs,
    alt: "Minimal mugs ready for custom printing",
    tag: "Customizable",
  },
  {
    name: "Memory Photo Frame",
    note: "Turn one special photograph into an everyday keepsake.",
    image: IMAGES.photoFrame,
    alt: "Decorative photo frames for a personalized gift",
    tag: "Made with love",
  },
];

const FESTIVALS = [
  {
    name: "Diwali",
    note: "Hampers, lights, sweets & festive décor",
    icon: "sparkles",
    color: "bg-[#FFF0D9] text-[#96551F]",
  },
  {
    name: "Christmas",
    note: "Gift boxes, ornaments & warm surprises",
    icon: "star",
    color: "bg-[#E6F0E9] text-[#38634A]",
  },
  {
    name: "Eid",
    note: "Elegant gifts made for sharing together",
    icon: "moon",
    color: "bg-[#E7EEF5] text-[#385D78]",
  },
  {
    name: "Raksha Bandhan",
    note: "Rakhis, sibling combos & sweet keepsakes",
    icon: "ribbon",
    color: "bg-[#FCE8E5] text-[#984B43]",
  },
  {
    name: "Holi & Navratri",
    note: "Colourful gifts for joyful festive moments",
    icon: "palette",
    color: "bg-[#EEE8F8] text-[#63528A]",
  },
  {
    name: "Every Celebration",
    note: "Birthdays, weddings, anniversaries & more",
    icon: "gift",
    color: "bg-[#FBE8EE] text-[#9D3F5F]",
  },
];

const CUSTOM_PRODUCTS = [
  {
    name: "Printed T-shirts",
    note: "Names, photos, logos, quotes, and matching designs.",
    image: IMAGES.tshirt,
    alt: "T-shirt ready for a custom printed design",
    icon: "shirt",
  },
  {
    name: "Custom Banners",
    note: "Birthday, wedding, welcome, and event banners.",
    image: IMAGES.banner,
    alt: "Celebration setting representing custom event banners",
    icon: "banner",
  },
  {
    name: "Name Chains & Charms",
    note: "Personalized chain designs with names and initials.",
    image: IMAGES.chain,
    alt: "Elegant chain jewelry for personalized name designs",
    icon: "chain",
  },
  {
    name: "Photo Gifts",
    note: "Mugs, frames, cushions, and memory keepsakes.",
    image: IMAGES.giftStack,
    alt: "A playful stack of gift boxes",
    icon: "camera",
  },
];

const HOME_DECOR = [
  {
    name: "Statement Wall Décor",
    note: "Frames, artwork, mirrors, and pieces that make a room feel personal.",
    image: IMAGES.livingRoom,
    alt: "Warm living room styled with wall decoration",
    icon: "frame",
    featured: true,
  },
  {
    name: "Decorative Lamps",
    note: "A warm glow for desks, bedrooms, and cozy corners.",
    image: IMAGES.lamp,
    alt: "A decorative lamp creating a warm glow",
    icon: "lamp",
  },
  {
    name: "Table & Shelf Accents",
    note: "Small objects that bring charm to everyday spaces.",
    image: IMAGES.decor,
    alt: "Tasteful home decoration displayed on shelves",
    icon: "home",
  },
];

const ICONS = {
  gift: (
    <>
      <path d="M20 12v10H4V12" />
      <path d="M2 7h20v5H2zM12 22V7" />
      <path d="M12 7H7.5A2.5 2.5 0 1 1 7.5 2C11 2 12 7 12 7Z" />
      <path d="M12 7h4.5A2.5 2.5 0 1 0 16.5 2C13 2 12 7 12 7Z" />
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
  wand: (
    <>
      <path d="m15 4 5 5L7 22H2v-5L15 4Z" />
      <path d="m13 6 5 5M6 3v4M4 5h4M19 16v4M17 18h4" />
    </>
  ),
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v11h14V10M9 21v-7h6v7" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  star: (
    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2Z" />
  ),
  moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />,
  ribbon: (
    <>
      <circle cx="12" cy="8" r="6" />
      <path d="M8.2 13 7 22l5-3 5 3-1.2-9" />
    </>
  ),
  palette: (
    <>
      <path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.6-1.4-.4-.4-.6-.9-.6-1.4 0-1.1.9-2 2-2H17a5 5 0 0 0 5-5C22 5.7 17.5 2 12 2Z" />
      <circle cx="7.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="10" cy="7" r=".5" fill="currentColor" />
      <circle cx="14" cy="7" r=".5" fill="currentColor" />
      <circle cx="16.5" cy="10.5" r=".5" fill="currentColor" />
    </>
  ),
  shirt: (
    <>
      <path d="m8 3-5 2-2 5 4 2v9h14v-9l4-2-2-5-5-2a4 4 0 0 1-8 0Z" />
      <path d="M8 3a4 4 0 0 0 8 0" />
    </>
  ),
  banner: (
    <>
      <path d="M5 22V3" />
      <path d="M5 4h14l-2.5 4L19 12H5" />
    </>
  ),
  chain: (
    <>
      <path d="m10.5 13.5 3-3" />
      <path d="M7.5 16.5 5 19a3.54 3.54 0 0 1-5-5l3-3a3.54 3.54 0 0 1 5 0" />
      <path
        d="m16.5 7.5 2.5-2.5a3.54 3.54 0 0 1 5 5l-3 3a3.54 3.54 0 0 1-5 0"
        transform="translate(-2 -2)"
      />
    </>
  ),
  camera: (
    <>
      <path d="M14.5 4 16 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-3h5Z" />
      <circle cx="12" cy="13" r="3" />
    </>
  ),
  frame: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </>
  ),
  lamp: (
    <>
      <path d="M8 2h8l3 9H5l3-9Z" />
      <path d="M12 11v7M8 22h8M9 18h6" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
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
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-extrabold uppercase tracking-[0.14em] ${
        dark
          ? "border-white/20 bg-white/10 text-[#FFE7DF]"
          : "border-[#E8D8D1] bg-white text-[#7D3E35]"
      }`}
    >
      <Icon name={icon} className="h-4 w-4" />
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, icon, title, copy, dark = false }) {
  return (
    <div className="max-w-2xl">
      <Eyebrow icon={icon} dark={dark}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={`mt-5 text-3xl font-black leading-tight tracking-[-0.025em] sm:text-4xl ${
          dark ? "text-white" : "text-[#3D2520]"
        }`}
      >
        {title}
      </h2>
      <p
        className={`mt-4 text-lg leading-8 ${
          dark ? "text-[#E6D4CE]" : "text-[#756159]"
        }`}
      >
        {copy}
      </p>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-[#E8DCD6] bg-white transition motion-safe:hover:-translate-y-1 hover:border-[#D3B1A7]">
      <div className="relative overflow-hidden bg-[#F1EAE6]">
        <img
          src={product.image}
          alt={product.alt}
          className="h-56 w-full object-cover transition duration-500 motion-safe:group-hover:scale-[1.03]"
          loading="lazy"
          decoding="async"
        />
        {product.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-sm font-extrabold text-[#6F352D] shadow-sm">
            {product.tag}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-xl font-extrabold text-[#3D2520]">
          {product.name}
        </h3>
        <p className="mt-2 leading-7 text-[#77645C]">{product.note}</p>
        <a
          href={LINKS.enquiry}
          className="mt-5 inline-flex min-h-11 items-center gap-2 font-extrabold text-[#7D3E35] outline-none hover:text-[#5E2A23] focus-visible:ring-2 focus-visible:ring-[#A96559]"
        >
          Ask about this gift
          <Icon name="arrow" className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}

export default function Gifts() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FFF9F5] font-sans text-[#2D211D] selection:bg-[#F5C6BC] selection:text-[#4F231D]">
      {/* Hero */}
      <section className="relative border-b border-[#EADFD9]">
        <div
          aria-hidden="true"
          className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#F8E1D9] opacity-80 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:px-12 lg:py-24">
          <div>
            <Eyebrow icon="gift">The GP Gift Shop collection</Eyebrow>
            <h1 className="mt-6 max-w-2xl text-4xl font-black leading-[1.07] tracking-[-0.04em] text-[#3D2520] sm:text-5xl lg:text-6xl">
              A gift for every person, moment & memory.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#6F5B53]">
              Explore romantic surprises, festive favourites, customized gifts,
              and beautiful home décor—all thoughtfully brought together in one
              joyful collection.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#gift-categories"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#7D3E35] px-6 py-3 font-extrabold text-white transition hover:bg-[#683128] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E9BBB0]"
              >
                Browse gift categories
                <Icon name="arrow" className="h-5 w-5" />
              </a>
              <a
                href="#customized"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#D8C2BA] bg-white px-6 py-3 font-extrabold text-[#51352F] transition hover:border-[#AF7A6E] hover:bg-[#FFF4EF] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E9BBB0]"
              >
                Create a custom gift
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-[#735F57]">
              {[
                "Thoughtful choices",
                "Beautiful finishing",
                "Made for every budget",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#F6DDD5] text-[#7D3E35]">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto grid w-full max-w-lg grid-cols-[1.08fr_0.92fr] gap-3 lg:mx-0 lg:justify-self-end">
            <div className="overflow-hidden rounded-xl border border-[#E1D1CA] bg-white p-2 shadow-[0_16px_45px_rgba(70,40,32,0.12)]">
              <img
                src={IMAGES.giftStack}
                alt="A cheerful stack of gift boxes"
                className="h-[500px] rounded-lg object-cover sm:h-[580px]"
                decoding="async"
                fetchPriority="high"
              />
            </div>
            <div className="mt-16 flex flex-col gap-3">
              <div className="overflow-hidden rounded-xl border border-[#E1D1CA] bg-white p-2 shadow-[0_12px_35px_rgba(70,40,32,0.1)]">
                <img
                  src={IMAGES.couple}
                  alt="Two people holding festive gifts"
                  className="h-56 rounded-lg object-cover sm:h-64"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
              <div className="rounded-xl bg-[#4B2823] p-5 text-white">
                <Icon name="sparkles" className="h-6 w-6 text-[#F4BDB1]" />
                <p className="mt-4 text-xl font-black leading-snug">
                  Small surprise.
                  <br />
                  Big feeling.
                </p>
                <p className="mt-2 text-sm leading-6 text-[#DEC8C2]">
                  That is the GP Gift Shop promise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category navigation */}
      <section
        id="gift-categories"
        className="scroll-mt-8 border-b border-[#EADFD9] bg-white"
      >
        <nav
          aria-label="Gift categories"
          className="mx-auto grid max-w-6xl gap-4 px-6 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12"
        >
          {CATEGORIES.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="group flex min-h-28 items-center gap-4 rounded-xl border border-[#E9DFDA] bg-[#FFFCFA] p-4 transition hover:border-[#D3B1A7] hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E9BBB0]"
            >
              <span
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${category.accent}`}
              >
                <Icon name={category.icon} className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-extrabold text-[#3D2520]">
                  {category.name}
                </span>
                <span className="mt-1 block text-sm leading-5 text-[#7B6860]">
                  {category.note}
                </span>
              </span>
            </a>
          ))}
        </nav>
      </section>

      {/* Couples gifts */}
      <section
        id="couples"
        className="scroll-mt-8 mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Couples gifts"
            icon="heart"
            title="Sweet surprises, chosen for two."
            copy="Celebrate love with meaningful gifts for anniversaries, weddings, date nights, and everyday moments worth remembering."
          />
          <a
            href={LINKS.enquiry}
            className="inline-flex min-h-11 w-fit items-center gap-2 font-extrabold text-[#7D3E35] outline-none hover:text-[#5E2A23] focus-visible:ring-2 focus-visible:ring-[#A96559]"
          >
            Plan a couple hamper
            <Icon name="arrow" className="h-5 w-5" />
          </a>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <article className="relative min-h-[520px] overflow-hidden rounded-xl bg-[#4B2823]">
            <img
              src={IMAGES.couple}
              alt="A couple hiding behind beautifully wrapped gifts"
              className="absolute inset-0 h-full w-full object-cover opacity-90"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2E1815] via-[#2E1815]/80 to-transparent p-7 pt-24 text-white sm:p-9">
              <span className="inline-flex rounded-full bg-white/20 px-3 py-1.5 text-sm font-bold backdrop-blur-sm">
                Couple favourite
              </span>
              <h3 className="mt-4 text-3xl font-black">
                Build-your-own love box
              </h3>
              <p className="mt-3 max-w-lg leading-7 text-[#F0DFDA]">
                Pick their favourite little things, add a personal message, and
                let us wrap the complete story beautifully.
              </p>
            </div>
          </article>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {COUPLE_PRODUCTS.map((product) => (
              <article
                key={product.name}
                className="group grid overflow-hidden rounded-xl border border-[#E8DCD6] bg-white sm:grid-cols-[150px_1fr] lg:grid-cols-[180px_1fr]"
              >
                <div className="overflow-hidden bg-[#F1EAE6]">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="h-48 w-full object-cover transition duration-500 motion-safe:group-hover:scale-[1.03] sm:h-full"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-5">
                  <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-[#A35C50]">
                    {product.tag}
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold text-[#3D2520]">
                    {product.name}
                  </h3>
                  <p className="mt-2 leading-6 text-[#77645C]">
                    {product.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Festival gifts */}
      <section id="festivals" className="scroll-mt-8 bg-[#4B2823] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Festival gifts"
              icon="sparkles"
              title="Make every celebration feel brighter."
              copy="From traditional festivals to family milestones, discover gifts made for sharing joy, gratitude, and togetherness."
              dark
            />
            <a
              href={LINKS.enquiry}
              className="inline-flex min-h-11 w-fit items-center gap-2 font-extrabold text-[#FFD4C9] outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-[#FFD4C9]"
            >
              Ask for a festive hamper
              <Icon name="arrow" className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FESTIVALS.map((festival) => (
              <article
                key={festival.name}
                className="rounded-xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm transition hover:border-white/30 hover:bg-white/20"
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-xl ${festival.color}`}
                >
                  <Icon name={festival.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-white">
                  {festival.name}
                </h3>
                <p className="mt-2 leading-7 text-[#E3D1CB]">{festival.note}</p>
                <a
                  href={LINKS.enquiry}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-[#FFD4C9] outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-[#FFD4C9]"
                >
                  View gift ideas
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Customized gifts */}
      <section
        id="customized"
        className="scroll-mt-8 mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Customized & printed gifts"
            icon="wand"
            title="Your idea, made especially for them."
            copy="Bring a photo, name, message, or design. We will help you turn it into a one-of-a-kind gift that feels truly personal."
          />
          <div className="rounded-xl border border-[#E6D6CF] bg-white p-4 text-sm leading-6 text-[#705D55] lg:max-w-xs">
            <strong className="block text-[#4E312B]">
              Have your own photo?
            </strong>
            Send it with your size, colour, quantity, and required date for a
            quick custom-order estimate.
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CUSTOM_PRODUCTS.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-xl border border-[#E8DCD6] bg-white transition motion-safe:hover:-translate-y-1 hover:border-[#D3B1A7]"
            >
              <div className="relative overflow-hidden bg-[#F1EAE6]">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="h-64 w-full object-cover transition duration-500 motion-safe:group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-lg bg-white text-[#7D3E35] shadow-sm">
                  <Icon name={product.icon} className="h-5 w-5" />
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-extrabold text-[#3D2520]">
                  {product.name}
                </h3>
                <p className="mt-2 leading-7 text-[#77645C]">{product.note}</p>
                <a
                  href={LINKS.enquiry}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-[#7D3E35] outline-none hover:text-[#5E2A23] focus-visible:ring-2 focus-visible:ring-[#A96559]"
                >
                  Start customizing
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Home decoration */}
      <section
        id="home-decor"
        className="scroll-mt-8 border-y border-[#E4DAD4] bg-[#F1ECE7]"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24">
          <SectionHeading
            eyebrow="Home decoration items"
            icon="home"
            title="Gifts that make a house feel more like home."
            copy="Discover warm, useful, and beautiful pieces for housewarmings, weddings, festive refreshes, or your own favourite corner."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-[1.18fr_0.82fr]">
            <article className="group relative min-h-[540px] overflow-hidden rounded-xl bg-[#D9D0C9]">
              <img
                src={HOME_DECOR[0].image}
                alt={HOME_DECOR[0].alt}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 motion-safe:group-hover:scale-[1.02]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#251D19] via-[#251D19]/75 to-transparent p-7 pt-28 text-white sm:p-9">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-white/20 backdrop-blur-sm">
                  <Icon name={HOME_DECOR[0].icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-3xl font-black">
                  {HOME_DECOR[0].name}
                </h3>
                <p className="mt-3 max-w-xl leading-7 text-[#ECE2DE]">
                  {HOME_DECOR[0].note}
                </p>
              </div>
            </article>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {HOME_DECOR.slice(1).map((item) => (
                <article
                  key={item.name}
                  className="group grid overflow-hidden rounded-xl border border-[#DCD0C8] bg-white sm:grid-rows-[210px_1fr] lg:grid-cols-[0.95fr_1.05fr] lg:grid-rows-1"
                >
                  <div className="overflow-hidden bg-[#DDD4CD]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full min-h-56 w-full object-cover transition duration-500 motion-safe:group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#F5EAE4] text-[#7D3E35]">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-xl font-extrabold text-[#3D2520]">
                      {item.name}
                    </h3>
                    <p className="mt-2 leading-7 text-[#77645C]">{item.note}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Custom order CTA */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="grid overflow-hidden rounded-xl border border-[#E3D5CF] bg-[#7D3E35] lg:grid-cols-[1.08fr_0.92fr]">
            <div className="p-8 text-white sm:p-10 lg:p-12">
              <Eyebrow icon="wand" dark>
                Your gift, your way
              </Eyebrow>
              <h2 className="mt-5 text-3xl font-black tracking-[-0.025em] sm:text-4xl">
                Have a gift idea you do not see here?
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-8 text-[#EAD8D2]">
                Tell us the occasion, your budget, and the person you are
                celebrating. GP Gift Shop will help you shape a thoughtful
                custom option.
              </p>
              <a
                href={LINKS.enquiry}
                className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#F4C4B8] px-6 py-3 font-extrabold text-[#4B2823] transition hover:bg-[#FFD7CD] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
              >
                Start a custom order
                <Icon name="arrow" className="h-5 w-5" />
              </a>
            </div>

            <div className="grid gap-px bg-white/20 sm:grid-cols-3 lg:grid-cols-1">
              {[
                [
                  "01",
                  "Share your idea",
                  "Occasion, photo, text, size & quantity",
                ],
                [
                  "02",
                  "Approve the design",
                  "Confirm the look before we make it",
                ],
                [
                  "03",
                  "Collect your gift",
                  "Beautifully finished and ready to give",
                ],
              ].map(([number, title, text]) => (
                <div
                  key={number}
                  className="bg-[#6D352D] p-6 text-white lg:px-8"
                >
                  <span className="text-sm font-black tracking-[0.15em] text-[#F3BCAF]">
                    {number}
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#E2CDC7]">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-[#816F67]">
            GP Gift Shop · Thoughtful choices for every celebration.
          </p>
        </div>
      </section>
    </main>
  );
}
