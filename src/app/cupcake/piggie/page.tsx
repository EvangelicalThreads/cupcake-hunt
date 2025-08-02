import Image from 'next/image';

export default function PiggiePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-500 via-red-400 to-yellow-400 p-8 text-center font-sans">
      <h1 className="text-5xl font-extrabold mb-4 text-white drop-shadow-lg">
        🐷 SOOO FETCH! 🐷
      </h1>
      <p className="text-3xl mb-6 text-white font-semibold drop-shadow-md">
        You won the Legendary Pig Plushie! 🌺
      </p>
      <p className="mb-8 text-yellow-100 text-2xl font-bold animate-pulse drop-shadow-md">
        🎉 SHOUT “ALOHA PIGGY!” 🎉
      </p>

      <div className="mt-12">
        <Image
          src="/lions-logo.png"
          alt="JSerra Lion Logo"
          width={110}
          height={110}
          className="mx-auto drop-shadow-lg"
        />
      </div>
    </main>
  );
}
