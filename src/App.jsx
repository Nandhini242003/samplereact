import { useState } from 'react';
import TodoSection from './components/TodoSection';
import NotesSection from './components/NotesSection';
import QuickLinks from './components/QuickLinks';

import { Moon, Sun } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900' 
        : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
    }`}>
      {/* Header */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className={`text-4xl font-bold ${
            darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            ✨ My Dashboard
          </h1>
          
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-3 rounded-full transition-all duration-300 ${
              darkMode 
                ? 'bg-yellow-400 hover:bg-yellow-300' 
                : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            {darkMode ? <Sun className="text-gray-900" /> : <Moon className="text-white" />}
          </button>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         
          <TodoSection darkMode={darkMode} />
          <NotesSection darkMode={darkMode} />
          <div className="lg:col-span-2">
            <QuickLinks darkMode={darkMode} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;