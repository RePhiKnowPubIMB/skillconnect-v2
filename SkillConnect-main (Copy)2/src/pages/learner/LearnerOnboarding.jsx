"use client"

import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { updateDoc, doc } from "firebase/firestore"
import { auth, db } from "../../firebase/config"
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"

export default function LearnerOnboarding() {
  const navigate = useNavigate()
  const user = auth.currentUser
  const [interests, setInterests] = useState([])

  const availableInterests = [
    "Web Development",
    "Mobile Development",
    "Data Science",
    "UI/UX Design",
    "Python",
    "JavaScript",
    "React",
    "Node.js",
    "Machine Learning",
    "Cloud Computing",
  ]

  const handleInterestToggle = (interest) => {
    setInterests((prev) => (prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]))
  }

  const handleComplete = async () => {
    if (!user) return

    try {
      await updateDoc(doc(db, "users", user.uid), {
        interests,
        onboardingComplete: true,
      })
      navigate("/learner/dashboard")
    } catch (error) {
      console.error("Error updating interests:", error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What are your interests?</h2>
            <p className="text-gray-600 text-lg">Help us personalize your learning experience</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {availableInterests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => handleInterestToggle(interest)}
                  className={`p-4 rounded-lg font-medium transition ${
                    interests.includes(interest)
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>

            <div className="flex gap-4">
              <button onClick={() => navigate("/learner/dashboard")} className="btn-secondary flex-1">
                Skip
              </button>
              <button onClick={handleComplete} className="btn-primary flex-1">
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
