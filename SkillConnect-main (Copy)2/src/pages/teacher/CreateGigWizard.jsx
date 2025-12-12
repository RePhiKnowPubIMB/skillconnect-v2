"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"

export default function CreateGigWizard() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    basicPrice: "",
    standardPrice: "",
    premiumPrice: "",
    tags: [],
  })

  const handleNext = () => {
    if (step < 4) setStep(step + 1)
    else navigate("/teacher/gigs")
  }

  const handlePrev = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create a New Gig</h1>
          <p className="text-gray-600">Step {step} of 4</p>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-4">
            <div
              className="bg-blue-600 h-full rounded-full transition-all"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          {/* Step 1: Overview */}
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Overview</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Gig Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., React Code Review"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="form-input"
                  >
                    <option value="">Select a category</option>
                    <option value="programming">Programming</option>
                    <option value="design">Design</option>
                    <option value="writing">Writing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe what you offer..."
                    className="form-input h-32"
                  ></textarea>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Pricing */}
          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Pricing</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Basic Package Price</label>
                  <input
                    type="number"
                    value={formData.basicPrice}
                    onChange={(e) => setFormData({ ...formData, basicPrice: e.target.value })}
                    placeholder="$"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Standard Package Price</label>
                  <input
                    type="number"
                    value={formData.standardPrice}
                    onChange={(e) => setFormData({ ...formData, standardPrice: e.target.value })}
                    placeholder="$"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Premium Package Price</label>
                  <input
                    type="number"
                    value={formData.premiumPrice}
                    onChange={(e) => setFormData({ ...formData, premiumPrice: e.target.value })}
                    placeholder="$"
                    className="form-input"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Gallery */}
          {step === 3 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Gallery</h2>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                <p className="text-gray-600 mb-4">Upload a thumbnail image</p>
                <input type="file" className="hidden" />
                <button className="btn-secondary">Choose File</button>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Review & Publish</h2>
              <div className="card mb-6">
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">Title:</span> {formData.title}
                </p>
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">Category:</span> {formData.category}
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold">Description:</span> {formData.description}
                </p>
              </div>
              <button className="w-full btn-primary text-lg">Publish Gig</button>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            <button onClick={handlePrev} disabled={step === 1} className="btn-secondary disabled:opacity-50">
              Previous
            </button>
            <button onClick={handleNext} className="btn-primary flex-1">
              {step === 4 ? "Publish" : "Next"}
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
