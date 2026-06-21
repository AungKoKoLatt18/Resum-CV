export default function Sidebar({ data }) {
  return (
    <div className="bg-slate-800 text-white p-8 min-h-full">

      {/* PROFILE IMAGE */}
      <div className="flex justify-center mb-8">
        <img
          src="../../src/assets/Spide2.jpg"
          alt="Profile"
          crossOrigin="anonymous"
          className="w-36 h-36 rounded-full object-cover border-4 border-white"
        />
      </div>

      {/* CONTACT */}
      <h2 className="font-bold border-b pb-2 mb-3">CONTACT</h2>
      <div className="text-sm mb-6 space-y-1">
        <p>{data.contact.phone}</p>
        <p>{data.contact.email}</p>
        <p>{data.contact.address}</p>
      </div>

      {/* SKILLS */}
      <h2 className="font-bold border-b pb-2 mb-3">SKILLS</h2>
      <ul className="mb-6 list-disc pl-4">
        {data.skills.map((skill, i) => (
          <li key={i}>{skill}</li>
        ))}
      </ul>

      {/* LANGUAGES */}
      <h2 className="font-bold border-b pb-2 mb-3">LANGUAGES</h2>
      <ul className="mb-6 list-disc pl-4">
        {data.languages.map((lang, i) => (
          <li key={i}>{lang}</li>
        ))}
      </ul>

      {/* HOBBIES */}
      <h2 className="font-bold border-b pb-2 mb-3">HOBBIES</h2>
      <ul className="list-disc pl-4">
        {data.hobbies.map((hobby, i) => (
          <li key={i}>{hobby}</li>
        ))}
      </ul>

    </div>
  );
}
