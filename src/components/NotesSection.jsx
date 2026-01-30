import { useEffect, useState } from "react";
import { Save, FileText } from "lucide-react";
import { getNote, saveNote } from "../services/api";

function NotesSection() {
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getNote().then(res => {
      if (res.data?.content) setNote(res.data.content);
    });
  }, []);

  const handleSave = async () => {
    await saveNote({ content: note });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 rounded-2xl shadow-lg bg-white text-gray-900">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <FileText className="text-blue-600" size={24} />
          <h2 className="text-xl font-bold">Notes</h2>
        </div>
        <button 
          onClick={handleSave}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
            saved 
              ? "bg-green-600 text-white" 
              : "bg-gray-200 hover:bg-gray-300 text-gray-700"
          }`}
        >
          {saved ? (
            <>
              <span className="text-lg">✓</span>
              <span>Saved</span>
            </>
          ) : (
            <>
              <Save size={18} />
              <span>Save</span>
            </>
          )}
        </button>
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your notes here..."
        className="w-full h-40 p-4 rounded-lg border bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
      />
    </div>
  );
}

export default NotesSection;