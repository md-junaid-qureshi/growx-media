export function ScrollProgressBar() {
  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-transparent pointer-events-none"
    >
      <div className="scroll-progress-fill h-full bg-gradient-to-r from-brand-deepForest via-brand-green to-brand-lime origin-left" />
    </div>
  );
}
