export default function HeroBanner() {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl shadow-xl mb-8">
      <img
        src="/image-1.png"
        alt="Professional person smiling"
        className="w-full object-cover max-h-72"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/40 flex flex-col justify-center px-8">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg">My Todo App</h1>
        <p className="text-blue-100 mt-2 text-lg drop-shadow">Stay productive. Manage your tasks with ease.</p>
      </div>
    </div>
  );
}
