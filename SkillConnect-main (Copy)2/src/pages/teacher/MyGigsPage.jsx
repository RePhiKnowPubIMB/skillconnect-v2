"use client"

import { useNavigate } from "react-router-dom"
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"

export default function MyGigsPage() {
  const navigate = useNavigate()

  const gigs = [
    {
      id: 1,
      title: "React Code Review & Feedback",
      category: "Programming",
      price: "$60",
      status: "active",
      orders: 23,
    },
    {
      id: 2,
      title: "Full-Stack Development Mentoring",
      category: "Mentoring",
      price: "$80",
      status: "active",
      orders: 15,
    },
    {
      id: 3,
      title: "JavaScript Fundamentals Course",
      category: "Course",
      price: "$49",
      status: "paused",
      orders: 8,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Gigs</h1>
          <button onClick={() => navigate("/teacher/create-gig")} className="btn-primary">
            Create New Gig
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Title</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Category</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Price</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Orders</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {gigs.map((gig) => (
                <tr key={gig.id} className="hover:bg-gray-100">
                  <td className="px-6 py-4 text-gray-900 font-semibold">{gig.title}</td>
                  <td className="px-6 py-4 text-gray-600">{gig.category}</td>
                  <td className="px-6 py-4 text-gray-900 font-bold">{gig.price}</td>
                  <td className="px-6 py-4 text-gray-600">{gig.orders}</td>
                  <td className="px-6 py-4">
                    <span className={`badge ${gig.status === "active" ? "badge-success" : "badge-warning"}`}>
                      {gig.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm mr-3">Edit</button>
                    <button className="text-gray-600 hover:text-gray-700 font-medium text-sm">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Footer />
    </div>
  )
}
