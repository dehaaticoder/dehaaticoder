import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { contestData } from '../data/contests'

const statusConfig = {
  'direct-pass': { label: 'Direct Pass', color: 'bg-green-100 text-green-700' },
  'debugged':    { label: 'Debugged', color: 'bg-amber-100 text-amber-700' },
  'partial':     { label: 'Partial', color: 'bg-red-100 text-red-600' },
}

const topicColors = {
  'Arrays':           'bg-blue-50 text-blue-700 border-blue-200',
  'Binary Search':    'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Sliding Window':   'bg-cyan-50 text-cyan-700 border-cyan-200',
  'Intervals':        'bg-orange-50 text-orange-700 border-orange-200',
  'Arrays / Intervals': 'bg-blue-50 text-blue-700 border-blue-200',
  'HashMap':          'bg-teal-50 text-teal-700 border-teal-200',
  'Sliding Window / HashMap': 'bg-cyan-50 text-cyan-700 border-cyan-200',
}

export default function Contests() {
  const [openContest, setOpenContest] = useState(contestData[0]?.id || null)
  const [openQuestion, setOpenQuestion] = useState(null)

  const totalContests  = contestData.length
  const totalQuestions = contestData.reduce((s, c) => s + c.questions.length, 0)
  const totalDebug     = contestData.reduce((s, c) => s + c.questions.filter(q => q.status === 'debugged').length, 0)

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-6 pt-8 text-sm text-stone-400">
        <Link to="/dehaaticoder/roadmap" className="hover:text-green-600">Roadmap</Link>
        <span className="mx-2">›</span>
        <span className="text-stone-700 font-medium">Contest Journal</span>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-6 pb-24">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Contest Journal</h1>
          <p className="text-stone-500 mb-5">Personal contest analysis — mistakes, learnings, and patterns to fix.</p>
          <div className="flex gap-4 flex-wrap">
            <div className="bg-stone-50 border border-stone-200 rounded-xl px-5 py-3 text-center">
              <p className="text-2xl font-bold text-stone-800">{totalContests}</p>
              <p className="text-xs text-stone-400 mt-0.5">Contests</p>
            </div>
            <div className="bg-stone-50 border border-stone-200 rounded-xl px-5 py-3 text-center">
              <p className="text-2xl font-bold text-stone-800">{totalQuestions}</p>
              <p className="text-xs text-stone-400 mt-0.5">Questions</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-3 text-center">
              <p className="text-2xl font-bold text-amber-700">{totalDebug}</p>
              <p className="text-xs text-amber-500 mt-0.5">Needed Debug</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl px-5 py-3 text-center">
              <p className="text-2xl font-bold text-green-700">{totalQuestions - totalDebug}</p>
              <p className="text-xs text-green-500 mt-0.5">Direct Pass</p>
            </div>
          </div>
        </div>

        {/* Contest Cards */}
        <div className="space-y-6">
          {contestData.map((contest) => {
            const isOpen = openContest === contest.id
            const debugCount = contest.questions.filter(q => q.status === 'debugged').length
            const passCount  = contest.questions.filter(q => q.status === 'direct-pass').length

            return (
              <div key={contest.id} className="bg-white border border-stone-200 rounded-2xl overflow-hidden">

                {/* Contest Header */}
                <button
                  className="w-full px-6 py-5 border-b border-stone-100 flex items-start gap-4 text-left hover:bg-stone-50 transition-colors"
                  onClick={() => setOpenContest(isOpen ? null : contest.id)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap mb-1">
                      <h2 className="text-xl font-bold text-stone-800">{contest.title}</h2>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-100 text-green-700">{contest.score}</span>
                      <span className="text-xs text-stone-400">{contest.platform} · {contest.date} · {contest.totalTime}</span>
                    </div>
                    <p className="text-stone-500 text-sm">{contest.summary}</p>
                    <div className="flex gap-3 mt-3 flex-wrap">
                      {contest.topics.map(t => (
                        <span key={t} className={`text-xs px-2 py-0.5 rounded-full border font-medium ${topicColors[t] || 'bg-stone-50 text-stone-500 border-stone-200'}`}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <span className="text-stone-400 text-sm mt-1">{isOpen ? '▲' : '▼'}</span>
                </button>

                {isOpen && (
                  <div className="px-6 py-5 space-y-6">

                    {/* Strengths & Weaknesses */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                        <h3 className="text-sm font-bold text-green-700 mb-2">Strengths</h3>
                        <ul className="space-y-1">
                          {contest.strengths.map((s, i) => (
                            <li key={i} className="text-sm text-green-800 flex gap-2"><span>✓</span>{s}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                        <h3 className="text-sm font-bold text-red-600 mb-2">Weak Areas</h3>
                        <ul className="space-y-1">
                          {contest.weaknesses.map((w, i) => (
                            <li key={i} className="text-sm text-red-800 flex gap-2"><span>✗</span>{w}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Questions */}
                    <div>
                      <h3 className="text-sm font-bold text-stone-600 mb-3 uppercase tracking-wide">Questions</h3>
                      <div className="space-y-3">
                        {contest.questions.map((q, qi) => {
                          const qKey = `${contest.id}-${qi}`
                          const isQOpen = openQuestion === qKey
                          const sc = statusConfig[q.status] || { label: q.status, color: 'bg-stone-100 text-stone-500' }

                          return (
                            <div key={qi} className="border border-stone-200 rounded-xl overflow-hidden">
                              <button
                                className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-stone-50 transition-colors"
                                onClick={() => setOpenQuestion(isQOpen ? null : qKey)}
                              >
                                <span className="text-stone-300 font-mono text-sm w-5">Q{qi + 1}</span>
                                <span className="flex-1 text-sm font-semibold text-stone-800">{q.title}</span>
                                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${sc.color}`}>{sc.label}</span>
                                <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${topicColors[q.topic] || 'bg-stone-50 text-stone-500 border-stone-200'}`}>{q.topic}</span>
                                <span className="text-xs text-stone-400">{q.timeTaken}</span>
                                <span className="text-stone-300 text-xs">{isQOpen ? '▲' : '▼'}</span>
                              </button>

                              {isQOpen && (
                                <div className="px-4 pb-4 pt-1 border-t border-stone-100 space-y-3">

                                  {/* Approach */}
                                  <div>
                                    <p className="text-xs font-bold text-stone-500 uppercase tracking-wide mb-1">Approach</p>
                                    <p className="text-sm text-stone-700">{q.approach}</p>
                                    <div className="flex gap-3 mt-1">
                                      <span className="text-xs text-stone-400">TC: <span className="font-mono font-semibold text-stone-600">{q.tc}</span></span>
                                      <span className="text-xs text-stone-400">SC: <span className="font-mono font-semibold text-stone-600">{q.sc}</span></span>
                                      {q.optimalTc && (
                                        <span className="text-xs text-green-600">Optimal TC: <span className="font-mono font-semibold">{q.optimalTc}</span></span>
                                      )}
                                    </div>
                                  </div>

                                  {/* Mistake */}
                                  {q.mistake && (
                                    <div className="bg-red-50 border border-red-100 rounded-lg p-3">
                                      <p className="text-xs font-bold text-red-600 uppercase tracking-wide mb-1">Mistake</p>
                                      <p className="text-sm text-red-800">{q.mistake}</p>
                                    </div>
                                  )}

                                  {/* Learning */}
                                  {q.learning && (
                                    <div className="bg-amber-50 border border-amber-100 rounded-lg p-3">
                                      <p className="text-xs font-bold text-amber-600 uppercase tracking-wide mb-1">Learning</p>
                                      <p className="text-sm text-amber-800">{q.learning}</p>
                                    </div>
                                  )}

                                  {/* Optimal Missed */}
                                  {q.optimalMissed && (
                                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                                      <p className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-1">Optimal Approach Missed</p>
                                      <p className="text-sm text-blue-800">{q.optimalMissed}</p>
                                    </div>
                                  )}

                                  {/* Optimal Approach */}
                                  {q.optimalApproach && (
                                    <div className="bg-green-50 border border-green-100 rounded-lg p-3">
                                      <p className="text-xs font-bold text-green-600 uppercase tracking-wide mb-1">Optimal Approach</p>
                                      <p className="text-sm text-green-800">{q.optimalApproach}</p>
                                    </div>
                                  )}

                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>

                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <Footer />
    </div>
  )
}
