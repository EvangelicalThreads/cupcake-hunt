import Image from 'next/image';

export default function JackpotPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-yellow-400 via-orange-300 to-pink-400 p-8 text-center font-sans">
      <h1 className="text-6xl font-extrabold mb-4 text-white drop-shadow-lg">
        🚗💨 DoorDash Jackpot! 💨🚗
      </h1>
      <p className="text-3xl mb-6 text-white font-semibold drop-shadow-md">
        You won a <strong>$50 DoorDash gift card!</strong> 🌺🍍
      </p>
      <p className="mb-8 text-yellow-50 text-2xl font-bold animate-pulse drop-shadow-md">
        🎉 SHOUT “ALOHA!” 🎉
      </p>

      <div className="mt-8">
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
