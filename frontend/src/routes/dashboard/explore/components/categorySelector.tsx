import { Button, ButtonGroup, Tag, TagGroup, type Key } from "@heroui/react";
import type { Category } from "@/types/CatalogTypes";

interface Props {
  isMovie: boolean;
  setIsMovie: (a: boolean) => void;
  singleSelected: Iterable<Key>;
  setSingleSelected: (keys: Iterable<Key>) => void;
  tvCategories: Omit<Category, "items">[] | undefined;
  moviesCategories: Omit<Category, "items">[] | undefined;
}

export default function CategorySelector({
  isMovie,
  setIsMovie,
  singleSelected,
  setSingleSelected,
  tvCategories,
  moviesCategories,
}: Props) {
  const tagClassName =
    "bg-primary text-white shadow-sm transition-colors px-2.5 py-1 data-[selected=true]:bg-primary/70";

  return (
    <>
      <ButtonGroup
        size="md"
        className="[&_button]:bg-primary [&_button]:hover:bg-chart-1 [&_button]:text-white [&_button]:transition-colors"
      >
        <Button
          isDisabled={isMovie ? true : false}
          onClick={() => setIsMovie(!isMovie)}
        >
          Peliculas
        </Button>

        <Button
          isDisabled={isMovie ? false : true}
          onClick={() => setIsMovie(!isMovie)}
        >
          <ButtonGroup.Separator />
          Series
        </Button>
      </ButtonGroup>

      <TagGroup
        aria-label="categories"
        selectionMode="single"
        selectedKeys={singleSelected}
        onSelectionChange={(keys) => setSingleSelected(keys)}
        className="my-3"
      >
        <TagGroup.List>
          <Tag id="All" className={tagClassName}>
            All
          </Tag>
          {isMovie
            ? moviesCategories?.map((cat) => (
                <Tag
                  key={cat.id}
                  id={cat.name}
                  className={tagClassName}
                  size="md"
                >
                  {cat.name}
                </Tag>
              ))
            : tvCategories?.map((cat) => (
                <Tag
                  key={cat.id}
                  id={cat.name}
                  className={tagClassName}
                  size="md"
                >
                  {cat.name}
                </Tag>
              ))}
        </TagGroup.List>
      </TagGroup>
    </>
  );
}
