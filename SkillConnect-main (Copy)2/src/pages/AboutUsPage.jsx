import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function AboutUsPage() {
  const team = [
    {
      name: "Robin Dey Rudro",
      role: "UX & Frontend Design",
      regNo: "2022331003",
      bio: "Passionate about creating beautiful and intuitive user interfaces",
    },
    {
      name: "Md. Abdullah Al Saim",
      role: "Backend Development & Database",
      regNo: "2022331007",
      bio: "Expert in building scalable backend systems and database architecture",
    },
    {
      name: "Md. Monowar Jahan Saif",
      role: "Deployment, Testing & Integration",
      regNo: "2022331043",
      bio: "Specialist in ensuring smooth deployment and system integration",
    },
  ]

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About SkillConnect</h1>
        <p className="text-lg text-gray-600 max-w-2xl">
          SkillConnect is a community-driven learning platform designed to connect students and teachers, enabling
          personalized and collaborative education experiences.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gradient-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg opacity-90">
                To create an accessible, interactive, and scalable learning ecosystem that connects learners with expert
                mentors and quality courses, fostering collaboration and growth within university communities and
                beyond.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-lg opacity-90">
                To be the leading platform for community-driven education, where knowledge is freely shared, mentorship
                is personalized, and every learner can achieve their potential through meaningful connections.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">Meet the Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.regNo} className="card text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-600 to-teal-500 flex items-center justify-center text-white text-3xl mx-auto mb-4">
                {member.name[0]}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-sm text-blue-600 font-semibold mb-2">{member.role}</p>
              <p className="text-xs text-gray-500 mb-3">Reg: {member.regNo}</p>
              <p className="text-gray-600">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Profile Management", desc: "Create and manage detailed profiles" },
              { title: "Smart Search", desc: "Find mentors by skills and expertise" },
              { title: "Messaging", desc: "Real-time 1-on-1 communication" },
              { title: "Video Classes", desc: "Interactive online learning sessions" },
              { title: "Course Creation", desc: "Instructors can create group courses" },
              { title: "Ratings & Reviews", desc: "Community-driven quality assurance" },
              { title: "Scheduling", desc: "Easy session booking and management" },
              { title: "Social Feed", desc: "Connect and collaborate with peers" },
            ].map((feature, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="text-2xl">✓</div>
                <div>
                  <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
