import { Search, ArrowRight } from "lucide-react";

export default function Projects() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-3xl font-bold">My Projects</h2>
        <div className="relative">
          <input type="text" placeholder="Search Project" className="border border-black px-4 py-2 pr-10" />
          <Search className="absolute right-3 top-2.5" size={18} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="space-y-4">
            <div className="aspect-video bg-gray-100 border border-gray-300"></div>
            <button className="border border-black px-8 py-1">View</button>
          </div>
        ))}
      </div>
    </div>
  );
}