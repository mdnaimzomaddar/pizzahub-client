"use client";

import { useState } from "react";

export default function ImageGallery({ images = [], name }) {
  const [current, setCurrent] = useState(0);

  return (
    <div>
      <img
        src={images[current]}
        alt={name}
        className="h-80 w-full rounded-xl object-cover md:h-96"
      />
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((img, index) => (
            <img
              key={img}
              src={img}
              alt={`${name} ${index + 1}`}
              onClick={() => setCurrent(index)}
              className={`h-16 w-20 shrink-0 cursor-pointer rounded object-cover ${
                index === current ? "ring-2 ring-red-600" : "opacity-70"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}