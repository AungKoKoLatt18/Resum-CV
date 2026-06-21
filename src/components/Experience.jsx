export default function Experience({ experience }) {
  return (
    <section className="mb-8">
      <h2 className="font-bold text-xl border-b-2 pb-2 mb-4">
        WORK EXPERIENCE
      </h2>
      {experience.map((job, i) => (
        <div key={i} className="mb-6">
          <div className="flex justify-between">
            <h3 className="font-bold">{job.position}</h3>
            <span className="text-sm text-gray-600">{job.period}</span>
          </div>
          <p className="text-gray-600">{job.company}</p>
          <ul className="list-disc pl-5 mt-2 text-gray-700">
            {job.points.map((point, j) => (
              <li key={j}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}