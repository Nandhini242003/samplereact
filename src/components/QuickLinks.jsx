import { Github, Linkedin, Globe, Mail } from "lucide-react";

function QuickLinks({ darkMode }) {
  const links = [
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com",
      color: "from-gray-700 to-gray-900",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com",
      color: "from-blue-600 to-blue-800",
    },
    {
      name: "Portfolio",
      icon: Globe,
      url: "#",
      color: "from-purple-600 to-pink-600",
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:your@email.com",
      color: "from-green-600 to-teal-600",
    },
  ];

  return (
    <div
      className={`p-6 rounded-2xl shadow-xl backdrop-blur-lg ${
        darkMode ? "bg-gray-800/80" : "bg-white/80"
      }`}
    >
      <h2
        className={`text-xl font-bold mb-4 ${
          darkMode ? "text-white" : "text-gray-800"
        }`}
      >
        🔗 Quick Links
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {links.map((link, index) => {
          const IconComponent = link.icon;

          return (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`bg-gradient-to-br ${link.color} p-6 rounded-xl text-white flex flex-col items-center gap-2 hover:scale-105 transform transition shadow-lg`}
            >
              <IconComponent size={32} />
              <span className="font-semibold">{link.name}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default QuickLinks;
