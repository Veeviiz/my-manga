import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
const MangaDetail = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchManga = async () => {
      try {
        const response = await fetch(
          `https://api.jikan.moe/v4/manga/${id}/full`
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const json = await response.json();
        setData(json.data);
        console.log("Manga Detail:", json.data);
      } catch (error) {
        console.error("Error fetching manga detail:", error);
      }
    };
    fetchManga();
  }, [id]);
  return (
    <>
      <div>
        {data ? (
          <div
            className="mt-16 mx-4 md:m-16 rounded-lg  bg-white/10 
  backdrop-blur-md  p-6 md:p-8 shadow-lg flex flex-col md:flex-row items-start gap-6 md:gap-8 "
          >
            <div className="w-full md:w-1/3 flex justify-center items-start">
              <img
                src={data.images.jpg.image_url}
                alt={data.title}
                className="w-80 max-w-xs md:max-w-full object-cover rounded"
              />
            </div>
            <div className="w-full md:w-2/3 flex flex-col justify-start items-start">
              {/* Title */}
              <div>
                <h1 className="text-2xl md:text-4xl font-bold font-display">
                  {data.title}
                </h1>
              </div>
              {/* Details */}
              <div className="mt-3 text-sm md:text-base text-gray-700  ">
                <p className="mb-1">Score: {data.score ?? "N/A"}</p>
                <p className="mb-1">
                  Genres: {data.genres.map((genre) => genre.name).join(", ")}
                </p>
                <p>Authors: {data.authors[0].name ?? "No"}</p>
                <p className="mb-1">Chapters: {data.chapters ?? "—"}</p>
                <p className="mb-1">Volumes: {data.volumes ?? "—"}</p>
              </div>
              {/* Synopsis */}
              <div className="mt-4 w-full">
                <h2 className="text-xl md:text-2xl font-semibold">Synopsis</h2>
                <p className="mt-2 text-sm md:text-base leading-relaxed text-gray-800">
                  {data.synopsis}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </>
  );
};

export default MangaDetail;
