export default function Education({ education }) {
  return (
    <section>
      <h2 className="font-bold text-xl border-b-2 pb-2 mb-4">
        EDUCATION
      </h2>
      {education.map((edu, i) => (
        <div key={i}>
          <h3 className="font-bold">{edu.degree}</h3>
          <p className="text-gray-700">{edu.university}</p>
          <p className="text-gray-500">{edu.period}</p>
        </div>
      ))}
    </section>
  );
}