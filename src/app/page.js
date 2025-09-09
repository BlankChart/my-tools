import ThemeToggle from "@/components/ThemeToggle";
import Calculator from "@/components/Calculator";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 bg-white dark:bg-black">
      <h1 className="text-4xl font-bold mb-6 text-black dark:text-white">
        My Tools Website
      </h1>
      <p className="text-lg mb-6 text-gray-700 dark:text-gray-300">
        Simple online tools for everyday use
      </p>
      <ThemeToggle />
      <Calculator />
    </main>
  );
}
