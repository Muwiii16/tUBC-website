import Section from "../components/Section";
import PlaceholderBadge from "../components/PlaceholderBadge";
import { galleryImages } from "../data/gallery";

export default function Gallery() {
  return (
    <Section id="gallery">
      <div className="mb-6 flex items-center gap-3">
        <h2 className="font-display text-brand-primary text-3xl font-bold">Gallery</h2>
        <PlaceholderBadge />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {galleryImages.map((img, i) => (
          <figure key={i} className="overflow-hidden rounded border border-gray-200">
            <div className="flex aspect-square items-center justify-center bg-gray-200 text-xs text-gray-500">
              {img.src ? (
                <img src={img.src} alt={img.caption} className="h-full w-full object-cover" />
              ) : (
                "No image"
              )}
            </div>
            <figcaption className="p-2 text-center text-sm text-gray-600">{img.caption}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
