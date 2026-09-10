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
    ProductImage3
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
      currentQuantity > 1 ? currentQuantity - 1 : 1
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
      }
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
      }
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
      <section className="min-h-screen flex items-center justify-center px-6 py-16 mt-10">
        <div className="w-full max-w-7xl min-h-180 rounded-4xl p-8 lg:p-12 flex flex-col lg:flex-row gap-10">
          <div className="w-full lg:w-1/2 flex flex-col justify-center px-2 lg:px-8">
            <p className="text-sm tracking-[0.25em] uppercase text-[#8b6b3f] font-medium mb-4">
              Ayurvedic • Natural • Traditional
            </p>

            <h1 className="text-5xl lg:text-6xl font-semibold tracking-tight text-[#160e02] leading-[1.05]">
              सुगंधित उटणे
            </h1>

            <p className="mt-6 max-w-xl text-base lg:text-lg leading-8 text-[#3d3b39]">
              A traditional Ayurvedic blend made with fragrant natural
              ingredients for a refreshing, cleansing and soothing bathing
              experience.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3 max-w-xl">
              <div className="rounded-2xl bg-white/70 px-4 py-4">
                <p className="text-xl">🌿</p>
                <p className="mt-2 text-sm font-medium text-[#29251f]">
                  Ayurvedic
                </p>
                <p className="text-xs text-[#8a8177] mt-1">
                  Natural blend
                </p>
              </div>

              <div className="rounded-2xl bg-white/70 px-4 py-4">
                <p className="text-xl">✨</p>
                <p className="mt-2 text-sm font-medium text-[#29251f]">
                  Fragrant
                </p>
                <p className="text-xs text-[#8a8177] mt-1">
                  Natural aroma
                </p>
              </div>

              <div className="rounded-2xl bg-white/70 px-4 py-4">
                <p className="text-xl">🛁</p>
                <p className="mt-2 text-sm font-medium text-[#29251f]">
                  Daily Ritual
                </p>
                <p className="text-xs text-[#8a8177] mt-1">
                  For bathing
                </p>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-sm text-[#8a8177]">Starting from</p>

              <div className="flex items-center gap-3 mt-1">
                <h2 className="text-4xl font-semibold text-[#000000]">
                  ₹{totalPrice}
                </h2>

                <span className="text-sm text-[#1f1c19]">
                  / pack
                </span>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-medium text-[#29251f] mb-3">
                Select Pack Size
              </p>

              <div className="flex gap-3">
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

            <div className="mt-7 flex flex-col sm:flex-row gap-4">
              <div className="flex items-center justify-between w-full sm:w-32 h-12 px-3 rounded-xl border border-[#d5cabe] bg-white">
                <button
                  onClick={decreaseQuantity}
                  className="text-xl text-[#29251f]"
                >
                  −
                </button>

                <span className="font-medium text-[#29251f]">
                  {quantity}
                </span>

                <button
                  onClick={increaseQuantity}
                  className="text-xl text-[#29251f]"
                >
                  +
                </button>
              </div>

              <button className="flex-1 h-12 rounded-xl bg-[#6b3d2e] text-white font-medium hover:bg-[#542f24] transition">
                Add to Cart
              </button>

              <button className="flex-1 h-12 rounded-xl border border-[#6b3d2e] text-[#6b3d2e] font-medium hover:bg-[#6b3d2e] hover:text-white transition">
                Buy Now
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#81776c]">
              <span>✓ Traditional Ayurvedic blend</span>
              <span>✓ Naturally fragrant</span>
              <span>✓ Made for everyday bathing</span>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col">
            <div className="aspect-3/2 w-full overflow-hidden rounded-[28px] bg-[#eee5d8]">
              <img
                src={galleryImages[0]}
                alt="Sughandit Utaan"
                className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]"
              />
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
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
        <div className="flex flex-col items-center gap-14 w-7xl min-h-screen mx-auto">
          <div
            ref={splitTriggerRef}
            className="mt-10 "
          >
            {showSplitText && (
              <SplitText
                text=" GP Gift Shop"
                className="text-6xl text-white leading-normal font-bold text-center"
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

          <div
            ref={masonryTriggerRef}
            className="w-full box-content bg-black"
          >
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

      <section className="min-h-screen flex items-center justify-center bg-black">
        <ImgScroll />
      </section>
      <Footer />
    </main>
  );
};

export default Home;