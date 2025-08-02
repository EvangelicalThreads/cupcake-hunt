import Image from 'next/image';

export default function SweetWin2Page() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-400 via-pink-400 to-pink-500 p-8 text-center font-sans">
      <h1 className="text-5xl font-extrabold mb-4 text-white drop-shadow-lg">
        🍬 Sweet Win! 🍬
      </h1>
      <p className="text-2xl mb-6 text-white font-semibold drop-shadow-md">
        You won a $10 Gift Card! 🌺
      </p>
      <p className="mb-8 text-pink-100 text-xl font-bold animate-pulse drop-shadow-md">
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
