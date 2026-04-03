export default function Contact() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 text-center">
      <h2 className="text-4xl font-bold mb-2">Let's Create Together!</h2>
      <p className="text-black-500 mb-12">Just contact me at the following</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-left">
        <div className="space-y-6">
          <div className="border border-black p-6 rounded-2xl">
            <p className="font-bold">Email</p>
            <p className="text-sm">angelynmorales@gmail.com</p>
          </div>
          <div className="border border-black p-6 rounded-2xl">
            <p className="font-bold">Fb</p>
            <p className="text-sm">AngelineMorales.fb.com</p>
          </div>
          <div className="border border-black p-6 rounded-2xl">
            <p className="font-bold">Phone</p>
            <p className="text-sm">09104411248</p>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-xl font-bold italic underline">Let's Create Together</p>
          <div className="space-y-2">
            <label className="block text-sm">Name:</label>
            <input type="text" className="w-full border border-black p-2" />
          </div>
          <div className="space-y-2">
            <label className="block text-sm">Email:</label>
            <input type="email" className="w-full border border-black p-2" />
          </div>
          <div className="space-y-2">
            <label className="block text-sm">How can I help you?</label>
            <textarea placeholder="Write a message here..." className="w-full border border-black p-2 h-32" />
          </div>
          <button className="bg-gray-200 border border-black px-8 py-2 font-bold hover:bg-black hover:text-white transition-colors">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}