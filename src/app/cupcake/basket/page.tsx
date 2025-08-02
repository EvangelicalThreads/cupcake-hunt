import Image from 'next/image';

export default function BasketPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-400 via-teal-300 to-blue-300 p-8 text-center font-sans">
      <h1 className="text-5xl font-extrabold mb-4 text-white drop-shadow-lg">
        🎁 Taste of Aloha! 🎁
      </h1>
      <p className="text-2xl mb-6 text-white font-semibold drop-shadow-md">
        You won the Tropical Gift Basket! 🌺🍍
      </p>
      <p className="mb-8 text-white text-xl font-bold animate-pulse drop-shadow-md">
        🎉 SHOUT “ALOHA VIBES!” 🎉
      </p>

      <div className="mt-12">
        <Image
          src="/lions-logo.png"
          alt="JSerra Lion Logo"
          width={100}
          height={100}
          className="mx-auto drop-shadow-lg"
        />
      </div>
    </main>
  );
}
