import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 flex items-center justify-center px-6 py-12">
      <div className="max-w-5xl mx-auto text-center">
        {/* App screenshots */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          <Image
            src="/screenshot-1.png"
            alt="Fjærn app screenshot 1"
            width={250}
            height={540}
            className="rounded-[2rem] shadow-2xl"
          />
          <Image
            src="/screenshot-2.png"
            alt="Fjærn app screenshot 2"
            width={250}
            height={540}
            className="rounded-[2rem] shadow-2xl"
          />
          <Image
            src="/screenshot-3.png"
            alt="Fjærn app screenshot 3"
            width={250}
            height={540}
            className="rounded-[2rem] shadow-2xl"
          />
        </div>

        {/* Hero text */}
        <div className="max-w-2xl mx-auto mb-12">
          <h1 className="text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">
            fjærn
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-12">
            Revolusjonerende AI-drevet bildeopprydding som gir deg tilbake kontrollen over fotogalleriet ditt
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 p-6 rounded-2xl">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-50 mb-2">
              Smart Opprydding
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              AI finner duplikater, skjermbilder og uskarpe bilder automatisk
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 p-6 rounded-2xl">
            <div className="text-3xl mb-3">💎</div>
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-50 mb-2">
              Mer Plass
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Spar opptil 80% lagringsplass med intelligent komprimering
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950 dark:to-red-950 p-6 rounded-2xl">
            <div className="text-3xl mb-3">🚀</div>
            <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-50 mb-2">
              Lynrask
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Rydd opp i tusenvis av bilder på sekunder
            </p>
          </div>
        </div>

        {/* App Store link */}
        <a
          href="#"
          className="inline-block mb-8 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 px-8 py-3 rounded-lg font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
        >
          Last ned i App Store
        </a>

        {/* Footer links */}
        <div className="flex justify-center gap-6 text-sm text-zinc-600 dark:text-zinc-400">
          <a href="/terms" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
            Terms
          </a>
          <a href="/privacy" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
            Privacy
          </a>
        </div>
      </div>
    </div>
  );
}
