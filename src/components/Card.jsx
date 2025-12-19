import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
const Card = () => {
  const navigate = useNavigate();
  const [mangaData, setMangaData] = useState([]);
  const [index, setIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const startX = useRef(0);
  const isDragging = useRef(false);
  const THRESHOLD = 80; // ระยะลากขั้นต่ำ
  const openDetail = (id) => {
    navigate(`/manga/${id}`);
  };
  const FetchManga = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(
        "https://api.jikan.moe/v4/top/manga?limit=10"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      setMangaData(data.data);
      console.log(data.data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching manga recommendations:", error);
    }
  };

  useEffect(() => {
    FetchManga();
  }, []);
  const prev = () => {
    setIndex((i) => (i === 0 ? mangaData.length - 1 : i - 1));
  };

  const next = () => {
    setIndex((i) => (i === mangaData.length - 1 ? 0 : i + 1));
  };

  const getPosition = (i) => {
    if (i === index) return "center";
    if (i === (index - 1 + mangaData.length) % mangaData.length) return "left";
    if (i === (index - 2 + mangaData.length) % mangaData.length) return "left2";
    if (i === (index + 1) % mangaData.length) return "right";
    if (i === (index + 2) % mangaData.length) return "right2";
    return "hidden";
  };

  const onStart = (x) => {
    startX.current = x;
    isDragging.current = true;
  };

  const onEnd = (x) => {
    if (!isDragging.current) return;
    const diff = x - startX.current;
    isDragging.current = false;

    if (diff > THRESHOLD) prev();
    else if (diff < -THRESHOLD) next();
  };

  const thisManga = () => {
    console.log(mangaData[index]);
  };
  if (!mangaData.length) return null;
  if (isLoading) return <div>Loading...</div>;
  return (
    <>
      <div>
        <h2 className="text-3xl font-bold text-center font-display pt-8">
          Top Manga
        </h2>
      </div>
      <div
        className="relative w-full h-[500px] flex items-center justify-center overflow-hidden font-display"
        onMouseDown={(e) => onStart(e.clientX)}
        onMouseUp={(e) => onEnd(e.clientX)}
        onMouseLeave={(e) => onEnd(e.clientX)}
        onTouchStart={(e) => onStart(e.touches[0].clientX)}
        onTouchEnd={(e) => onEnd(e.changedTouches[0].clientX)}
      >
        {/* Cards */}
        {mangaData.map((item, i) => {
          const pos = getPosition(i);
          const isCenter = pos === "center";
          return (
            <div
              key={item.mal_id}
              onClick={() => {
                !isCenter && setIndex(i);
                isCenter && thisManga();
                isCenter && openDetail(item.mal_id);
              }}
              className={`absolute transition-all duration-700 ease-in-out will-change-transform rounded-xl
               ${
                 pos === "center" && "scale-110 z-30 opacity-100 cursor-pointer"
               }
              ${
                pos === "left" &&
                "-translate-x-[280px] scale-95 z-20 opacity-90 cursor-pointer"
              }
              ${
                pos === "left2" &&
                "-translate-x-[560px] scale-85 z-10 opacity-80"
              }
              ${
                pos === "right" &&
                "translate-x-[280px] scale-95 z-20 opacity-90 cursor-pointer"
              }
              ${
                pos === "right2" &&
                "translate-x-[560px] scale-85 z-10 opacity-80"
              }
              ${pos === "hidden" && "opacity-0 scale-75 pointer-events-none"}
            `}
            >
              <div className="w-[260px] h-[380px] rounded-xl overflow-hidden shadow-lg relative">
                <img
                  src={item.images.jpg.large_image_url}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute bottom-0 w-full p-4 bg-gradient-to-t from-black to-transparent text-white ">
                  <h3 className="font-semi truncate text-2xl">{item.title}</h3>
                  <p className="text-sm opacity-80">{item.title_japanese}</p>
                  <p className="text-sm opacity-80">⭐ {item.score}</p>
                </div>
              </div>
            </div>
          );
        })}

        {/* Arrows */}
        <button
          onClick={prev}
          className="absolute left-6 zinc-600 text-7xl z-30 hover:scale-125"
        >
          ‹
        </button>
        <button
          onClick={next}
          className="absolute right-6 zinc-600 text-7xl z-30 hover:scale-125"
        >
          ›
        </button>

        {/* Indicators */}
        <div className="absolute bottom-0 flex gap-2 ">
          {mangaData.map((_, i) => (
            <div
              key={i}
              className={`w-1 h-1 rounded-full transition-all duration-300 justify-center items-center
              ${i === index ? "bg-zinc-600 w-2 h-1" : "bg-zinc-400"}
            `}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Card;
