import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ResumeForm from "./components/ResumeForm";
import CoverLetterForm from "./components/CoverLetterForm";
import ChatBot from "./components/ChatBot";
import "./App.css";

const App = () => {
  const [activeTab, setActiveTab] = useState("resume");

  const tabs = [
    { id: "resume", label: "Resume Generator", icon: "📄" },
    { id: "cover-letter", label: "Cover Letter", icon: "💌" },
    { id: "chatbot", label: "AI Assistant", icon: "🤖" },
  ];

  const renderActiveComponent = () => {
    switch (activeTab) {
      case "resume":
        return <ResumeForm />;
      case "cover-letter":
        return <CoverLetterForm />;
      case "chatbot":
        return <ChatBot />;
      default:
        return <ResumeForm />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 fixed top-0 left-0 right-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl md:text-3xl font-bold text-gray-100 mb-1"
            >
              AI Career Assistant
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-gray-400 text-sm"
            >
              Professional resumes, cover letters & AI career advice
            </motion.p>
          </div>
        </div>
      </motion.header>

      {/* Navigation Tabs */}
      <motion.nav
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 fixed top-20 left-0 right-0 z-40"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center space-x-1 py-3">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-gray-100 text-gray-900 shadow-lg"
                    : "text-gray-300 hover:text-gray-100 hover:bg-gray-700/50"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <main className="pt-32 pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            {renderActiveComponent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="bg-gray-900/95 backdrop-blur-sm border-t border-gray-800 mt-20"
      >
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <h3 className="text-xl font-bold text-gray-100">
                AI Career Assistant
              </h3>
            </div>
            <p className="text-gray-400 text-sm">
              Professional resume and cover letter generation WebSite by Durgam
              Lakshmi Preetham Using Artificial Intelligence APIs
            </p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default App;
