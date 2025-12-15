import BlurText from "./components/BlurText";
import MagnetLines from "./components/MagnetLines";
import GeminiBox from "./components/GeminiBox";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center gap-16 p-10">

      {/* Blur Text Section */}
      <section className="text-center space-y-4">
        <BlurText
          text="Blur Text – React Bits"
          href="https://reactbits.dev/blur-text"
          className="text-4xl font-bold"
        />

        <BlurText
          text="This text is always sharp"
          isSharp={true}
          className="text-xl text-gray-600"
        />
      </section>

      {/* Magnet Lines Section */}
      <section className="flex flex-col items-center gap-4">
        <h2 className="text-2xl font-semibold">
          Magnet Lines Effect
        </h2>
        <MagnetLines lines={7} strength={30} />
      </section>

      {/* Gemini Section */}
      <section>
        <GeminiBox />
      </section>

    </main>
  );
}
