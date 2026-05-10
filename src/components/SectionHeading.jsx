export default function SectionHeading({ children }) {
  return (
    <div className="mb-10">
      <h2 className="font-serif text-3xl md:text-4xl text-text tracking-wide">
        {children}
      </h2>
      <div className="mt-3 w-10 h-px bg-accent/60" />
    </div>
  );
}
