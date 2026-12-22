
import { useState } from "react";
import Login from "./Login";
import API from "./api";
import "./App.css";

function App() {
  // Authentication
  const [accessToken, setAccessToken] = useState(
    localStorage.getItem("access")
  );

  // Navigation
  const [activePage, setActivePage] = useState("dashboard");

  // Resume states
  const [resume, setResume] = useState(null);
  const [resumeId, setResumeId] = useState(null);

  // Job states
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobId, setJobId] = useState(null);

  // Result states
  const [matchResult, setMatchResult] = useState(null);
  const [matchHistory, setMatchHistory] = useState([]);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Login
  const handleLogin = (access, refresh) => {
    localStorage.setItem("access", access);
    localStorage.setItem("refresh", refresh);
    setAccessToken(access);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    setAccessToken(null);
    setResumeId(null);
    setJobId(null);
    setMatchResult(null);
    setMatchHistory([]);
  };

  // Resume Upload
  const handleResumeUpload = async () => {
    if (!resume) {
      setMessage("Please select a PDF resume.");
      return;
    }

    const formData = new FormData();
    formData.append("file", resume);

    try {
      setLoading(true);
      setMessage("Uploading resume...");

      const response = await API.post(
        "/resumes/api/",
        formData
      );

      setResumeId(response.data.id);
      setMatchResult(null);
      setMessage("Resume uploaded successfully!");

    } catch (error) {
      console.log(error.response?.data);
      setMessage(
        JSON.stringify(error.response?.data || error.message)
      );

    } finally {
      setLoading(false);
    }
  };

  // Save Job Description
  const handleJobSubmit = async () => {
    if (!jobTitle.trim() || !jobDescription.trim()) {
      setMessage("Please enter job title and description.");
      return;
    }

    try {
      setLoading(true);
      setMessage("Saving job description...");

      const response = await API.post("/jobs/api/", {
        title: jobTitle,
        company: company,
        description: jobDescription,
      });

      setJobId(response.data.id);
      setMatchResult(null);
      setMessage("Job description saved successfully!");

    } catch (error) {
      console.log(error.response?.data);
      setMessage(
        JSON.stringify(error.response?.data || error.message)
      );

    } finally {
      setLoading(false);
    }
  };

  // AI Resume Matching
  const handleMatch = async () => {
    if (!resumeId || !jobId) {
      setMessage(
        "Please upload a resume and save a job description first."
      );
      return;
    }

    try {
      setLoading(true);
      setMessage("Analyzing your resume...");
      setMatchResult(null);

      const response = await API.post(
        "/matcher/api/match/",
        {
          resume_id: resumeId,
          job_id: jobId,
        }
      );

      setMatchResult(response.data);
      setMessage("AI matching completed successfully!");

    } catch (error) {
      console.log(error.response?.data);
      setMessage(
        JSON.stringify(error.response?.data || error.message)
      );

    } finally {
      setLoading(false);
    }
  };

  // Fetch Previous Match Results
  const handleGetMatches = async () => {
    try {
      setLoading(true);
      setMessage("Loading your previous matches...");

      const response = await API.get("/matcher/api/results/");

      // Supports both normal arrays and paginated DRF responses
      const results = Array.isArray(response.data)
        ? response.data
        : response.data.results || [];

      setMatchHistory(results);
      setMessage("");

    } catch (error) {
      console.log(error.response?.data);
      setMessage(
        JSON.stringify(error.response?.data || error.message)
      );

    } finally {
      setLoading(false);
    }
  };

  // Navigation
  const openMatches = () => {
    setActivePage("matches");
    handleGetMatches();
  };

  // Login Page
  if (!accessToken) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2>✦ Career Compass</h2>

        <div className="nav-links">
          <button onClick={() => setActivePage("dashboard")}>
            Dashboard
          </button>

          <button onClick={openMatches}>
            My Matches
          </button>

          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <main className="container">

        {/* Dashboard */}
        {activePage === "dashboard" && (
          <>

            <div className="hero">
              <span className="eyebrow">
                YOUR CAREER JOURNEY STARTS HERE
              </span>

              <h1>
                Discover the job
                <br />
                <span>you were meant for.</span>
              </h1>

              <p>
                Every great career begins with the right opportunity.
                Let AI help you find your next destination.
              </p>
            </div>

            <div className="card">

              {/* Resume Upload */}
              <h3>01. Bring your experience</h3>

              <p>Upload your latest PDF resume.</p>

              <input
                type="file"
                accept=".pdf"
                onChange={(e) => {
                  setResume(e.target.files[0]);
                  setResumeId(null);
                  setMatchResult(null);
                }}
              />

              <button
                onClick={handleResumeUpload}
                disabled={loading}
              >
                Upload Resume →
              </button>

              {resumeId && (
                <p>Resume ID: {resumeId}</p>
              )}

              <hr />

              {/* Job Description */}
              <h3>02. Choose your destination</h3>

              <input
                type="text"
                placeholder="Job Title"
                value={jobTitle}
                onChange={(e) => {
                  setJobTitle(e.target.value);
                  setJobId(null);
                  setMatchResult(null);
                }}
              />

              <input
                type="text"
                placeholder="Company Name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />

              <textarea
                placeholder="Paste the job description here..."
                value={jobDescription}
                onChange={(e) => {
                  setJobDescription(e.target.value);
                  setJobId(null);
                  setMatchResult(null);
                }}
              />

              <button
                onClick={handleJobSubmit}
                disabled={loading}
              >
                Save Job Description →
              </button>

              {jobId && (
                <p>Job ID: {jobId}</p>
              )}

              <hr />

              {/* AI Matching */}
              <h3>03. Discover your match</h3>

              <p>
                Let AI analyze your resume against the job requirements.
              </p>

              <button
                onClick={handleMatch}
                disabled={loading || !resumeId || !jobId}
              >
                {loading ? "Please wait..." : "Find My Match →"}
              </button>

              {message && <p>{message}</p>}

            </div>

            {/* Latest Match Result */}
            {matchResult && (
              <div className="card">

                <h2>Your Match Results</h2>

                <h1>{matchResult.match_score}%</h1>

                <p>Resume Match Score</p>

                <hr />

                <h3>Matched Skills</h3>
                <p>
                  {matchResult.matched_skills?.join(", ") ||
                    "No matched skills found."}
                </p>

                <h3>Missing Skills</h3>
                <p>
                  {matchResult.missing_skills?.join(", ") ||
                    "No missing skills found."}
                </p>

                <hr />

                <h3>AI Strengths</h3>
                <p>
                  {matchResult.ai_strengths?.join(", ") ||
                    "No AI strengths available."}
                </p>

                <h3>AI Missing Skills</h3>
                <p>
                  {matchResult.ai_missing_skills?.join(", ") ||
                    "No AI missing skills available."}
                </p>

                <h3>AI Suggestions</h3>

                {Array.isArray(matchResult.ai_suggestions) ? (
                  <ul>
                    {matchResult.ai_suggestions.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>
                    {matchResult.ai_suggestions ||
                      "No suggestions available."}
                  </p>
                )}

                <h3>ATS Keywords</h3>
                <p>
                  {matchResult.ats_keywords?.join(", ") ||
                    "No ATS keywords available."}
                </p>

                <h3>Candidate Summary</h3>
                <p>
                  {matchResult.candidate_summary ||
                    "No candidate summary available."}
                </p>

              </div>
            )}

            <footer>
              Made for your next big opportunity.
            </footer>

          </>
        )}

        {/* My Matches */}
        {activePage === "matches" && (
          <>

            <div className="hero">
              <span className="eyebrow">YOUR CAREER PROGRESS</span>
              <h1>
                My <span>Matches.</span>
              </h1>
              <p>
                Review your previous resume and job description matches.
              </p>
            </div>

            {message && <p>{message}</p>}

            {matchHistory.length === 0 && !loading && (
              <div className="card">
                <h3>No matches found</h3>
                <p>
                  Your completed resume matches will appear here.
                </p>
              </div>
            )}

            {matchHistory.map((match) => (
              <div className="card" key={match.id}>

                <h3>{match.job_title || "Job Match"}</h3>

                <p>
                  Company: {match.company || "Not specified"}
                </p>

                <h2>{match.match_score}%</h2>

                <p>Resume Match Score</p>

                <hr />

                <h3>Matched Skills</h3>
                <p>
                  {match.matched_skills?.join(", ") ||
                    "No matched skills found."}
                </p>

                <h3>Missing Skills</h3>
                <p>
                  {match.missing_skills?.join(", ") ||
                    "No missing skills found."}
                </p>

                <h3>AI Suggestions</h3>

                {Array.isArray(match.ai_suggestions) ? (
                  <ul>
                    {match.ai_suggestions.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p>
                    {match.ai_suggestions || "No suggestions available."}
                  </p>
                )}

                <p>
                  Created:{" "}
                  {match.created_at
                    ? new Date(match.created_at).toLocaleString()
                    : "Not available"}
                </p>

              </div>
            ))}

            <footer>
              Made for your next big opportunity.
            </footer>

          </>
        )}

      </main>
    </div>
  );
}

export default App;
