import { useState } from 'react'

const App = () => {
  const [notes, setNotes] = useState([
    { id: 1, title: 'Note 1', details: 'Your notes will appear here' },
    { id: 2, title: 'Note 2', details: 'Add new notes using the form' },
    { id: 3, title: 'Note 3', details: 'Click Add Note to create more' }
  ])
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim() || details.trim()) {
      setNotes([...notes, { id: Date.now(), title, details }])
      setTitle('')
      setDetails('')
    }
  }

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id))
  }

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in-out;
        }
      `}</style>
      <div className="bg-black min-h-screen text-white">
      <div className="flex gap-10 p-10">
        {/* Left Column - Add Notes Form */}
        <div className="w-1/2">
          <h1 className="text-3xl font-bold mb-8">Add Notes</h1>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input 
              className="px-5 py-3 border-2 border-white rounded bg-black text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
              type="text" 
              placeholder="Enter Notes Heading"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="px-5 py-3 border-2 border-white rounded bg-black text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition resize-none"
              placeholder='Write Details' 
              rows="8"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
            <button
              type="submit"
              className="px-6 py-3 bg-white text-black font-semibold rounded hover:bg-gray-200 transition cursor-pointer"
            >
              Add Note
            </button>
          </form>
        </div>

        {/* Right Column - Your Notes Display */}
        <div className="w-1/2">
          <h1 className="text-3xl font-bold mb-8">Your Notes</h1>
          {notes.length === 0 ? (
            <div className="flex items-center justify-center h-80 text-gray-500">
              <p className="text-lg">No notes yet. Create one to get started!</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-8">
              {notes.map((note) => (
                <div 
                  key={note.id}
                  className="bg-white text-black rounded-3xl p-6 min-h-80 flex flex-col animate-fadeIn relative group"
                >
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="absolute top-4 right-4 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Delete note"
                  >
                    ×
                  </button>
                  <h2 className="font-bold text-lg mb-3 line-clamp-2">{note.title}</h2>
                  <p className="text-sm text-gray-700 line-clamp-6">{note.details}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      </div>
    </>
  )
}
export default App