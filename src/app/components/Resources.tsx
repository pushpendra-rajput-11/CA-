import { motion } from "motion/react";
import { Download, FileText, CheckSquare, Book } from "lucide-react";

export function Resources({ darkMode }: { darkMode: boolean }) {
  const resources = [
    {
      icon: Book,
      title: "Tax Saving Guide 2024",
      description:
        "Comprehensive guide to maximize tax savings under various sections",
      size: "450 KB",
      color: "from-pink-500 to-pink-600",
      file: "/assets/pdfs/gst-registration-guide.pdf",
    },
    {
      icon: FileText,
      title: "TDS Return Filing Manual",
      description:
        "Complete manual for TDS deduction and return filing procedures",
      size: "280 KB",
      color: "from-cyan-500 to-cyan-600",
      file: "/assets/pdfs/tds-return-guide.pdf",
    },
    {
      icon: CheckSquare,
      title: "ITR Filing Checklist",
      description: "Documents required for ITR filing",
      size: "195 KB",
      color: "from-teal-500 to-teal-600",
      file: "/assets/pdfs/itr-filing-checklist.pdf",
    },
    {
      icon: CheckSquare,
      title: "MSME Registration Checklist",
      description: "Documents and steps required for MSME/Udyam registration",
      size: "195 KB",
      color: "from-teal-500 to-teal-600",
    },
  ];

  return (
    <section
      id="resources"
      className={`py-20 ${darkMode ? "bg-gray-900" : "bg-white"}`}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div
            className={`inline-block px-4 py-2 rounded-full mb-4 ${
              darkMode
                ? "bg-gray-800 text-blue-400"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            <Book className="w-4 h-4 inline mr-2" />
            Resources & Downloads
          </div>

          <h2 className={`${darkMode ? "text-white" : "text-gray-900"} mb-4`}>
            Helpful Resources for You
          </h2>

          <p
            className={`max-w-2xl mx-auto ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Download our free guides, checklists, and templates to simplify your
            tax and compliance journey
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`rounded-xl p-6 transition-all group cursor-pointer border ${
                darkMode
                  ? "bg-gray-800 border-gray-700 hover:shadow-gray-900"
                  : "bg-white border-gray-200 hover:shadow-xl"
              }`}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`bg-gradient-to-br ${resource.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <resource.icon className="w-7 h-7 text-white" />
              </motion.div>

              <h3 className={`${darkMode ? "text-white" : "text-gray-900"} mb-2`}>
                {resource.title}
              </h3>

              <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} mb-4`}>
                {resource.description}
              </p>

              <div
                className={`flex items-center justify-between pt-4 border-t ${
                  darkMode ? "border-gray-700" : "border-gray-100"
                }`}
              >
                <span className={`${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                  {resource.size}
                </span>

                {resource.file && (
                  <motion.a
                    href={resource.file}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 ${
                      darkMode
                        ? "text-blue-400 hover:text-blue-300"
                        : "text-blue-600 hover:text-blue-700"
                    }`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Download className="w-5 h-5" />
                    <span>Download</span>
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`mt-12 rounded-2xl p-8 text-center ${
            darkMode
              ? "bg-gradient-to-r from-gray-800 to-gray-700 text-white"
              : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
          }`}
        >
          <h3 className="mb-4">Need Custom Documents?</h3>

          <p className="mb-6 max-w-2xl mx-auto text-blue-100">
            Can't find what you're looking for? Our experts can prepare custom
            documentation tailored to your specific business needs.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-3 rounded-lg transition-colors ${
              darkMode
                ? "bg-gray-900 text-white hover:bg-gray-800"
                : "bg-white text-blue-600 hover:bg-blue-50"
            }`}
          >
            Request Custom Document
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
