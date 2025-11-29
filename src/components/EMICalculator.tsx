import { useState } from 'react';
import { X, Home, Phone } from 'lucide-react';

interface EMICalculatorProps {
  onClose: () => void;
}

export default function EMICalculator({ onClose }: EMICalculatorProps) {
  const [loanAmount, setLoanAmount] = useState(2000000);
  const [loanTenure, setLoanTenure] = useState(20);
  const [interestRate, setInterestRate] = useState(11);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    loanAmountExpected: '',
    location: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const calculateEMI = () => {
    const principal = loanAmount;
    const ratePerMonth = interestRate / 12 / 100;
    const numberOfMonths = loanTenure * 12;

    const emi =
      (principal * ratePerMonth * Math.pow(1 + ratePerMonth, numberOfMonths)) /
      (Math.pow(1 + ratePerMonth, numberOfMonths) - 1);

    return Math.round(emi);
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `₹ ${(amount / 10000000).toFixed(2)} Cr`;
    } else if (amount >= 100000) {
      return `₹ ${(amount / 100000).toFixed(2)} L`;
    }
    return `₹ ${amount.toLocaleString('en-IN')}`;
  };

  const emi = calculateEMI();
  const totalAmount = emi * loanTenure * 12;
  const totalInterest = totalAmount - loanAmount;
  const principalPercentage = (loanAmount / totalAmount) * 100;

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const { supabase } = await import('../lib/supabase');
      const { error } = await supabase.from('leads').insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.mobile,
          message: `Loan Amount Expected: ${formData.loanAmountExpected}, Location: ${formData.location}`,
          source: 'Home Loan Application'
        }
      ]);

      if (error) throw error;

      setSubmitMessage('Your home loan application has been submitted successfully!');
      setFormData({ name: '', email: '', mobile: '', loanAmountExpected: '', location: '' });
      setTimeout(() => {
        setShowForm(false);
        setSubmitMessage('');
      }, 3000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitMessage('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-7xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Home Loan & EMI Calculator</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Side - Calculator Inputs */}
            <div className="space-y-8">
              {/* Loan Amount Slider */}
              <div>
                <label className="block text-gray-700 font-semibold mb-3">
                  Loan Amount ( ₹ )
                </label>
                <input
                  type="text"
                  value={loanAmount.toLocaleString('en-IN')}
                  onChange={(e) => {
                    const value = e.target.value.replace(/,/g, '');
                    if (!isNaN(Number(value))) {
                      setLoanAmount(Number(value));
                    }
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 text-lg font-semibold"
                />
                <input
                  type="range"
                  min="1000000"
                  max="10000000"
                  step="100000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>10 L</span>
                  <span>20 L</span>
                  <span>30 L</span>
                  <span>40 L</span>
                  <span>50 L</span>
                  <span>60 L</span>
                  <span>70 L</span>
                  <span>80 L</span>
                  <span>90 L</span>
                  <span>100 L</span>
                </div>
              </div>

              {/* Loan Tenure Slider */}
              <div>
                <label className="block text-gray-700 font-semibold mb-3">
                  Loan Tenure (in Yrs)
                </label>
                <input
                  type="number"
                  value={loanTenure}
                  onChange={(e) => setLoanTenure(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 text-lg font-semibold"
                />
                <input
                  type="range"
                  min="5"
                  max="30"
                  step="1"
                  value={loanTenure}
                  onChange={(e) => setLoanTenure(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>5 yr</span>
                  <span>10 yr</span>
                  <span>15 yr</span>
                  <span>20 yr</span>
                  <span>25 yr</span>
                  <span>30 yr</span>
                </div>
              </div>

              {/* Interest Rate Slider */}
              <div>
                <label className="block text-gray-700 font-semibold mb-3">
                  Interest Rate (p.a.)
                </label>
                <input
                  type="number"
                  value={interestRate}
                  step="0.1"
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-4 text-lg font-semibold"
                />
                <input
                  type="range"
                  min="7"
                  max="15"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>7 %</span>
                  <span>8 %</span>
                  <span>9 %</span>
                  <span>10 %</span>
                  <span>11 %</span>
                  <span>12 %</span>
                  <span>13 %</span>
                  <span>14 %</span>
                  <span>15 %</span>
                </div>
              </div>

              {/* Monthly EMI Display */}
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <p className="text-gray-600 mb-2">Monthly EMI:</p>
                <p className="text-4xl font-bold text-gray-900">
                  {formatCurrency(emi)}
                </p>
              </div>
            </div>

            {/* Right Side - Pie Chart and Details */}
            <div className="space-y-8">
              {/* Pie Chart */}
              <div className="flex items-center justify-center">
                <div className="relative w-80 h-80">
                  <svg viewBox="0 0 100 100" className="transform -rotate-90">
                    {/* Principal (Yellow) */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#FCD34D"
                      strokeWidth="20"
                      strokeDasharray={`${principalPercentage * 2.513} ${(100 - principalPercentage) * 2.513}`}
                    />
                    {/* Interest (Blue) */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#3B5998"
                      strokeWidth="20"
                      strokeDasharray={`${(100 - principalPercentage) * 2.513} ${principalPercentage * 2.513}`}
                      strokeDashoffset={`${-principalPercentage * 2.513}`}
                    />
                  </svg>
                </div>
              </div>

              {/* Breakdown */}
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-[#3B5998] rounded-sm"></div>
                    <span className="text-gray-700 font-medium">Principal:</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">
                    {formatCurrency(loanAmount)}
                  </span>
                </div>

                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-[#FCD34D] rounded-sm"></div>
                    <span className="text-gray-700 font-medium">Interest Payable:</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">
                    {formatCurrency(totalInterest)}
                  </span>
                </div>

                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-700 font-semibold">Total Amount Payable:</span>
                  <span className="text-2xl font-bold text-gray-900">
                    {formatCurrency(totalAmount)}
                  </span>
                </div>
              </div>

              {/* Apply Home Loan Button */}
              <button
                onClick={() => setShowForm(true)}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-lg transition-colors text-lg"
              >
                Apply Homeloan
              </button>

              {/* Home Loan Application Form */}
              {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                  <div className="bg-white rounded-2xl max-w-md w-full p-8">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-2xl font-bold text-gray-900">Apply Home Loan</h3>
                      <button
                        onClick={() => setShowForm(false)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <X className="w-6 h-6" />
                      </button>
                    </div>

                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="Enter your name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email ID *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="Enter your email"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Mobile No *
                        </label>
                        <input
                          type="tel"
                          required
                          pattern="[0-9]{10}"
                          value={formData.mobile}
                          onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="Enter 10-digit mobile number"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Loan Amount Expected *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.loanAmountExpected}
                          onChange={(e) => setFormData({ ...formData, loanAmountExpected: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="e.g., 20 Lakhs"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Location *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="Enter your location"
                        />
                      </div>

                      {submitMessage && (
                        <div className={`p-3 rounded-lg ${submitMessage.includes('success') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                          {submitMessage}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition-colors"
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Application'}
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {/* Contact Card */}
              <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-white p-3 rounded-full">
                    <Home className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Interested to buy property in</p>
                    <p className="text-lg font-bold text-gray-900">Your Dream Home?</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-2xl font-bold text-orange-500">
                  <Phone className="w-6 h-6" />
                  <span>+91-88073-04168</span>
                </div>

                <p className="text-sm text-gray-500">
                  Contact Helpdesk on Whatsapp (Chat Only)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
