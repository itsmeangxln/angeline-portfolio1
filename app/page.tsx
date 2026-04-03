import Image from "next/image"; 
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-12 mb-20">
        <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center">
          <Image src="/images/angeline.jpeg" alt="Profile Picture" width={150} height={150} className="rounded-lg w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-4xl font-bold mb-4">Hi! I'm Angeline</h2>
          <p className="text-black-600 mb-6 max-w-md">
            I am a passionate BSIT student specializing in programming and creating clean, functional web applications.
          </p>
          <div className="flex gap-4 mb-6 font-bold text-sm">
            {/* We will use text links for now to avoid the error */}
            <span className="cursor-pointer hover:underline">FACEBOOK</span>
            <span className="cursor-pointer hover:underline">INSTAGRAM</span>
            <span className="cursor-pointer hover:underline">GITHUB</span>
          </div>
          <div className="flex gap-4">
            <button className="border-2 border-black px-6 py-2 font-medium">View my work</button>
            <button className="border-2 border-black px-6 py-2 font-medium">Contact me</button>
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="mb-20">
        <h3 className="text-2xl font-bold mb-8 underline decoration-2 underline-offset-8">Recent Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-4">
              <div className="aspect-video bg-gray-100 border border-gray-300 rounded-md"></div>
              <button className="border border-black px-4 py-1 text-sm">View</button>
            </div>
          ))}
        </div>
        <Link href="/projects" className="mt-8 flex items-center gap-2 font-medium border border-black w-fit px-6 py-2 mt-10">
          Explore more <ArrowRight size={18} />
        </Link>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 p-12 rounded-xl flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold mb-6">Need help with a project?</h2>
        <Link href="/contact" className="flex items-center gap-2 border-b-2 border-black pb-1 text-xl font-bold">
          Reach Out <ArrowRight />
        </Link>
      </section>
    </div>
  );
}