import { Mail, Phone } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="w-full h-48 bg-gray-100 rounded-xl mb-12 flex items-center justify-center text-gray-400 italic">Cover Photo</div>
      
      <div className="flex flex-col md:flex-row gap-12">
        <div className="flex-1 space-y-8">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4"><Mail /> About Me</h2>
            <p className="text-black-600">I am a passionate BSIT student, specializing in programming. I love creating clean, functional, and user-friendly web applications.</p>
          </div>
          
          <div>
            <h3 className="font-bold mb-4 underline">My Skills</h3>
            <div className="flex gap-4">
              {['HTML', 'Javascript', 'CSS'].map(skill => (
                <div key={skill} className="p-4 border border-gray-300 flex-1 text-center font-bold">{skill}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-8">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-bold">Socials</p>
              <p className="text-sm">Instagram</p><p className="text-sm">Facebook</p><p className="text-sm">Github</p>
            </div>
            <div>
              <p className="font-bold">Contact</p>
              <p className="text-sm">angelynmorales@gmail.com</p>
              <p className="text-sm">+639512326754</p>
            </div>
          </div>
          <div className="bg-white p-6 border border-gray-200">
            <h3 className="font-bold mb-2 italic">Education & Goals</h3>
            <p className="text-sm mb-4"><strong>Education:</strong> BSIT-Programming</p>
            <p className="font-bold text-sm">Goals:</p>
            <ul className="list-disc list-inside text-sm text-gray-600">
              <li>Improve my coding skills</li>
              <li>Build small projects</li>
              <li>Master modern frameworks</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}