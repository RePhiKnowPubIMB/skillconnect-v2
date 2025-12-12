"use client"

import { useState } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedCategory, setExpandedCategory] = useState("learners")

  const faqs = {
    learners: [
      {
        q: "How do I find a mentor?",
        a: "Use the search bar to filter by skills, topics, or ratings. You can browse mentor profiles and book sessions that match your schedule.",
      },
      {
        q: "Can I get a refund?",
        a: "Yes, we offer refunds within 7 days of purchase if the session hasnt started. Contact our support team for assistance.",
      },
      {
        q: "How does messaging work?",
        a: "You can message mentors and peers directly. Messages are real-time and stored securely for future reference.",
      },
      {
        q: "How are courses structured?",
        a: "Courses consist of modules with video lessons, assignments, and quizzes. You can learn at your own pace.",
      },
    ],
    teachers: [
      {
        q: "How do I create a course?",
        a: 'Go to your dashboard and click "Create New Gig". Follow the wizard to set pricing, upload content, and publish.',
      },
      {
        q: "How much can I earn?",
        a: "You set your own pricing. SkillConnect takes a 20% commission on each transaction. Payments are sent monthly.",
      },
      {
        q: "How do I manage my schedule?",
        a: "Use the Availability Calendar to set your available time slots for 1-on-1 sessions. Students will only see available times.",
      },
      {
        q: "How does rating work?",
        a: "Students rate your sessions after completion. Higher ratings help you attract more students and boost visibility.",
      },
    ],
  }

  const categories = ["learners", "teachers"]

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-primary text-white py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center mb-4">Help Center</h1>
          <p className="text-center text-lg opacity-90 mb-6">Find answers to common questions</p>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for help..."
            className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
          />
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setExpandedCategory(cat)}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                expandedCategory === cat ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              For {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {faqs[expandedCategory]?.map((faq, idx) => (
            <details key={idx} className="card cursor-pointer group">
              <summary className="flex justify-between items-center font-semibold text-gray-900">
                {faq.q}
                <span className="text-2xl group-open:rotate-180 transition">⌄</span>
              </summary>
              <p className="text-gray-600 mt-4">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
