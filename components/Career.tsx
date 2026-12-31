import { careerData } from "./career/careerData";

export function Career() {
  return (
    <section aria-labelledby="career-heading">
      <h2 id="career-heading" className="section-heading">
        Career
      </h2>
      <ol className="space-y-3">
        {careerData.map((exp) => (
          <li key={exp.company} className="glass-box rounded-r-xl border-l-4 px-6 py-4">
            <p className="mb-0.5 text-xl/tight font-bold">{exp.role}</p>
            <p className="text-base/tight font-semibold">{exp.company}</p>
            <time className="text-sm font-medium">{exp.years}</time>
          </li>
        ))}
      </ol>
    </section>
  );
}
