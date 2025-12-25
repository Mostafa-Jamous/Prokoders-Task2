import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <header className="bg-linear-to-r from-indigo-500 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto py-24 px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">Learn Anytime, Anywhere</h1>
          <p className="text-xl mb-8">High quality online courses for developers & designers</p>
          <Link
            to="/courses"
            className="bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Browse Courses
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <section className="bg-white rounded-2xl shadow p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">About the Platform</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-3">
            <li>
              <strong>What do we offer?</strong> A practical learning platform offering focused courses in web
              development, design, and modern tools that help you build real projects and grow professional skills.
            </li>
            <li>
              <strong>Who are these courses for?</strong> For beginners and professionals alike — whether you want to
              level up your technical skills or transition into a new career, these courses are designed for you.
            </li>
          </ul>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-start">
            <h3 className="font-semibold mb-2">Focused Courses</h3>
            <p className="text-gray-600">Curriculum designed for fast, practical learning with real projects and examples.</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-start">
            <h3 className="font-semibold mb-2">Experienced Instructors</h3>
            <p className="text-gray-600">Instructors with real industry experience offering clear, practical guidance.</p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-start">
            <h3 className="font-semibold mb-2">Career-Focused</h3>
            <p className="text-gray-600">Materials and projects aimed to help you build a strong portfolio and interview readiness.</p>
          </div>
        </section>

        <section className="bg-indigo-50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Are you ready to get started?</h3>
          <p className="text-gray-700 mb-6">Join thousands of students now and start your educational journey with us.</p>
          <Link to="/courses" className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">Start learning now</Link>
        </section>
      </main>
    </div>
  )
}

export default Home