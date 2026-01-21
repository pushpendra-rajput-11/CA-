import { useState } from "react";
import { motion } from "motion/react";
import { Calculator, IndianRupee, TrendingUp, CreditCard } from "lucide-react";

export function Calculators({ darkMode }: { darkMode: boolean }) {
  const [activeCalc, setActiveCalc] = useState("income-tax");

  return (
    <section
      id="calculators"
      className={`py-20 transition-colors duration-300 ${
        darkMode ? "bg-gray-900" : "bg-gradient-to-br from-blue-50 to-indigo-50"
      }`}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4">
            <Calculator className="w-4 h-4 inline mr-2" />
            Financial Calculators
          </div>
          <h2 className={`mb-4 ${darkMode ? "text-white" : "text-gray-900"}`}>
            Plan Your Finances
          </h2>

          <p
            className={`max-w-2xl mx-auto ${
              darkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Use our online calculators to estimate your tax, GST, and EMI
          </p>
        </motion.div>

        {/* Calculator Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {[
            { id: "income-tax", label: "Income Tax", icon: IndianRupee },
            { id: "gst", label: "GST", icon: TrendingUp },
            { id: "emi", label: "EMI", icon: CreditCard },
          ].map((calc) => (
            <motion.button
              key={calc.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCalc(calc.id)}
              className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all ${
                activeCalc === calc.id
                  ? "bg-blue-600 text-white shadow-lg"
                  : darkMode
                  ? "bg-gray-800 text-gray-200 hover:bg-gray-700"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              <calc.icon className="w-5 h-5" />
              {calc.label}
            </motion.button>
          ))}
        </div>

        {/* Calculator Content */}
        <motion.div
          key={activeCalc}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`max-w-2xl mx-auto rounded-2xl shadow-xl p-8 transition-colors ${
            darkMode
              ? "bg-gray-800 text-white border border-gray-700"
              : "bg-white text-gray-900"
          }`}
        >
          {activeCalc === 'income-tax' && <IncomeTaxCalc darkMode={darkMode} />}
{activeCalc === 'gst' && <GSTCalc darkMode={darkMode} />}
{activeCalc === 'emi' && <EMICalc darkMode={darkMode} />}

        </motion.div>
      </div>
    </section>
  );
}

function IncomeTaxCalc({ darkMode }: { darkMode: boolean }) {

  const [income, setIncome] = useState("");
  const [deductions, setDeductions] = useState("");
  const [tax, setTax] = useState<number | null>(null);

  const calculateTax = () => {
    const taxableIncome = Math.max(0, Number(income) - Number(deductions));
    let calculatedTax = 0;

    // Simple tax calculation (New Regime FY 2024-25)
    if (taxableIncome <= 300000) {
      calculatedTax = 0;
    } else if (taxableIncome <= 700000) {
      calculatedTax = (taxableIncome - 300000) * 0.05;
    } else if (taxableIncome <= 1000000) {
      calculatedTax = 20000 + (taxableIncome - 700000) * 0.1;
    } else if (taxableIncome <= 1200000) {
      calculatedTax = 50000 + (taxableIncome - 1000000) * 0.15;
    } else if (taxableIncome <= 1500000) {
      calculatedTax = 80000 + (taxableIncome - 1200000) * 0.2;
    } else {
      calculatedTax = 140000 + (taxableIncome - 1500000) * 0.3;
    }

    setTax(calculatedTax);
  };

  return (
    <div className="space-y-6">
      <h3 className="text-gray-900">Income Tax Calculator</h3>

      <div>
        <label className="block text-gray-700 mb-2">Annual Income (₹)</label>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          className={`w-full px-4 py-3 rounded-lg outline-none transition-colors focus:ring-2 focus:ring-blue-500 ${
            darkMode
              ? "bg-gray-700 border border-gray-600 text-white placeholder-gray-400"
              : "bg-white border border-gray-300 text-gray-900"
          }`}
          placeholder="Enter your annual income"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Deductions (₹)</label>
        <input
          type="number"
          value={deductions}
          onChange={(e) => setDeductions(e.target.value)}
          className={`w-full px-4 py-3 rounded-lg outline-none transition-colors focus:ring-2 focus:ring-blue-500 ${
  darkMode
    ? "bg-gray-700 border border-gray-600 text-white placeholder-gray-400"
    : "bg-white border border-gray-300 text-gray-900"
}`}

          placeholder="Enter total deductions"
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={calculateTax}
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Calculate Tax
      </motion.button>

      {tax !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border-2 border-blue-200"
        >
          <p className="text-gray-600 mb-2">Estimated Tax Amount</p>
          <p className="text-blue-600">₹ {tax.toLocaleString("en-IN")}</p>
        </motion.div>
      )}
    </div>
  );
}

function GSTCalc({ darkMode }: { darkMode: boolean }) {

  const [amount, setAmount] = useState("");
  const [gstRate, setGstRate] = useState("18");
  const [result, setResult] = useState<{ gst: number; total: number } | null>(
    null
  );

  const calculateGST = () => {
    const baseAmount = Number(amount);
    const rate = Number(gstRate) / 100;
    const gst = baseAmount * rate;
    const total = baseAmount + gst;
    setResult({ gst, total });
  };

  return (
    <div className="space-y-6">
      <h3 className="text-gray-900">GST Calculator</h3>

      <div>
        <label className="block text-gray-700 mb-2">Amount (₹)</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className={`w-full px-4 py-3 rounded-lg outline-none transition-colors focus:ring-2 focus:ring-blue-500 ${
  darkMode
    ? "bg-gray-700 border border-gray-600 text-white placeholder-gray-400"
    : "bg-white border border-gray-300 text-gray-900"
}`}

          placeholder="Enter base amount"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">GST Rate (%)</label>
        <select
          value={gstRate}
          onChange={(e) => setGstRate(e.target.value)}
          className={`w-full px-4 py-3 rounded-lg outline-none transition-colors focus:ring-2 focus:ring-blue-500 ${
  darkMode
    ? "bg-gray-700 border border-gray-600 text-white placeholder-gray-400"
    : "bg-white border border-gray-300 text-gray-900"
}`}

        >
          <option value="5">5%</option>
          <option value="12">12%</option>
          <option value="18">18%</option>
          <option value="28">28%</option>
        </select>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={calculateGST}
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Calculate GST
      </motion.button>

      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-3"
        >
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
            <p className="text-gray-600">GST Amount</p>
            <p className="text-blue-600">
              ₹ {result.gst.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
            <p className="text-gray-600">Total Amount</p>
            <p className="text-green-600">
              ₹ {result.total.toLocaleString("en-IN")}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function EMICalc({ darkMode }: { darkMode: boolean }) {

  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [emi, setEmi] = useState<{
    monthly: number;
    total: number;
    interest: number;
  } | null>(null);

  const calculateEMI = () => {
    const p = Number(principal);
    const r = Number(rate) / 12 / 100;
    const n = Number(tenure);

    const monthlyEMI = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalAmount = monthlyEMI * n;
    const totalInterest = totalAmount - p;

    setEmi({
      monthly: monthlyEMI,
      total: totalAmount,
      interest: totalInterest,
    });
  };

  return (
    <div className="space-y-6">
      <h3 className="text-gray-900">EMI Calculator</h3>

      <div>
        <label className="block text-gray-700 mb-2">Loan Amount (₹)</label>
        <input
          type="number"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
          className={`w-full px-4 py-3 rounded-lg outline-none transition-colors focus:ring-2 focus:ring-blue-500 ${
  darkMode
    ? "bg-gray-700 border border-gray-600 text-white placeholder-gray-400"
    : "bg-white border border-gray-300 text-gray-900"
}`}

          placeholder="Enter loan amount"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">
          Interest Rate (% per annum)
        </label>
        <input
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          className={`w-full px-4 py-3 rounded-lg outline-none transition-colors focus:ring-2 focus:ring-blue-500 ${
  darkMode
    ? "bg-gray-700 border border-gray-600 text-white placeholder-gray-400"
    : "bg-white border border-gray-300 text-gray-900"
}`}

          placeholder="Enter interest rate"
        />
      </div>

      <div>
        <label className="block text-gray-700 mb-2">Tenure (months)</label>
        <input
          type="number"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
          className={`w-full px-4 py-3 rounded-lg outline-none transition-colors focus:ring-2 focus:ring-blue-500 ${
  darkMode
    ? "bg-gray-700 border border-gray-600 text-white placeholder-gray-400"
    : "bg-white border border-gray-300 text-gray-900"
}`}

          placeholder="Enter tenure in months"
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={calculateEMI}
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Calculate EMI
      </motion.button>

      {emi && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-3"
        >
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
            <p className="text-gray-600">Monthly EMI</p>
            <p className="text-blue-600">
              ₹{" "}
              {emi.monthly.toLocaleString("en-IN", {
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200">
            <p className="text-gray-600">Total Interest</p>
            <p className="text-purple-600">
              ₹{" "}
              {emi.interest.toLocaleString("en-IN", {
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
            <p className="text-gray-600">Total Amount</p>
            <p className="text-green-600">
              ₹{" "}
              {emi.total.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
