import { ArrowDown, Mail } from "lucide-react";
import React from "react";
import { useEffect, useRef } from "react";
const HeroSection = () => {
  const shopButtonRef = useRef();
  const containrRef = useRef();

  //   Floating button traking effect
  useEffect(() => {
    const btn = shopButtonRef.current;
    const container = containrRef.current;

    if (!btn || !container) return;
    let rafId = null;
    let targetX = 0;
    let targetY = 0;

    // Adjust here: how far (in px) button can move from
    // its original position
    const maxOffset = 180;
    const getRect = () => container.getBoundingClientRect();

    function onMouseMove(e) {
      const rect = getRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);

      const nx = relX / (rect.width / 2);
      const ny = relY / (rect.height / 2);

      targetX = Math.max(-1, Math.min(1, nx)) * maxOffset;
      targetY = Math.max(-1, Math.min(1, ny)) * maxOffset;

      if (!rafId) rafId = requestAnimationFrame(animate);
    }

    function onMouseEnter(e) {
      onMouseMove(e);
    }

    function onMouseLeave() {
      // return to default
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(animate);
    }

    // Simple lerm animation
    function animate() {
      const style = btn.style;
      const cur = btn.__pos || { x: 0, y: 0 };
      cur.x += (targetX - cur.x) * 0.12;
      cur.y += (targetY - cur.y) * 0.12;
      style.transform = `translate(${cur.x}px, ${cur.y}px)`;
      btn.__pos = cur;
      const diff = Math.abs(targetX - cur.x) + Math.abs(targetY - cur.y);

      if (diff > 0.3) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;

        if (targetX === 0 && targetY === 0) {
          style.transform = "";
          btn.__pos = { x: 0, y: 0 };
        }
      }
    }

    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseenter", onMouseEnter);
    container.addEventListener("mouseleave", onMouseLeave);
    return () => {
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseenter", onMouseEnter);
      container.removeEventListener("mouseleave", onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left Col */}
        <div className="flex flex-col space-y-4">
          {/* Top Text Block */}
          <div className="bg-zinc-900 h-[480px] col justify-between p-8 rounded-3xl shadow-sm">
            <h2 className="text-6xl uppercase impact text-white shadow-sm">
              FOR{" "}
              <img
                src="/svg/arrow.svg"
                alt="arrow"
                className="inline-block w-40 ml-5"
              />{" "}
              <br /> EVERYONE <br /> BUT <br /> NOT ANYONE
            </h2>
            <p className="text-zinc-300">
              We establish personal relationships with our boutiques, to make
              sure each is vetted for a stress-free shopping experience
            </p>
          </div>

          {/* Bottom Small Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* 1 */}
            <div className="relative h-[230px] bg-zinc-300 rounded-3xl flex items-end p-3 overflow-clip">
              <div className="absolute inset-0 bg-[url(/images/port-1.png)] bg-cover bg-top"></div>
              <span className="bg-zinc-900/70 backdrop-blur-sm text-white font-semibold tracking-wide z-20 px-2 py-1 rounded-full">
                #RISTOP
              </span>
            </div>
            {/* 2 */}
            <div className="relative h-[230px] bg-[#586D64] rounded-3xl flex items-end p-3 overflow-clip">
              <div className="absolute inset-0 bg-[url(/images/port-2.png)] bg-cover bg-top"></div>
              <span className="bg-zinc-900/70 backdrop-blur-sm text-white font-semibold tracking-wide z-20 px-2 py-1 rounded-full">
                #INSULATED
              </span>
            </div>
          </div>
        </div>

        {/* 🔷 Right Col */}
        <div
          ref={containrRef}
          className="relative hidden lg:inline-flex bg-[url(https://images.unsplash.com/photo-1582127975623-baf1e7eed613?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1vZGVsJTIwcG9ydHJhaXR8ZW58MHx8MHx8fDA%3D)] bg-cover rounded-3xl overflow-hidden"
        >
          {/* Image Placeholder */}
          {/* <div className="w-full h-full flex items-center justify-center text-zinc-500">
            Hero Image Place Holder
          </div> */}

          {/* ShopNow Floating Btn */}
          <div
            ref={shopButtonRef}
            className="absolute bottom-80 right-45 size-20 center-item bg-zinc-800/80 backdrop-blur-md text-zinc-50 uppercase rounded-full border border-zinc-100"
          >
            SHOP <br /> NOW
          </div>

          {/* Buttons Overlaying Image */}
          <div className="absolute bottom-4 right-4 flex space-x-3">
            {/* 1 */}
            <button className="group bg-white/90 backdrop-blur-xs cursor-pointer centered-row gap-10 text-zinc-900 text-xs uppercase pl-3 pr-2 py-1 rounded-full hover:bg-zinc-900 hover:text-zinc-50 transition-all duration-200 ease-in font-semibold">
              Learn More
              <span className="size-8 bg-zinc-800 group-hover:bg-zinc-100 rounded-full center-item">
                <ArrowDown className="text-zinc-50 group-hover:text-zinc-800" />
              </span>
            </button>

            {/* 2 */}
            <button className="border border-zinc-50 group backdrop-blur-xs cursor-pointer centered-row gap-10 text-zinc-50 text-xs uppercase pl-3 pr-2 py-1 rounded-full hover:bg-zinc-900 hover:text-zinc-50 transition-all duration-200 ease-in font-semibold">
              Contact Us
              <span className="size-8 bg-zinc-50 rounded-full center-item">
                <Mail className="text-zinc-800 w-5" />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Shop Now Btn */}
        <div className="w-full md:hidden bg-[#586b3f] text-white p-4 uppercase center-item rounded-full">
          SHOP NOW
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
