export default function BackgroundGrid() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 pointer-events-none opacity-[0.18]"
      style={{
        backgroundImage:
          'linear-gradient(to right, #1f1f1f 1px, transparent 1px), linear-gradient(to bottom, #1f1f1f 1px, transparent 1px)',
        backgroundSize: '64px 64px',
        maskImage:
          'radial-gradient(ellipse 80% 70% at 50% 40%, #000 30%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 80% 70% at 50% 40%, #000 30%, transparent 100%)',
      }}
    />
  );
}
