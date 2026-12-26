import { useRef, useState } from "react";

import gallery from "../data/gallery.json";

const filters = ["All", "Bar", "Food", "Drinks", "Interiors", "Outdoors"];

export default function Gallery() {
  const [category, setCategory] = useState("All");
  const photos = category === "All" ? gallery : gallery.filter(photo => photo.category === category);
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);
  const [current, setCurrent] = useState<number | null>(null);
  function move(step: number) {
    setCurrent(i => ((i ?? 0) + step + photos.length) % photos.length);
  }
  return <>
    <div className="gallery-filters" role="group" aria-label="Filter gallery">
      {filters.map(name => <button key={name} type="button" aria-pressed={category === name}
        aria-controls="photos" onClick={() => { setCurrent(null); setCategory(name); }}>
        {name}
      </button>)}
    </div>
    <div id="photos">
      {photos.map((photo, i) => <button key={photo.src} aria-label={"Enlarge " + photo.alt}
        onClick={() => { setCurrent(i); dialog.current?.showModal(); }}>
        <img src={photo.src} alt={photo.alt} loading="lazy" width="960" height={photo.src.includes("04011") ? 640 : 1440} />
      </button>)}
    </div>
    <dialog ref={dialog} aria-label="Gallery" onClick={e => {
      if (e.target === e.currentTarget) dialog.current?.close();
    }} onKeyDown={e => {
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    }}>
      <button aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
      {current !== null && <img src={photos[current].src} alt={photos[current].alt}
        onTouchStart={e => { startX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          const dx = e.changedTouches[0].clientX - startX.current;
          if (Math.abs(dx) > 50) move(-Math.sign(dx));
        }} />}
      <button className="prev" aria-label="Previous photo" onClick={() => move(-1)}>‹</button>
      <button className="next" aria-label="Next photo" onClick={() => move(1)}>›</button>
    </dialog>
  </>;
}
