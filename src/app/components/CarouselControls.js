import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

export function CarouselControls({ onPrev, onNext, className = "" }) {
  return (
    <div className={`carousel-controls ${className}`}>
      <button type="button" onClick={onPrev} aria-label="Show previous programme">
        <ArrowLeftIcon className="h-5 w-5" />
        <span className="sr-only">Previous</span>
      </button>
      <button type="button" onClick={onNext} aria-label="Show next programme">
        <ArrowRightIcon className="h-5 w-5" />
        <span className="sr-only">Next</span>
      </button>
    </div>
  );
}
