// ApplicationForm.jsx
import { useState } from "react";
import { CheckCircle, Send, X } from "lucide-react";
import SkillTagInput from "./SkillTagInput";
import { Helmet } from "react-helmet-async";
import TextAreaField from "../../customComponent/TextAreaField";
import InputField from "../../customComponent/InputField";
import SelectField from "../../customComponent/SelectField";
import api from "../../services/api";
import Modal from "../../customComponent/modal/Modal";

export default function ApplicationForm() {
  const [skills, setSkills] = useState([]);
  const [resumeFile, setResumeFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    year: "",
    major: "",
    areaOfInterest: "",
    experience: "",
    motivation: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (
      file &&
      (file.type === "application/pdf" ||
        file.type === "application/msword" ||
        file.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
    ) {
      setResumeFile(file);
    } else {
      alert("Please upload a valid file (PDF or Word document)");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      formDataToSend.append(key, value);
    });
    formDataToSend.append("skills", JSON.stringify(skills));
    if (resumeFile) {
      formDataToSend.append("resume", resumeFile);
    }

    try {
      await api.post("/users/apply", formDataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setIsSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        college: "",
        year: "",
        major: "",
        areaOfInterest: "",
        experience: "",
        motivation: "",
      });
      setSkills([]);
      setResumeFile(null);
    } catch (error) {
      console.error("Application submission failed:", error);
      alert("Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Apply for Internship | InternBoys</title>
        <meta
          name="description"
          content="Apply for an internship at InternBoys and kickstart your career."
        />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Internship Application
          </h1>
          <p className="mt-3 text-xl text-gray-500">
            Fill out the form below to apply for our internship program
          </p>
        </div>

        <div className="bg-white shadow rounded-lg p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <InputField
                label="Full Name"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
              <InputField
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <InputField
                label="Phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <InputField
                label="College/University"
                name="college"
                type="text"
                value={formData.college}
                onChange={handleChange}
                required
              />
              <SelectField
                label="Year of Study"
                name="year"
                value={formData.year}
                onChange={handleChange}
                options={[
                  { value: "1st Year", label: "1st Year" },
                  { value: "2nd Year", label: "2nd Year" },
                  { value: "3rd Year", label: "3rd Year" },
                  { value: "4th Year", label: "4th Year" },
                  { value: "Graduate", label: "Graduate" },
                ]}
                required
              />
              <InputField
                label="Major/Field of Study"
                name="major"
                type="text"
                value={formData.major}
                onChange={handleChange}
                required
              />
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Skills (Add relevant skills)
                </label>
                <SkillTagInput skills={skills} setSkills={setSkills} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Resume/CV (PDF or Word)
                </label>
                <input
                  type="file"
                  name="resume"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-md file:border-0
                    file:text-sm file:font-semibold
                    file:bg-blue-50 file:text-blue-700
                    hover:file:bg-blue-100"
                />
              </div>
              <div className="sm:col-span-2">
                <TextAreaField
                  label="Previous Experience (if any)"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  rows={3}
                />
              </div>
              <div className="sm:col-span-2">
                <TextAreaField
                  label="Why do you want to join this internship?*"
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleChange}
                  required
                  rows={5}
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  "Submitting..."
                ) : (
                  <>
                    <Send className="h-5 w-5 mr-2" />
                    Submit Application
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <Modal isOpen={isSubmitted} onClose={() => setIsSubmitted(false)}>
        <div className="p-6 text-center">
          <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">
            Application Submitted Successfully!
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Thank you for your application. We'll review your details and get
            back to you soon.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setIsSubmitted(false)}
              className="inline-flex justify-center px-4 py-2 text-sm font-medium text-blue-900 bg-blue-100 border border-transparent rounded-md hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
