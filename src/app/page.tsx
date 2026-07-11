import { BookingForm } from "@/components/BookingForm";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-amber-100 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🐾</span>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-tight">
                Nellies Katte Pasning
              </h1>
              <p className="text-xs text-amber-600 font-medium">
                Kærlig omsorg for din kat
              </p>
            </div>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#om" className="hover:text-amber-600 transition-colors">
              Om os
            </a>
            <a href="#booking" className="hover:text-amber-600 transition-colors">
              Book nu
            </a>
            <a href="#kontakt" className="hover:text-amber-600 transition-colors">
              Kontakt
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-stone-50 py-20 px-4 overflow-hidden">
        {/* Decorative background circles */}
        <div
          aria-hidden="true"
          className="absolute -top-20 -right-20 w-96 h-96 bg-amber-100 rounded-full opacity-40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-10 -left-10 w-64 h-64 bg-orange-100 rounded-full opacity-50 blur-2xl"
        />

        <div className="relative max-w-3xl mx-auto text-center">
          <span className="inline-block text-6xl mb-6">😺</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            Din kat er i gode hænder
          </h2>
          <p className="text-lg text-gray-600 max-w-xl mx-auto leading-relaxed">
            Professionel og kærlig kattepassning i trygge omgivelser. Vi passer
            på din kat, mens du nyder din ferie – helt stressfrit.
          </p>
          <a
            href="#booking"
            className="inline-block mt-8 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:from-amber-600 hover:to-orange-600 transition-all duration-200"
          >
            Book din pasning →
          </a>
        </div>
      </section>

      {/* Features */}
      <section
        id="om"
        className="py-16 px-4 bg-white border-b border-gray-100"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-10">
            Hvorfor vælge os?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                emoji: "❤️",
                title: "Kærlighed & omsorg",
                desc: "Din kat behandles som vores egen – med masser af opmærksomhed og kærlighed.",
              },
              {
                emoji: "🏡",
                title: "Hjemmevant miljø",
                desc: "Vi sørger for et roligt og trygt miljø, der minder katten om hjemmet.",
              },
              {
                emoji: "📲",
                title: "Opdateringer",
                desc: "Du modtager løbende opdateringer med billeder og nyheder fra din kat.",
              },
            ].map(({ emoji, title, desc }) => (
              <div
                key={title}
                className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-stone-50 hover:bg-amber-50 transition-colors duration-200"
              >
                <span className="text-4xl">{emoji}</span>
                <h3 className="font-semibold text-gray-800">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking section */}
      <section id="booking" className="py-16 px-4 bg-stone-50 flex-1">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Book kattepassning
            </h2>
            <p className="text-gray-500 text-sm">
              Udfyld formularen nedenfor – vi vender tilbage hurtigst muligt
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-amber-100 p-6 sm:p-8">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="kontakt"
        className="bg-gray-900 text-gray-400 py-12 px-4"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🐾</span>
              <span className="text-white font-bold">Nellies Katte Pasning</span>
            </div>
            <p className="text-sm leading-relaxed">
              Kærlig og professionel pasning af din kat.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Kontakt</h4>
            <ul className="text-sm space-y-1">
              <li>📧 nellie@kattepasning.dk</li>
              <li>📞 +45 12 34 56 78</li>
              <li>📍 København, Danmark</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Links</h4>
            <ul className="text-sm space-y-1">
              <li>
                <a href="#om" className="hover:text-amber-400 transition-colors">
                  Om os
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  className="hover:text-amber-400 transition-colors"
                >
                  Book nu
                </a>
              </li>
              <li>
                <a
                  href="#kontakt"
                  className="hover:text-amber-400 transition-colors"
                >
                  Kontakt
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-8 pt-6 border-t border-gray-800 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} Nellies Katte Pasning. Alle rettigheder
          forbeholdes.
        </div>
      </footer>
    </div>
  );
}
