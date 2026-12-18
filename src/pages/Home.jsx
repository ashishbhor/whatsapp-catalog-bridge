import { useEffect, useRef, useState } from "react";
import ImgScroll from "../componentes/ImgScroll";
import Footer from "../componentes/Footer";
import SplitText from "../componentes/SplitText";
import Masonry from "../componentes/Masonry";

import Gift1 from "../assets/gift1.jpg";
import Gift2 from "../assets/gift2.jpg";
import Gift4 from "../assets/gift4.jpg";
import Gift5 from "../assets/gift5.jpg";
import Gift6 from "../assets/gift6.jpg";
import Gift7 from "../assets/gift7.jpg";
import Gift8 from "../assets/gift8.jpg";
import Gift9 from "../assets/gift9.jpg";
import Gift10 from "../assets/gift10.jpg";
import Gift11 from "../assets/gift11.jpg";
import Gift12 from "../assets/gift12.jpg";
import Gift13 from "../assets/gift13.jpg";
import Gift14 from "../assets/gift14.jpg";
import Gift15 from "../assets/gift15.jpg";
import Gift16 from "../assets/gift16.jpg";

import ProductImage from "../assets/product.png";
import ProductImage1 from "../assets/pro1.png";
import ProductImage2 from "../assets/pro2.png";
import ProductImage3 from "../assets/pro3.png";

const Home = () => {
  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };

  const splitTriggerRef = useRef(null);
  const masonryTriggerRef = useRef(null);

  const [showSplitText, setShowSplitText] = useState(false);
  const [showMasonry, setShowMasonry] = useState(false);

  const [galleryImages, setGalleryImages] = useState([
    ProductImage,
    ProductImage1,
    ProductImage2,
    ProductImage3,
  ]);

  const [selectedPack, setSelectedPack] = useState("30gm");
  const [quantity, setQuantity] = useState(1);

  const packPrices = {
    "30gm": 30,
    "90gm": 90,
    "180gm": 180,
  };

  const selectedPrice = packPrices[selectedPack];
  const totalPrice = selectedPrice * quantity;

  const handleImageChange = (index) => {
    if (index === 0) return;

    setGalleryImages((currentImages) => {
      const updatedImages = [...currentImages];
      const clickedImage = updatedImages[index];

      updatedImages[index] = updatedImages[0];
      updatedImages[0] = clickedImage;

      return updatedImages;
    });
  };

  const increaseQuantity = () => {
    setQuantity((currentQuantity) => currentQuantity + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((currentQuantity) =>
      currentQuantity > 1 ? currentQuantity - 1 : 1,
    );
  };

  useEffect(() => {
    const splitObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowSplitText(true);
          splitObserver.disconnect();
        }
      },
      {
        threshold: 0.1,
      },
    );

    const masonryObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowMasonry(true);
          masonryObserver.disconnect();
        }
      },
      {
        threshold: 0.1,
      },
    );

    if (splitTriggerRef.current) {
      splitObserver.observe(splitTriggerRef.current);
    }

    if (masonryTriggerRef.current) {
      masonryObserver.observe(masonryTriggerRef.current);
    }

    return () => {
      splitObserver.disconnect();
      masonryObserver.disconnect();
    };
  }, []);

  const items = [
    {
      id: "1",
      img: Gift1,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 400,
    },
    {
      id: "2",
      img: Gift2,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 250,
    },
    {
      id: "4",
      img: Gift4,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 600,
    },
    {
      id: "5",
      img: Gift5,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 300,
    },
    {
      id: "6",
      img: Gift6,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 600,
    },
    {
      id: "7",
      img: Gift7,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 600,
    },
    {
      id: "8",
      img: Gift8,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 600,
    },
    {
      id: "9",
      img: Gift9,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 900,
    },
    {
      id: "10",
      img: Gift10,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 600,
    },
    {
      id: "11",
      img: Gift11,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 600,
    },
    {
      id: "12",
      img: Gift12,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 600,
    },
    {
      id: "13",
      img: Gift13,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 600,
    },
    {
      id: "14",
      img: Gift14,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 600,
    },
    {
      id: "15",
      img: Gift15,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 600,
    },
    {
      id: "16",
      img: Gift16,
      url: "https://chat.whatsapp.com/L172l5RnTaMJpHQfTUIOyG?mode=ac_t",
      height: 600,
    },
  ];

  return (
    <main>
      <section className="mt-24 flex min-h-0 w-full items-start justify-center px-4 pb-10 pt-6 sm:mt-20 sm:min-h-screen sm:items-center sm:px-6 sm:py-16 lg:mt-10">
        <div className="flex min-h-0 w-full max-w-7xl flex-col gap-5 overflow-hidden rounded-3xl p-3 sm:gap-10 sm:p-6 lg:min-h-[45rem] lg:flex-row lg:gap-10 lg:rounded-4xl lg:p-12">
          <div className="flex w-full min-w-0 flex-col justify-center px-1 sm:px-2 lg:w-1/2 lg:px-8">
            <p className="mb-3 hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b6b3f] sm:mb-4 sm:text-sm sm:tracking-[0.25em] lg:block">
              Ayurvedic • Natural • Traditional
            </p>

            <h1 className="text-[2rem] font-semibold tracking-tight text-[#160e02] leading-[1.08] sm:text-5xl lg:text-6xl">
              सुगंधित उटणे
            </h1>
            <p className="order-2 mb-1 mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b6b3f] sm:text-sm lg:hidden">
              Ayurvedic • Natural • Traditional
            </p>
            <div className="order-3 mt-2 lg:hidden">
              <div
                className="product-gallery-track -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3"
                aria-label="Swipe to view product photos"
              >
                {galleryImages.map((image, index) => (
                  <div
                    key={image}
                    className="w-[84%] min-w-[84%] snap-center overflow-hidden rounded-[1.6rem] border border-white/70 bg-[#f5eee5] shadow-[0_14px_35px_rgba(66,45,28,0.12)]"
                  >
                    <img
                      src={image}
                      alt={`Sughandit Utaan product view ${index + 1}`}
                      className="aspect-[1/1.03] w-full object-cover"
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
              <p className="px-1 text-center text-[11px] font-medium tracking-[0.16em] text-[#75695e]">
                SWIPE TO EXPLORE · {galleryImages.length} PHOTOS
              </p>
            </div>

            <p className="order-6 mt-4 hidden max-w-xl text-sm leading-6 text-[#3d3b39] sm:mt-6 sm:block sm:text-base sm:leading-8 lg:text-lg">
              A traditional Ayurvedic blend made with fragrant natural
              ingredients for a refreshing, cleansing and soothing bathing
              experience.
            </p>

            <div className="order-7 mt-5 grid max-w-xl grid-cols-3 gap-2 sm:order-none sm:mt-8 sm:gap-3">
              <div className="rounded-xl bg-white/65 px-2.5 py-3 sm:rounded-2xl sm:px-4 sm:py-4">
                <p className="text-base sm:text-xl">🌿</p>
                <p className="mt-1 text-[11px] font-semibold leading-tight text-[#29251f] sm:mt-2 sm:text-sm">
                  Ayurvedic
                </p>
                <p className="mt-1 hidden text-xs text-[#8a8177] min-[390px]:block">Natural blend</p>
              </div>

              <div className="rounded-2xl bg-white/70 px-4 py-4">
                <p className="text-base sm:text-xl">✨</p>
                <p className="mt-2 text-sm font-medium text-[#29251f]">
                  Fragrant
                </p>
                <p className="text-xs text-[#8a8177] mt-1">Natural aroma</p>
              </div>

              <div className="rounded-2xl bg-white/70 px-4 py-4">
                <p className="text-base sm:text-xl">🛁</p>
                <p className="mt-2 text-sm font-medium text-[#29251f]">
                  Daily Ritual
                </p>
                <p className="text-xs text-[#8a8177] mt-1">For bathing</p>
              </div>
            </div>

            <div className="order-4 mt-3 sm:order-none sm:mt-8">
              <p className="text-sm text-[#8a8177]">Starting from</p>

              <div className="flex items-center gap-3 mt-1">
                <h2 className="text-3xl font-semibold text-[#000000] sm:text-4xl">
                  ₹{totalPrice}
                </h2>

                <span className="text-sm text-[#1f1c19]">/ pack</span>
              </div>
            </div>

            <div className="order-5 mt-3 sm:order-none sm:mt-6">
              <p className="text-sm font-medium text-[#29251f] mb-3">
                Select Pack Size
              </p>

              <div className="flex w-full max-w-md gap-2 sm:gap-3">
                <button
                  onClick={() => setSelectedPack("30gm")}
                  className={`px-5 py-3 rounded-xl border-2 text-sm font-medium transition ${
                    selectedPack === "30gm"
                      ? "border-[#6b3d2e] bg-[#6b3d2e] text-white"
                      : "border-[#d5cabe] bg-white text-[#29251f] hover:border-[#6b3d2e]"
                  }`}
                >
                  30gm
                </button>

                <button
                  onClick={() => setSelectedPack("90gm")}
                  className={`px-5 py-3 rounded-xl border text-sm transition ${
                    selectedPack === "90gm"
                      ? "border-2 border-[#6b3d2e] bg-[#6b3d2e] text-white font-medium"
                      : "border-[#d5cabe] bg-white text-[#29251f] hover:border-[#6b3d2e]"
                  }`}
                >
                  90gm
                </button>

                <button
                  onClick={() => setSelectedPack("180gm")}
                  className={`px-5 py-3 rounded-xl border text-sm transition ${
                    selectedPack === "180gm"
                      ? "border-2 border-[#6b3d2e] bg-[#6b3d2e] text-white font-medium"
                      : "border-[#d5cabe] bg-white text-[#29251f] hover:border-[#6b3d2e]"
                  }`}
                >
                  180gm
                </button>
              </div>
            </div>

            <div className="order-6 mt-3 flex flex-row items-center gap-3 sm:order-none sm:mt-7 sm:gap-4">
              <div className="flex h-10 w-[116px] shrink-0 items-center justify-between rounded-xl border border-[#d5cabe] bg-white px-3 sm:h-12 sm:w-32">
                <button
                  onClick={decreaseQuantity}
                  className="text-xl text-[#29251f]"
                >
                  −
                </button>

                <span className="font-medium text-[#29251f]">{quantity}</span>

                <button
                  onClick={increaseQuantity}
                  className="text-xl text-[#29251f]"
                >
                  +
                </button>
              </div>
              <button className="h-10 min-w-0 flex-1 rounded-xl border border-[#6b3d2e] px-3 text-sm font-medium text-[#6b3d2e] transition hover:bg-[#6b3d2e] hover:text-white sm:h-12">
                Buy Now
              </button>
            </div>

            <div className="order-8 mt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-[10px] leading-5 text-[#81776c] sm:order-none sm:mt-6 sm:gap-x-6 sm:gap-y-2 sm:text-xs">
              <span>✓ Traditional Ayurvedic blend</span>
              <span>✓ Naturally fragrant</span>
              <span>✓ Made for everyday bathing</span>
            </div>
          </div>

          <div className="hidden w-full min-w-0 flex-col lg:flex lg:w-1/2">
            <div className="aspect-3/2 w-full overflow-hidden rounded-[28px] bg-[#eee5d8]">
              <img
                src={galleryImages[0]}
                alt="Sughandit Utaan"
                className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]"
              />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-4">
              {galleryImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => handleImageChange(index)}
                  className={`h-32 rounded-2xl overflow-hidden bg-[#eee5d8] transition ${
                    index === 0
                      ? "border-2 border-[#1f1e1e]"
                      : "border border-[#ddd2c5] hover:border-[#1d0c04]"
                  }`}
                >
                  <img
                    src={image}
                    alt="Sughandit Utaan product"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen bg-black">
        <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center gap-8 px-4 py-8 sm:gap-14 sm:px-6">
          <div ref={splitTriggerRef} className="mt-10 ">
            {showSplitText && (
              <SplitText
                text=" GP Gift Shop"
                className="text-4xl font-bold leading-tight text-center text-white sm:text-5xl lg:text-6xl"
                delay={50}
                duration={1.75}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="center"
                onLetterAnimationComplete={handleAnimationComplete}
                showCallback
              />
            )}
          </div>

          <div ref={masonryTriggerRef} className="box-border w-full min-w-0 bg-black">
            {showMasonry && (
              <Masonry
                items={items}
                ease="power3.out"
                duration={0.6}
                stagger={0.05}
                animateFrom="bottom"
                scaleOnHover={true}
                hoverScale={0.95}
                blurToFocus={true}
                colorShiftOnHover={false}
              />
            )}
          </div>
        </div>
      </section>

      <section className="flex min-h-[60vh] w-full items-center justify-center overflow-hidden bg-black px-4 py-12 sm:min-h-screen">
        <ImgScroll />
      </section>
      <Footer />
    </main>
  );
};

export default Home;
