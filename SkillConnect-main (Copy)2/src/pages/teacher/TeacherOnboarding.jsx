"use client"

import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { updateDoc, doc } from "firebase/firestore"
import { auth, db } from "../../firebase/config"
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"

export default function TeacherOnboarding() {
  const navigate = useNavigate()
  const user = auth.currentUser
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    headline: "",
    bio: "",
    skills: [],
    experience: "",
    education: "",
  })

  const handleNext = async () => {
    if (step === 3) {
      try {
        await updateDoc(doc(db, "users", user.uid), {
          teacherProfile: formData,
          onboardingComplete: true,
        })
        navigate("/teacher/dashboard")
      } catch (error) {
        console.error("Error updating profile:", error)
      }
    } else {
      setStep(step + 1)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-2xl">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Profile</h2>
            <p className="text-gray-600">Step {step} of 3</p>
            <div className="w-full bg-gray-200 h-2 rounded-full mt-4">
              <div
                className="bg-blue-600 h-full rounded-full transition-all"
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8">
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Professional Headline</label>
                  <input
                    type="text"
                    value={formData.headline}
                    onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                    placeholder="e.g., Full-Stack Developer & Mentor"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Bio</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    placeholder="Tell students about yourself..."
                    className="form-input h-32"
                  ></textarea>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Skills</label>
                  <input
                    type="text"
                    placeholder="Enter skills separated by commas"
                    onChange={(e) =>
                      setFormData({ ...formData, skills: e.target.value.split(",").map((s) => s.trim()) })
                    }
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Years of Experience</label>
                  <input
                    type="text"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    placeholder="e.g., 5+ years"
                    className="form-input"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Education</label>
                  <input
                    type="text"
                    value={formData.education}
                    onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                    placeholder="e.g., BS Computer Science"
                    className="form-input"
                  />
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-900">
                    Your profile is almost ready! Click 'Complete' to start teaching.
                  </p>
                </div>
              </div>
            )}

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setStep(step - 1)}
                disabled={step === 1}
                className="btn-secondary disabled:opacity-50"
              >
                Previous
              </button>
              <button onClick={handleNext} className="btn-primary flex-1">
                {step === 3 ? "Complete" : "Next"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
