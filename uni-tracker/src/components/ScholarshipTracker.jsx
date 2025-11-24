import React, { useState } from 'react';
import { Download, Search, DollarSign, CheckCircle, Trash2, AlertCircle } from 'lucide-react';

const ScholarshipTracker = () => {
  const [scholarships, setScholarships] = useState([
    // GERMANY - NO APPLICATION FEE
    {
      id: 1,
      country: "Germany",
      university: "Technical University of Munich (TUM)",
      scholarship: "TUM Scholarships",
      level: "Bachelor/Master/PhD",
      minGPA: "2.8+",
      deadline: "Varies",
      amount: "No tuition + €250-350/semester admin",
      requirements: "Via uni-assist (some programs waive)",
      ielts: "MOI accepted",
      applicationFee: "€0 (Uni covers)",
      link: "https://www.tum.de",
      status: "Not Applied",
      moiAccepted: true,
      notes: "QS #1 in Germany - Uni covers application fee"
    },
    {
      id: 2,
      country: "Germany",
      university: "University of Bonn",
      scholarship: "Direct Application",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "No tuition fees",
      requirements: "Direct application portal",
      ielts: "MOI accepted",
      applicationFee: "€0",
      link: "https://www.uni-bonn.de",
      status: "Not Applied",
      moiAccepted: true,
      notes: "Explicitly states degree applications are free"
    },
    {
      id: 3,
      country: "Germany",
      university: "Heidelberg University",
      scholarship: "Heidelberg Programs",
      level: "Master/PhD",
      minGPA: "2.5-3.0",
      deadline: "Varies",
      amount: "No tuition",
      requirements: "MOI accepted",
      ielts: "MOI certificate",
      applicationFee: "€0",
      link: "https://www.uni-heidelberg.de",
      status: "Not Applied",
      moiAccepted: true,
      notes: "One of oldest universities; no application fee"
    },
    {
      id: 4,
      country: "Germany",
      university: "Freie Universität Berlin",
      scholarship: "FU Berlin Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "No tuition + €326/semester fees",
      requirements: "Liberal arts focus",
      ielts: "MOI accepted",
      applicationFee: "€0",
      link: "https://www.fu-berlin.de",
      status: "Not Applied",
      moiAccepted: true,
      notes: "Prestigious - no application fee required"
    },
    {
      id: 5,
      country: "Germany",
      university: "Ludwig Maximilian University (LMU)",
      scholarship: "LMU Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "No tuition",
      requirements: "Via uni-assist or direct",
      ielts: "MOI accepted",
      applicationFee: "€0 (Some programs)",
      link: "https://www.lmu.de",
      status: "Not Applied",
      moiAccepted: true,
      notes: "#2 in Germany - check specific program"
    },
    {
      id: 6,
      country: "Germany",
      university: "University of Siegen",
      scholarship: "Siegen International",
      level: "Bachelor/Master",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "No tuition",
      requirements: "MOI from previous institution",
      ielts: "MOI certificate",
      applicationFee: "€0",
      link: "https://www.uni-siegen.de",
      status: "Not Applied",
      moiAccepted: true,
      notes: "Known for accepting MOI without IELTS"
    },
    {
      id: 7,
      country: "Germany",
      university: "RWTH Aachen University",
      scholarship: "RWTH Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "No tuition",
      requirements: "Engineering/IT focus",
      ielts: "MOI accepted",
      applicationFee: "€0",
      link: "https://www.rwth-aachen.de",
      status: "Not Applied",
      moiAccepted: true,
      notes: "40,000+ students; popular for engineering"
    },
    {
      id: 8,
      country: "Germany",
      university: "Humboldt University Berlin",
      scholarship: "Humboldt Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "No tuition",
      requirements: "Research focus",
      ielts: "MOI accepted",
      applicationFee: "€0",
      link: "https://www.hu-berlin.de",
      status: "Not Applied",
      moiAccepted: true,
      notes: "Einstein was professor here!"
    },
    // ITALY - NO APPLICATION FEE
    {
      id: 9,
      country: "Italy",
      university: "University of Palermo",
      scholarship: "Palermo International",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "€1,000-3,000/year tuition",
      requirements: "Sicily location",
      ielts: "MOI or interview",
      applicationFee: "€0",
      link: "https://www.unipa.it",
      status: "Not Applied",
      moiAccepted: true,
      notes: "2025: No application fee for international students"
    },
    {
      id: 10,
      country: "Italy",
      university: "University of Tuscia (UNITUS)",
      scholarship: "UNITUS Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "Low tuition + Scholarships",
      requirements: "Environmental/Agriculture focus",
      ielts: "MOI accepted",
      applicationFee: "€0",
      link: "https://www.unitus.it",
      status: "Not Applied",
      moiAccepted: true,
      notes: "Near Rome; no application fee, affordable tuition"
    },
    {
      id: 11,
      country: "Italy",
      university: "University of Macerata (UniMC)",
      scholarship: "UniMC Scholarships",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Rolling",
      amount: "Affordable + Scholarships available",
      requirements: "Social sciences/law focus",
      ielts: "MOI accepted",
      applicationFee: "€0",
      link: "https://www.unimc.it",
      status: "Not Applied",
      moiAccepted: true,
      notes: "Small city, English-taught programs, no app fee"
    },
    {
      id: 12,
      country: "Italy",
      university: "University of Bologna",
      scholarship: "Unibo Action",
      level: "Bachelor/Master",
      minGPA: "2.5-3.0",
      deadline: "May 2025",
      amount: "€11,000 + Tuition waiver",
      requirements: "Merit & Need based",
      ielts: "MOI accepted",
      applicationFee: "€0 (Some programs)",
      link: "https://www.unibo.it",
      status: "Not Applied",
      moiAccepted: true,
      notes: "Check specific program - many have no fee"
    },
    // NORWAY - NO APPLICATION FEE
    {
      id: 13,
      country: "Norway",
      university: "University of Oslo",
      scholarship: "Quota Scheme",
      level: "Master",
      minGPA: "2.5+",
      deadline: "December",
      amount: "No tuition",
      requirements: "Developing country students",
      ielts: "MOI sometimes",
      applicationFee: "€0",
      link: "https://www.uio.no",
      status: "Not Applied",
      moiAccepted: true,
      notes: "#1 Norway; no tuition or application fee"
    },
    {
      id: 14,
      country: "Norway",
      university: "Norwegian University of Science & Technology (NTNU)",
      scholarship: "NTNU Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "No tuition",
      requirements: "Engineering/Science focus",
      ielts: "Required",
      applicationFee: "€0",
      link: "https://www.ntnu.no",
      status: "Not Applied",
      moiAccepted: false,
      notes: "No tuition for all students regardless of nationality"
    },
    {
      id: 15,
      country: "Norway",
      university: "University of Bergen",
      scholarship: "Bergen Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "No tuition",
      requirements: "Various fields",
      ielts: "Required for most",
      applicationFee: "€0",
      link: "https://www.uib.no",
      status: "Not Applied",
      moiAccepted: false,
      notes: "Free tuition for all, but high living costs"
    },
    // AUSTRIA - NO/LOW APPLICATION FEE
    {
      id: 16,
      country: "Austria",
      university: "University of Vienna",
      scholarship: "Vienna Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "€1,500/year for non-EU",
      requirements: "178 degree programs",
      ielts: "German or English required",
      applicationFee: "€0",
      link: "https://www.univie.ac.at",
      status: "Not Applied",
      moiAccepted: false,
      notes: "#1 Austria; no application fee"
    },
    {
      id: 17,
      country: "Austria",
      university: "University of Natural Resources and Life Sciences",
      scholarship: "BOKU Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "€25-875/semester",
      requirements: "Agriculture/Environment focus",
      ielts: "Varies",
      applicationFee: "€0",
      link: "https://boku.ac.at",
      status: "Not Applied",
      moiAccepted: false,
      notes: "Very low fees for developing countries"
    },
    // POLAND - LOW APPLICATION FEE
    {
      id: 18,
      country: "Poland",
      university: "University of Warsaw",
      scholarship: "UW Scholarships",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Rolling",
      amount: "Partial to Full",
      requirements: "Academic merit",
      ielts: "MOI (with B2 confirmation)",
      applicationFee: "85 PLN (~€20)",
      link: "https://www.uw.edu.pl",
      status: "Not Applied",
      moiAccepted: true,
      notes: "Lowest fees in Poland; top university"
    },
    {
      id: 19,
      country: "Poland",
      university: "Jagiellonian University",
      scholarship: "Jagiellonian Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "Tuition waiver + Stipend",
      requirements: "Merit based",
      ielts: "MOI or alternatives",
      applicationFee: "~€20-50",
      link: "https://www.uj.edu.pl",
      status: "Not Applied",
      moiAccepted: true,
      notes: "One of oldest in Europe; low app fee"
    },
    {
      id: 20,
      country: "Poland",
      university: "University of Gdansk",
      scholarship: "Gdansk Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "€0-7,200/year",
      requirements: "78 study fields",
      ielts: "MOI accepted",
      applicationFee: "~€20-50",
      link: "https://ug.edu.pl",
      status: "Not Applied",
      moiAccepted: true,
      notes: "Very affordable with low application fee"
    },
    // FRANCE - LOW/NO APPLICATION FEE
    {
      id: 21,
      country: "France",
      university: "Public Universities in France",
      scholarship: "Various Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "€250-600/year for EU",
      requirements: "Via Campus France",
      ielts: "French or English",
      applicationFee: "€0-70 (Campus France)",
      link: "https://www.campusfrance.org",
      status: "Not Applied",
      moiAccepted: false,
      notes: "Most public unis have minimal fees"
    },
    // HUNGARY - NO APPLICATION FEE
    {
      id: 22,
      country: "Hungary",
      university: "Stipendium Hungaricum (All Unis)",
      scholarship: "Government Scholarship",
      level: "Bachelor/Master/PhD",
      minGPA: "No minimum",
      deadline: "Jan 2026",
      amount: "43,700 HUF/month + Housing",
      requirements: "Age: 18-28 for undergrad",
      ielts: "Not required",
      applicationFee: "€0",
      link: "https://stipendiumhungaricum.hu",
      status: "Not Applied",
      moiAccepted: true,
      notes: "5,000+ scholarships; completely free to apply"
    },
    // CZECH REPUBLIC
    {
      id: 23,
      country: "Czech Republic",
      university: "Charles University Prague",
      scholarship: "Charles Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "Varies by program",
      requirements: "English proficiency",
      ielts: "MOI or alternatives",
      applicationFee: "€0-35",
      link: "https://cuni.cz",
      status: "Not Applied",
      moiAccepted: true,
      notes: "Oldest in Central Europe; low fees"
    },
    // GREECE
    {
      id: 24,
      country: "Greece",
      university: "Greek Public Universities",
      scholarship: "Various Programs",
      level: "Bachelor/Master/PhD",
      minGPA: "2.5+",
      deadline: "Varies",
      amount: "€1,500/year non-EU",
      requirements: "Free for EU students",
      ielts: "Greek or English",
      applicationFee: "€0",
      link: "https://www.studyingreece.edu.gr",
      status: "Not Applied",
      moiAccepted: false,
      notes: "Sunny location; very low costs"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCountry, setFilterCountry] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showZeroFeeOnly, setShowZeroFeeOnly] = useState(false);

  const countries = ['All', ...new Set(scholarships.map(s => s.country))];
  const statuses = ['All', 'Not Applied', 'Applied', 'Submitted', 'Interview', 'Accepted', 'Rejected'];

  const filteredScholarships = scholarships.filter(scholarship => {
    const matchesSearch = 
      scholarship.university.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scholarship.scholarship.toLowerCase().includes(searchTerm.toLowerCase()) ||
      scholarship.country.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCountry = filterCountry === 'All' || scholarship.country === filterCountry;
    const matchesStatus = filterStatus === 'All' || scholarship.status === filterStatus;
    const matchesZeroFee = !showZeroFeeOnly || scholarship.applicationFee === "€0";
    
    return matchesSearch && matchesCountry && matchesStatus && matchesZeroFee;
  });

  const updateStatus = (id, newStatus) => {
    setScholarships(scholarships.map(s => 
      s.id === id ? { ...s, status: newStatus } : s
    ));
  };

  const deleteScholarship = (id) => {
    setScholarships(scholarships.filter(s => s.id !== id));
  };

  const exportToCSV = () => {
    const headers = Object.keys(scholarships[0]).join(',');
    const rows = scholarships.map(s => Object.values(s).map(v => `"${v}"`).join(',')).join('\n');
    const csv = headers + '\n' + rows;
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'europe-no-application-fee-scholarships.csv';
    a.click();
  };

  const zeroFeeCount = scholarships.filter(s => s.applicationFee === "€0").length;
  const moiCount = scholarships.filter(s => s.moiAccepted).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            🎓 European Universities - NO APPLICATION FEE
          </h1>
          <p className="text-gray-600 mb-3">
            24 Universities accepting 2.5-2.6 GPA with €0 or very low application fees
          </p>
          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
            <div className="flex items-start">
              <DollarSign className="text-green-500 mr-3 mt-1" size={24} />
              <div>
                <p className="font-semibold text-green-800">{zeroFeeCount} universities with ZERO application fee!</p>
                <p className="text-sm text-green-700 mt-1">Plus {moiCount} accept MOI certificates instead of IELTS</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                value={filterCountry}
                onChange={(e) => setFilterCountry(e.target.value)}
              >
                {countries.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                {statuses.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-center px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={showZeroFeeOnly}
                  onChange={(e) => setShowZeroFeeOnly(e.target.checked)}
                  className="mr-2"
                />
                <span className="text-sm">€0 Fee Only</span>
              </label>
            </div>

            <button
              onClick={exportToCSV}
              className="flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download size={20} />
              Export CSV
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-sm text-gray-600 mb-1">Total Universities</div>
            <div className="text-3xl font-bold text-blue-600">{scholarships.length}</div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-sm text-gray-600 mb-1">Zero Application Fee</div>
            <div className="text-3xl font-bold text-green-600">{zeroFeeCount}</div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-sm text-gray-600 mb-1">MOI Accepted</div>
            <div className="text-3xl font-bold text-purple-600">{moiCount}</div>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-sm text-gray-600 mb-1">Countries</div>
            <div className="text-3xl font-bold text-orange-600">
              {new Set(scholarships.map(s => s.country)).size}
            </div>
          </div>
        </div>

        {/* Universities Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Country</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">University</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Min GPA</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">App Fee</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">MOI</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Deadline</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredScholarships.map((scholarship, idx) => (
                  <tr key={scholarship.id} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3 text-sm">
                      <span className="font-medium text-blue-600">{scholarship.country}</span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <div className="font-medium">{scholarship.university}</div>
                      <div className="text-xs text-gray-500 mt-1">{scholarship.notes}</div>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                        {scholarship.minGPA}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        scholarship.applicationFee === "€0" 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {scholarship.applicationFee}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {scholarship.moiAccepted ? (
                        <CheckCircle size={20} className="text-green-600" />
                      ) : (
                        <span className="text-xs text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm">{scholarship.deadline}</td>
                    <td className="px-4 py-3 text-sm">
                      <select
                        value={scholarship.status}
                        onChange={(e) => updateStatus(scholarship.id, e.target.value)}
                        className="text-xs px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
                      >
                        {statuses.slice(1).map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <a
                        href={scholarship.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-xs"
                      >
                        Visit
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Contact & Resources */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">🔗 Useful Resources & Links</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-purple-600 mb-2">Application Portals</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="https://www.uni-assist.de" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Uni-Assist (Germany)</a></li>
                <li><a href="https://www.campusfrance.org" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Campus France</a></li>
                <li><a href="https://stipendiumhungaricum.hu" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Stipendium Hungaricum</a></li>
                <li><a href="https://www.studyineurope.eu" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Study in Europe Portal</a></li>
              </ul>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-green-600 mb-2">Scholarship Databases</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="https://www.daad.de" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">DAAD Scholarship Database</a></li>
                <li><a href="https://ec.europa.eu/programmes/erasmus-plus" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Erasmus+ Programs</a></li>
                <li><a href="https://www.scholarshipportal.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Scholarship Portal</a></li>
              </ul>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-orange-600 mb-2">Visa Information</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="https://www.schengenvisainfo.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Schengen Visa Info</a></li>
                <li><a href="https://www.auswaertiges-amt.de" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">German Embassy</a></li>
                <li>Check your country's embassy websites for specific requirements</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Final Motivation */}
        <div className="mt-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-3">🎓 You Can Do This!</h2>
          <p className="text-lg mb-4">
            Your GPA is just one number. It doesn't define your intelligence, potential, or future success.
          </p>
          <p className="mb-4">
            Thousands of students with 2.5-2.6 GPA are currently studying in Europe on scholarships. 
            The difference? They applied strategically and didn't give up.
          </p>
          <div className="bg-white bg-opacity-20 rounded-lg p-4 inline-block">
            <p className="font-bold text-xl mb-2">📊 Your Success Formula:</p>
            <p className="text-sm">
              10-15 Applications × Strong SOP × Good Recommendations × Early Application = SUCCESS ✨
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipTracker;