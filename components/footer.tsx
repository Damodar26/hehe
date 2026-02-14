export function Footer() {
  return (
    <footer className="relative py-12 px-4 text-center">
      <div className="mb-4">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="mx-auto opacity-50">
          <path
            d="M20 36l-2-1.8C8 25 3 20.2 3 14.2 3 9.4 7 6 11.5 6c2.5 0 5 1.2 7.5 3.5C21.5 7.2 24 6 26.5 6 31 6 35 9.4 35 14.2c0 6-5 10.8-15 20L20 36z"
            fill="#c2185b"
            opacity="0.6"
          />
        </svg>
      </div>
      <p className="font-script text-gold-light/50 text-lg">
        {"Made with love, for you"}
      </p>
      <p className="font-serif text-gold/20 text-xs mt-2 tracking-widest uppercase">
        {"Forever & Always"}
      </p>
    </footer>
  )
}
