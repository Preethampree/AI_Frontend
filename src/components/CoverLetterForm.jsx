import React, { useState } from "react";
import { motion } from "framer-motion";
import { generateCoverLetter } from "../api/resumeApi";

const CoverLetterForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    jobTitle: "",
    summary: "",
    skills: "",
    experiences: "",
    projects: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const processFormData = (data) => {
    return {
      ...data,
      skills: data.skills
        .split(/[,\n]/)
        .map((skill) => skill.trim())
        .filter((skill) => skill),
      experiences: data.experiences
        .split(/\n\n/)
        .map((exp) => exp.trim())
        .filter((exp) => exp),
      projects: data.projects
        .split(/\n\n/)
        .map((proj) => proj.trim())
        .filter((proj) => proj),
    };
  };

  const downloadPDF = (blob, filename) => {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const processedData = processFormData(formData);
      const response = await generateCoverLetter(processedData);

      // Create blob from response
      const blob = new Blob([response.data], { type: "application/pdf" });
      downloadPDF(blob, "cover-letter.pdf");
    } catch (err) {
      setError("Failed to generate cover letter. Please try again.");
      console.error("Cover letter generation error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto p-6"
    >
      <h2 className="text-3xl font-bold text-center text-gray-100 mb-8">
        Generate Cover Letter
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-600 bg-gray-800 text-gray-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-600 bg-gray-800 text-gray-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              Phone *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-600 bg-gray-800 text-gray-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all"
              placeholder="+1 (555) 123-4567"
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              Job Title *
            </label>
            <input
              type="text"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-600 bg-gray-800 text-gray-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all"
              placeholder="Software Engineer"
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Professional Summary *
          </label>
          <textarea
            name="summary"
            value={formData.summary}
            onChange={handleInputChange}
            required
            rows={4}
            className="w-full border border-gray-600 bg-gray-800 text-gray-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all resize-none"
            placeholder="Experienced software engineer with 5+ years in full-stack development..."
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Skills (comma-separated or line-separated)
          </label>
          <textarea
            name="skills"
            value={formData.skills}
            onChange={handleInputChange}
            rows={3}
            className="w-full border border-gray-600 bg-gray-800 text-gray-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all resize-none"
            placeholder="React, Node.js, Python, AWS, Docker"
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Work Experience (separate entries with double line breaks)
          </label>
          <textarea
            name="experiences"
            value={formData.experiences}
            onChange={handleInputChange}
            rows={6}
            className="w-full border border-gray-600 bg-gray-800 text-gray-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all resize-none"
            placeholder="Software Engineer at Tech Corp (2020-2023)&#10;Developed web applications using React and Node.js...&#10;&#10;Junior Developer at StartupXYZ (2018-2020)&#10;Built responsive websites and mobile apps..."
          />
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Projects (separate entries with double line breaks)
          </label>
          <textarea
            name="projects"
            value={formData.projects}
            onChange={handleInputChange}
            rows={4}
            className="w-full border border-gray-600 bg-gray-800 text-gray-100 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all resize-none"
            placeholder="E-commerce Platform&#10;Built a full-stack e-commerce solution with React, Node.js, and MongoDB...&#10;&#10;Task Management App&#10;Created a collaborative task management tool with real-time updates..."
          />
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg"
          >
            {error}
          </motion.div>
        )}

        <motion.button
          type="submit"
          disabled={isLoading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gray-100 text-gray-900 px-6 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900 mr-2"></div>
              Generating Cover Letter...
            </div>
          ) : (
            "Generate Cover Letter PDF"
          )}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default CoverLetterForm;

