import Image from 'next/image';

export default function PiggiePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-300 via-orange-300 to-yellow-300 p-8 text-center font-sans">
      <h1 className="text-6xl font-extrabold mb-4 text-white drop-shadow-lg">
        🐔 Chick-fil-A Win! 🐔
      </h1>
      <p className="text-3xl mb-6 text-white font-semibold drop-shadow-md">
        You won a <strong>$20 Chick-fil-A gift card!</strong> 🌺
      </p>
      <p className="mb-8 text-yellow-50 text-2xl font-bold animate-pulse drop-shadow-md">
        🎉 SHOUT “ALOHA CHICK-FIL-A!” 🎉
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
