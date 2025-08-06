import Image from 'next/image';

export default function SweetWin2Page() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-300 via-purple-200 to-yellow-200 p-8 text-center font-sans">
      <h1 className="text-5xl font-extrabold mb-4 text-white drop-shadow-lg">
        🍹 Island Refresher Win! 🍹
      </h1>
      <p className="text-2xl mb-6 text-white font-semibold drop-shadow-md">
        You won a <strong>$10 Starbucks card</strong> — treat yourself to a refresher! 🍓🍍
      </p>
      <p className="mb-8 text-white text-xl font-bold animate-pulse drop-shadow-md">
        🎉 SHOUT “HAWAII!” 🎉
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
