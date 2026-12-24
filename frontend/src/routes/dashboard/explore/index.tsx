import { useState } from "react";
import CategorySelector from "./components/categorySelector";
import { MovieCarousel } from "@/components/MovieCarousel";
import { useQuery } from "@tanstack/react-query";
import { getCatalog } from "@/services/catalog.service";

import type { Key } from "@heroui/react";

export default function ExploreIndex() {
  const { data } = useQuery({
    queryKey: ["catalog"],
    queryFn: getCatalog,
  });

  const [isMovie, setIsMovie] = useState<boolean>(true);
  const [singleSelected, setSingleSelected] = useState<Iterable<Key>>(
    new Set(["All"]),
  );
  const selectedGenre = [...singleSelected][0];
  const movies = data?.movies ?? [];
  const tv = data?.tv ?? [];

  const moviesCategories = movies.map(({ name, id }) => ({ name, id }));
  const tvCategories = tv.map(({ name, id }) => ({ name, id }));

  const currentData = isMovie ? movies : tv;

  const filterData =
    selectedGenre === "All"
      ? currentData
      : currentData.filter((item) => item.name === selectedGenre);

  const watchMedia = (idMovie: string) =>
    isMovie
      ? window.open(`https://vaplayer.ru/embed/movie/${idMovie}`, "_blank")
      : window.open(`https://vaplayer.ru/embed/tv/${idMovie}/1/1`, "_blank");

  return (
    <>
      <CategorySelector
        isMovie={isMovie}
        setIsMovie={setIsMovie}
        singleSelected={singleSelected}
        setSingleSelected={setSingleSelected}
        tvCategories={tvCategories}
        moviesCategories={moviesCategories}
      />

      {selectedGenre === "All" ? (
        filterData.map((item) => (
          <MovieCarousel
            title={item.name}
            key={item.id}
            movies={item.items}
            onAction={watchMedia}
          />
        ))
      ) : (
        <MovieCarousel movies={filterData[0]?.items ?? []} />
      )}
    </>
  );
}
