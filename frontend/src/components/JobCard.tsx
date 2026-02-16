import { FC } from "react";

export interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  minSalary?: number;
  maxSalary?: number;
  requiredSkills: string[];
  mlScore?: number;
}

interface Props {
  job: Job;
}

const JobCard: FC<Props> = ({ job }) => {
  const salary =
    job.minSalary && job.maxSalary
      ? `₹${job.minSalary.toLocaleString()} - ₹${job.maxSalary.toLocaleString()}`
      : "Not disclosed";

  const matchPercentage =
    job.mlScore !== undefined ? Math.round(job.mlScore * 100) : null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col gap-2">
      <div className="flex justify-between items-start gap-2">
        <div>
          <h3 className="font-semibold text-lg">{job.title}</h3>
          <p className="text-sm text-slate-400">{job.company}</p>
          <p className="text-sm text-slate-400 mt-1">{job.location}</p>
        </div>
        {matchPercentage !== null && (
          <span className="px-2 py-1 rounded-full text-xs bg-emerald-600/20 text-emerald-300 border border-emerald-500/40">
            Match: {matchPercentage}%
          </span>
        )}
      </div>
      <p className="text-sm text-slate-300">{salary}</p>
      <div className="flex flex-wrap gap-1 mt-1">
        {job.requiredSkills.slice(0, 5).map((skill) => (
          <span
            key={skill}
            className="px-2 py-0.5 rounded-full bg-slate-800 text-xs text-slate-200"
          >
            {skill}
          </span>
        ))}
        {job.requiredSkills.length > 5 && (
          <span className="text-xs text-slate-400">
            +{job.requiredSkills.length - 5} more
          </span>
        )}
      </div>
    </div>
  );
};

export default JobCard;

