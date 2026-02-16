import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import JobCard, { Job } from "../components/JobCard";

interface Filters {
  location: string;
  minSalary: string;
  maxSalary: string;
  skills: string;
}

const POPULAR_INDIAN_CITIES = [
  "Delhi",
  "Mumbai",
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Kolkata",
  "Ahmedabad",
  "Jaipur",
  "Chandigarh",
  "Lucknow",
  "Indore",
  "Bhopal",
  "Patna",
  "Kochi",
  "Surat",
  "Noida",
  "Gurugram",
];

const COMMON_TECH_SKILLS = [
  "JavaScript",
  "Python",
  "Java",
  "C++",
  "React",
  "Node.js",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "Express",
  "Django",
  "Flask",
  "HTML",
  "CSS",
  "Tailwind",
  "AWS",
  "Docker",
  "Git",
  "Machine Learning",
  "Data Science",
  "TensorFlow",
  "Kubernetes",
  "TypeScript",
];

function DashboardPage() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filters, setFilters] = useState<Filters>({
    location: "",
    minSalary: "",
    maxSalary: "",
    skills: "",
  });
  const [citySearch, setCitySearch] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [loadingJobs, setLoadingJobs] = useState(false);
  const [loadingRecommend, setLoadingRecommend] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const fetchJobs = async (override?: Partial<Filters>) => {
    setLoadingJobs(true);
    try {
      const active = {
        ...filters,
        ...(override || {}),
      };
      const params: any = { limit: 100 };
      if (active.location) params.location = active.location;
      if (active.minSalary) params.minSalary = active.minSalary;
      if (active.maxSalary) params.maxSalary = active.maxSalary;
      if (active.skills) params.skills = active.skills;

      const res = await api.get("/jobs", { params });
      setJobs(res.data.items);
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Failed to load jobs");
    } finally {
      setLoadingJobs(false);
    }
  };

  useEffect(() => {
    fetchJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleFilterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const skillsValue = selectedSkills.join(",");

    // Update local filters state for controlled inputs
    setFilters((f) => ({ ...f, skills: skillsValue }));

    // Call API with explicit current values so we don't depend on async state
    fetchJobs({
      location: filters.location,
      minSalary: filters.minSalary,
      maxSalary: filters.maxSalary,
      skills: skillsValue,
    });
  };

  const handleSelectCity = (city: string) => {
    setFilters((f) => ({ ...f, location: city }));
    setCitySearch(city);
  };

  const handleToggleSkill = (skill: string) => {
    setSelectedSkills((prev) => {
      if (prev.includes(skill)) {
        const next = prev.filter((s) => s !== skill);
        setFilters((f) => ({
          ...f,
          skills: next.join(","),
        }));
        return next;
      }
      const next = [...prev, skill];
      setFilters((f) => ({
        ...f,
        skills: next.join(","),
      }));
      return next;
    });
  };

  const handleRemoveSkillTag = (skill: string) => {
    handleToggleSkill(skill);
  };

  const filteredCities = POPULAR_INDIAN_CITIES.filter((city) =>
    city.toLowerCase().includes(citySearch.toLowerCase())
  );

  const handleUploadResume = async (e: FormEvent) => {
    e.preventDefault();
    if (!resumeFile) {
      setMessage("Please choose a PDF resume first.");
      return;
    }
    setLoadingRecommend(true);
    setMessage(null);
    try {
      const formData = new FormData();
      formData.append("resume", resumeFile);
      const uploadRes = await api.post("/upload/resume", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const resumeText: string = uploadRes.data.extractedText;
      const recRes = await api.post("/recommendations/resume", {
        resumeText,
      });
      setJobs(recRes.data);
      setMessage("Recommendations updated based on your resume.");
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Failed to process resume");
    } finally {
      setLoadingRecommend(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <aside className="w-72 bg-slate-950/80 border-r border-slate-800 p-4 flex flex-col gap-6">
        <div>
          <h1 className="text-xl font-semibold">Job Recommender</h1>
          <p className="text-xs text-slate-400 mt-1">
            Upload your resume and filter jobs to find the best matches.
          </p>
        </div>
        <form onSubmit={handleFilterSubmit} className="space-y-3">
          <div className="space-y-1.5">
            <label className="block text-xs mb-1">Location (Indian city)</label>
            <div className="relative">
              <input
                className="w-full px-2 py-1.5 bg-slate-900 rounded border border-slate-700 text-sm"
                value={citySearch}
                onChange={(e) => setCitySearch(e.target.value)}
                placeholder="Search city..."
              />
              {citySearch && (
                <button
                  type="button"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-200"
                  onClick={() => {
                    setCitySearch("");
                    setFilters((f) => ({ ...f, location: "" }));
                  }}
                >
                  ✕
                </button>
              )}
            </div>
            <div className="max-h-40 overflow-auto rounded border border-slate-800 bg-slate-950/80 text-xs">
              {filteredCities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => handleSelectCity(city)}
                  className={`w-full text-left px-2 py-1 hover:bg-slate-800 ${
                    filters.location === city ? "bg-slate-800 text-indigo-300" : ""
                  }`}
                >
                  {city}
                </button>
              ))}
              {filteredCities.length === 0 && (
                <div className="px-2 py-1 text-slate-500">No cities found</div>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-xs mb-1">Min salary (₹)</label>
              <input
                type="number"
                className="w-full px-2 py-1.5 bg-slate-900 rounded border border-slate-700 text-sm"
                value={filters.minSalary}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, minSalary: e.target.value }))
                }
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs mb-1">Max salary (₹)</label>
              <input
                type="number"
                className="w-full px-2 py-1.5 bg-slate-900 rounded border border-slate-700 text-sm"
                value={filters.maxSalary}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, maxSalary: e.target.value }))
                }
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs mb-1">Skills</label>
            <div className="flex flex-wrap gap-1 min-h-[2.25rem] items-center rounded border border-slate-700 bg-slate-900 px-2 py-1">
              {selectedSkills.length === 0 && (
                <span className="text-xs text-slate-500">
                  Select one or more skills
                </span>
              )}
              {selectedSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-800 text-xs text-slate-100"
                >
                  {skill}
                  <button
                    type="button"
                    className="text-slate-400 hover:text-red-300"
                    onClick={() => handleRemoveSkillTag(skill)}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="max-h-40 overflow-auto rounded border border-slate-800 bg-slate-950/80 text-xs">
              {COMMON_TECH_SKILLS.map((skill) => {
                const selected = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleToggleSkill(skill)}
                    className={`w-full text-left px-2 py-1 hover:bg-slate-800 ${
                      selected ? "bg-slate-800 text-emerald-300" : ""
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-500 rounded text-sm font-medium"
          >
            {loadingJobs ? "Loading..." : "Apply Filters"}
          </button>
        </form>

        <form onSubmit={handleUploadResume} className="space-y-3">
          <div>
            <label className="block text-xs mb-1">Upload resume (PDF)</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
              className="w-full text-xs text-slate-300"
            />
          </div>
          <button
            type="submit"
            disabled={loadingRecommend}
            className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-500 rounded text-sm font-medium disabled:opacity-60"
          >
            {loadingRecommend ? "Analyzing..." : "Recommend from Resume"}
          </button>
        </form>

        <button
          onClick={handleLogout}
          className="mt-auto text-xs text-slate-400 hover:text-red-300"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recommended Jobs</h2>
          {message && (
            <span className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-200 border border-slate-700">
              {message}
            </span>
          )}
        </div>
        {loadingJobs && jobs.length === 0 ? (
          <p className="text-slate-400 text-sm">Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p className="text-slate-400 text-sm">
            No jobs yet. Add some job listings via the backend API.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default DashboardPage;

