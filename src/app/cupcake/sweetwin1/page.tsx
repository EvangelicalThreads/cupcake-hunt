import Image from 'next/image';

export default function SweetWin1Page() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-red-200 to-yellow-100 p-8 text-center font-sans">
      <h1 className="text-5xl font-extrabold mb-4 text-white drop-shadow-lg">
        🍹 Island Refresher Win! 🍹
      </h1>
      <p className="text-2xl mb-6 text-white font-semibold drop-shadow-md">
        You won a <strong>$10 Starbucks card</strong> — treat yourself to a refresher! 🍓🍍
      </p>
      <p className="mb-8 text-white text-xl font-bold animate-pulse drop-shadow-md">
        🎉 SHOUT “ALOHA MAHALO!” 🎉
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
