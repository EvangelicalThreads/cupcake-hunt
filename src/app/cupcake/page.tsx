import Image from 'next/image';

export default function NoPrizePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 p-6 text-center">
      <h1 className="text-4xl font-bold mb-4 text-gray-800">🍍🧁 Nice Try! 🍍🧁</h1>
      <p className="text-lg mb-6 text-gray-700">
        This cupcake didn’t come with a prize, but your support means a lot!
      </p>

      <p className="mb-6 text-gray-700">
        Feel free to keep playing and scanning cupcakes. Best of luck to you all! Don&apos;t forget to donate here!
      </p>

<a
  href="https://www.blastathletics.com/teams/130756/sponsors/new?referred_by_member_id=1357357"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-4 px-4 py-2 bg-yellow-500 text-white rounded-xl shadow-md hover:bg-yellow-600 transition"
>
  Click here to donate to JSerra Football 🏈
</a>

      <div className="mt-8">
        <Image
          src="/lions-logo.png"
          alt="JSerra Lion Logo"
          width={80}
          height={80}
          className="mx-auto"
        />
      </div>
    </main>
  );
}
