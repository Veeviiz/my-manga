import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const RecomentsSection = () => {
  const navigate = useNavigate();
  const [mangaData, setMangaData] = useState([]);
  const openDetail = (id) => {
    navigate(`/manga/${id}`);
  };
  const FetchManga = async () => {
    try {
      const response = await fetch(
        "https://api.jikan.moe/v4/recommendations/manga"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      const sliced = data.data.slice(0, 14);
      const uniqueManga = sliced.filter(
        (item, index, self) =>
          index ===
          self.findIndex((t) => t.entry[0].mal_id === item.entry[0].mal_id)
      );
      setMangaData(uniqueManga);
      console.log("data", sliced);
    } catch (error) {
      console.error("Error fetching manga recommendations:", error);
    }
  };

  useEffect(() => {
    FetchManga();
  }, []);
  if (!mangaData.length) return null;
  return (
    <>
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-left font-display pt-12 px-4 sm:px-8 md:px-16">
          Recommended Manga
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 px-4 sm:px-8 md:px-16 py-8">
        {mangaData.map((item, i) => {
          const firstEntry = item.entry[0];
          return (
            <div key={item.mal_id} className="w-full">
              <div className="w-full scale-100 rounded-xl overflow-hidden shadow-lg relative hover:scale-105 transform transition-transform duration-300 ">
                <img
                  key={i}
                  src={firstEntry?.images?.jpg?.image_url}
                  alt={firstEntry?.title || "manga"}
                  loading="lazy"
                  className="w-full h-85 object-cover cursor-pointer"
                  onClick={() => openDetail(firstEntry.mal_id)}
                />

                {/* Overlay */}
                <div className="absolute bottom-0 w-full p-3 bg-gradient-to-t from-black to-transparent text-white">
                  <h3 className="font-semibold truncate text-sm sm:text-base">
                    {firstEntry?.title}
                  </h3>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default RecomentsSection;
