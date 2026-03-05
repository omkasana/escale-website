export default function BottomPartDropdown() {
  return (
    <div className="border-t border-primary-100 bg-primary-50 py-8">
      <div className="max-w-[1336px] mx-auto flex justify-between items-center px-10">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-2 w-[40%]">
          <span className="text-primary-700 text-base font-medium tracking-wide">
            Ready to get started?
          </span>

          <a
            href="/contact"
            className="text-primary-600 font-semibold transition-all duration-300 hover:text-accent hover:underline"
          >
            Let&apos;s Talk
          </a>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-end gap-8 w-[40%]">

          <a
            href="mailto:contact@escalesolutions.com"
            className="flex items-center gap-2 text-primary-600 font-medium transition-all duration-300 hover:text-accent"
          >
            <span className="text-sm">✉</span>
            contact@escalesolutions.com
          </a>

          <a
            href="tel:+918178045778"
            className="flex items-center gap-2 text-primary-600 font-medium transition-all duration-300 hover:text-accent"
          >
            <span className="text-sm">📞</span>
            +91-8178045778
          </a>

        </div>
      </div>
    </div>
  );
}