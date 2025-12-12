import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineVideoCamera } from 'react-icons/hi';
import { auth, db } from '../../firebase/config';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import LearnerSidebar from '../../components/learner/LearnerSidebar.jsx';
import Navbar from '../../components/Navbar.jsx';
import Footer from '../../components/Footer.jsx';
import CourseCard from '../../components/CourseCard.jsx';

function LearnerDashboard() {
  const [user, setUser] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [recommendedCourses, setRecommendedCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        await fetchUserData(currentUser.uid);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const fetchUserData = async (userId) => {
    try {
      // Fetch user profile from Firestore
      const userDoc = await getDoc(doc(db, 'users', userId));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        
        // Fetch enrolled courses from MongoDB
        const response = await fetch(`http://localhost:5000/api/courses?learner=${userId}`);
        if (response.ok) {
          const courses = await response.json();
          setEnrolledCourses(courses);
        }

        // Fetch upcoming sessions from MongoDB
        const sessionsResponse = await fetch(`http://localhost:5000/api/sessions?learner=${userId}&upcoming=true`);
        if (sessionsResponse.ok) {
          const sessions = await sessionsResponse.json();
          setUpcomingSessions(sessions);
        }

        // Fetch recommended courses based on interests
        const recommendedResponse = await fetch('http://localhost:5000/api/courses?limit=6');
        if (recommendedResponse.ok) {
          const allCourses = await recommendedResponse.json();
          setRecommendedCourses(allCourses.slice(0, 4));
        }
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-blue border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <LearnerSidebar />

        <main className="flex-1 pb-16">
          <header className="rounded-3xl bg-gradient-to-r from-brand-blue to-teal-500 p-8 text-white shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-white/80">Welcome back</p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Hi {user?.displayName || 'there'}, ready for the next milestone?</h1>
            <p className="mt-4 max-w-2xl text-base text-white/90">
              Continue where you left off, manage upcoming sessions, and explore recommendations curated for you.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold uppercase tracking-wide">
              <Link
                to="/dashboard/learn/courses"
                className="rounded-full bg-white px-6 py-2 text-brand-blue shadow-lg transition hover:bg-gray-100"
              >
                Resume Learning
              </Link>
              <Link
                to="/browse"
                className="rounded-full border border-white/70 px-6 py-2 text-white transition hover:bg-white/10"
              >
                Discover more
              </Link>
            </div>
          </header>

          <section className="mt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">My Learning</h2>
              <Link to="/dashboard/learn/courses" className="text-sm font-semibold text-brand-blue">
                View all
              </Link>
            </div>
            {enrolledCourses.length > 0 ? (
              <div className="mt-6 overflow-x-auto pb-2">
                <div className="flex gap-6">
                  {enrolledCourses.map((course) => (
                    <div key={course._id} className="w-72 shrink-0">
                      <CourseCard course={course} />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-3xl bg-white p-12 text-center shadow-xl">
                <p className="text-gray-600">You haven't enrolled in any courses yet.</p>
                <Link
                  to="/browse"
                  className="mt-4 inline-block rounded-full bg-brand-blue px-6 py-2 text-sm font-semibold text-white transition hover:bg-blue-600"
                >
                  Browse Courses
                </Link>
              </div>
            )}
          </section>

          <section className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">My Schedule</h3>
                <Link to="/dashboard/learn/schedule" className="text-sm font-semibold text-brand-blue">
                  See calendar
                </Link>
              </div>
              {upcomingSessions.length > 0 ? (
                <ul className="mt-6 space-y-4">
                  {upcomingSessions.map((session) => (
                    <li key={session._id} className="flex items-start gap-4 rounded-2xl border border-gray-100 p-4 shadow-sm">
                      <div className="mt-1 rounded-full bg-brand-blue/10 p-3 text-brand-blue">
                        <HiOutlineVideoCamera className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{session.title}</p>
                        <p className="text-xs text-gray-500">with {session.teacher?.name || 'Teacher'}</p>
                        <p className="mt-2 text-sm font-medium text-gray-700">
                          {new Date(session.scheduledDate).toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                            hour: 'numeric',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-center text-gray-600">No upcoming sessions</p>
              )}
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <h3 className="text-lg font-semibold text-gray-900">Progress Overview</h3>
              <p className="mt-3 text-sm text-gray-600">
                Track pace across cohorts and personal mentorship. Stay consistent to unlock certificates and mentor badges.
              </p>
              {enrolledCourses.length > 0 ? (
                <div className="mt-6 space-y-4">
                  {enrolledCourses.map((course) => (
                    <div key={`${course._id}-progress`} className="rounded-2xl border border-gray-100 p-4">
                      <p className="text-sm font-semibold text-gray-900">{course.title}</p>
                      <div className="mt-3 h-2 rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-brand-blue"
                          style={{ width: `${course.progress || 0}%` }}
                        />
                      </div>
                      <div className="mt-2 flex justify-between text-xs font-medium text-gray-500">
                        <span>{course.progress || 0}% complete</span>
                        <span>{course.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-6 text-center text-gray-600">No courses in progress</p>
              )}
            </div>
          </section>

          <section className="mt-12">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Recommended for you</h2>
                <p className="text-sm text-gray-600">Explore courses that might interest you</p>
              </div>
              <Link to="/browse" className="text-sm font-semibold text-brand-blue">
                Explore marketplace
              </Link>
            </div>
            {recommendedCourses.length > 0 ? (
              <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {recommendedCourses.map((course) => (
                  <CourseCard key={course._id} course={course} />
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-3xl bg-white p-12 text-center shadow-xl">
                <p className="text-gray-600">No courses available at the moment.</p>
              </div>
            )}
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default LearnerDashboard;
