import { motion } from 'motion/react';
import { Calendar, Bell, Clock } from 'lucide-react';
import { useState } from 'react';

export function TaxReminder({ darkMode }: { darkMode: boolean }) {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  const dueDates = [
    { date: '7th', month: 0, title: 'TDS/TCS Deposit', description: 'For December (non-govt)' },
    { date: '10th', month: 0, title: 'GST Payment', description: 'GSTR-3B for December' },
    { date: '11th', month: 0, title: 'GST Filing', description: 'GSTR-1 for December' },
    { date: '13th', month: 0, title: 'GST Filing', description: 'GSTR-1 IFF for December' },
    { date: '20th', month: 0, title: 'GST Filing', description: 'GSTR-3B (Quarterly)' },
    { date: '31st', month: 0, title: 'TDS Return', description: 'Form 24Q/26Q for Q3' },
    
    { date: '7th', month: 1, title: 'TDS/TCS Deposit', description: 'For January (non-govt)' },
    { date: '10th', month: 1, title: 'GST Payment', description: 'GSTR-3B for January' },
    { date: '11th', month: 1, title: 'GST Filing', description: 'GSTR-1 for January' },
    
    { date: '31st', month: 6, title: 'Income Tax Return', description: 'ITR for Individuals (AY 2024-25)' },
    { date: '31st', month: 6, title: 'Audit Report', description: 'Tax Audit Report (Form 3CA/3CB)' },
    
    { date: '30th', month: 8, title: 'Advance Tax', description: 'Second installment (30%)' },
    { date: '15th', month: 9, title: 'Advance Tax', description: 'Third installment (75%)' },
    { date: '31st', month: 11, title: 'TDS Certificate', description: 'Form 16 issuance' },
  ];

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const filteredDates = dueDates.filter(d => d.month === selectedMonth);

  return (
    <section
      id="tax-reminder"
      className={`py-20 ${
        darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-gradient-to-br from-indigo-50 to-blue-50'
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className={`inline-block px-4 py-2 rounded-full mb-4 ${
            darkMode ? 'bg-gray-700 text-white' : 'bg-blue-100 text-blue-700'
          }`}>
            <Calendar className="w-4 h-4 inline mr-2" />
            Tax Calendar
          </div>
          <h2 className={`${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
            Important Due Dates
          </h2>
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-2xl mx-auto`}>
            Never miss a tax deadline with our comprehensive due date calendar
          </p>
        </motion.div>

        {/* Month Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {months.map((month, index) => (
            <motion.button
              key={month}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedMonth(index)}
              className={`px-4 py-2 rounded-lg transition-all ${
                selectedMonth === index
                  ? 'bg-blue-600 text-white shadow-lg'
                  : darkMode
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {month.slice(0, 3)}
            </motion.button>
          ))}
        </div>

        {/* Calendar View */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            key={selectedMonth}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl shadow-xl p-8 ${
              darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>{months[selectedMonth]} 2024</h3>
              <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-blue-600'}`}>
                <Bell className="w-5 h-5" />
                <span>{filteredDates.length} Due Dates</span>
              </div>
            </div>

            {filteredDates.length > 0 ? (
              <div className="space-y-4">
                {filteredDates.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-start gap-4 p-4 rounded-xl border transition-shadow hover:shadow-md ${
                      darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100'
                    }`}
                  >
                    <div className="bg-blue-600 text-white px-4 py-2 rounded-lg text-center min-w-[60px]">
                      <div className="text-sm">{months[selectedMonth].slice(0, 3)}</div>
                      <div>{item.date}</div>
                    </div>
                    <div className="flex-1">
                      <h4 className={`${darkMode ? 'text-white' : 'text-gray-900'} mb-1`}>{item.title}</h4>
                      <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{item.description}</p>
                    </div>
                    <Clock className={`w-5 h-5 flex-shrink-0 mt-1 ${darkMode ? 'text-gray-300' : 'text-blue-600'}`} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Calendar className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No major due dates for this month</p>
              </div>
            )}
          </motion.div>

          {/* Reminder Subscribe Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`mt-8 p-6 rounded-xl border ${
              darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-amber-50 border-amber-200 text-gray-900'
            }`}
          >
            <div className="flex items-start gap-4">
              <Bell className={`w-6 h-6 flex-shrink-0 mt-1 ${darkMode ? 'text-gray-300' : 'text-amber-600'}`} />
              <div>
                <h4 className={`${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>Never Miss a Deadline</h4>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Subscribe to our reminder service and get timely notifications for all tax compliance deadlines. Stay compliant and avoid penalties.
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`mt-4 px-6 py-2 rounded-lg transition-colors ${
                    darkMode ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  Subscribe to Reminders
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
