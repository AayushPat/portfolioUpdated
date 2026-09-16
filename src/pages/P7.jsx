import NavBar from "../components/NavBar";

export default function P7() {
  return (
    <main id="main-content" className="bg-black w-full min-h-screen flex flex-col">
      <NavBar textColor="text-purple-200" />

      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <p className="text-white/40 font-['Poppins'] text-sm uppercase tracking-widest mb-3">
          Home Lab
        </p>
        <h1 className="text-white text-4xl lg:text-8xl font-['Poppins'] mb-8">
          Coming Soon
        </h1>
        <p className="text-white/70 font-['Poppins'] text-base lg:text-lg leading-relaxed max-w-2xl">
          This project is still in progress — check back soon for details.
        </p>
      </div>
    </main>
  );
}
