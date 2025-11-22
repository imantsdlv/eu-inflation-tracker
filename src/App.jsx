import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, Cell 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, AlertCircle, 
  Globe, Calendar, ArrowUp, ArrowDown, Plus, X 
} from 'lucide-react';

// --- DATA PREPARATION ---
const rawData = [
  { name: "Euro area", oct24: 2.0, may25: 1.9, jun25: 2.0, jul25: 2.0, aug25: 2.0, sep25: 2.2, oct25: 2.1, monthly: 0.2, type: "aggregate" },
  { name: "EU", oct24: 2.3, may25: 2.2, jun25: 2.3, jul25: 2.4, aug25: 2.4, sep25: 2.6, oct25: 2.5, monthly: 0.2, type: "aggregate" },
  { name: "Belgium", oct24: 4.5, may25: 2.8, jun25: 2.9, jul25: 2.6, aug25: 2.6, sep25: 2.7, oct25: 2.5, monthly: 0.4, type: "country" },
  { name: "Bulgaria", oct24: 2.0, may25: 2.9, jun25: 3.1, jul25: 3.4, aug25: 3.5, sep25: 4.1, oct25: 3.8, monthly: 0.4, type: "country" },
  { name: "Czechia", oct24: 3.0, may25: 2.3, jun25: 2.8, jul25: 2.5, aug25: 2.4, sep25: 2.0, oct25: 2.3, monthly: 0.5, type: "country" },
  { name: "Denmark", oct24: 1.6, may25: 1.5, jun25: 1.8, jul25: 2.2, aug25: 1.9, sep25: 2.2, oct25: 2.1, monthly: 0.6, type: "country" },
  { name: "Germany", oct24: 2.4, may25: 2.1, jun25: 2.0, jul25: 1.8, aug25: 2.1, sep25: 2.4, oct25: 2.3, monthly: 0.3, type: "country" },
  { name: "Estonia", oct24: 4.5, may25: 4.6, jun25: 5.2, jul25: 5.6, aug25: 6.2, sep25: 5.3, oct25: 4.5, monthly: 0.1, type: "country" },
  { name: "Ireland", oct24: 0.1, may25: 1.4, jun25: 1.6, jul25: 1.6, aug25: 1.9, sep25: 2.7, oct25: 2.8, monthly: 0.4, type: "country" },
  { name: "Greece", oct24: 3.1, may25: 3.3, jun25: 3.6, jul25: 3.7, aug25: 3.1, sep25: 1.8, oct25: 1.6, monthly: -0.1, type: "country" },
  { name: "Spain", oct24: 1.8, may25: 2.0, jun25: 2.3, jul25: 2.7, aug25: 2.7, sep25: 3.0, oct25: 3.2, monthly: 0.5, type: "country" },
  { name: "France", oct24: 1.6, may25: 0.6, jun25: 0.9, jul25: 0.9, aug25: 0.8, sep25: 1.1, oct25: 0.8, monthly: 0.1, type: "country" },
  { name: "Croatia", oct24: 3.6, may25: 4.3, jun25: 4.4, jul25: 4.5, aug25: 4.6, sep25: 4.6, oct25: 4.0, monthly: 0.2, type: "country" },
  { name: "Italy", oct24: 1.0, may25: 1.7, jun25: 1.8, jul25: 1.7, aug25: 1.6, sep25: 1.8, oct25: 1.3, monthly: -0.2, type: "country" },
  { name: "Cyprus", oct24: 1.6, may25: 0.4, jun25: 0.5, jul25: 0.1, aug25: 0.0, sep25: 0.0, oct25: 0.2, monthly: 0.1, type: "country" },
  { name: "Latvia", oct24: 2.1, may25: 3.7, jun25: 3.9, jul25: 3.9, aug25: 4.2, sep25: 4.2, oct25: 4.3, monthly: 0.3, type: "country" },
  { name: "Lithuania", oct24: 0.1, may25: 3.0, jun25: 3.2, jul25: 3.4, aug25: 3.6, sep25: 3.7, oct25: 3.7, monthly: 0.1, type: "country" },
  { name: "Luxembourg", oct24: 0.9, may25: 2.1, jun25: 2.4, jul25: 2.6, aug25: 2.8, sep25: 3.1, oct25: 3.0, monthly: -0.1, type: "country" },
  { name: "Hungary", oct24: 3.4, may25: 4.5, jun25: 4.6, jul25: 4.2, aug25: 4.2, sep25: 4.3, oct25: 4.2, monthly: 0.0, type: "country" },
  { name: "Malta", oct24: 2.4, may25: 2.7, jun25: 2.5, jul25: 2.5, aug25: 2.7, sep25: 2.4, oct25: 2.5, monthly: -0.9, type: "country" },
  { name: "Netherlands", oct24: 3.3, may25: 2.9, jun25: 2.8, jul25: 2.5, aug25: 2.4, sep25: 3.0, oct25: 3.0, monthly: 0.6, type: "country" },
  { name: "Austria", oct24: 1.8, may25: 3.0, jun25: 3.2, jul25: 3.7, aug25: 4.1, sep25: 3.9, oct25: 4.0, monthly: 0.5, type: "country" },
  { name: "Poland", oct24: 4.2, may25: 3.5, jun25: 3.4, jul25: 2.9, aug25: 2.7, sep25: 2.9, oct25: 2.9, monthly: 0.3, type: "country" },
  { name: "Portugal", oct24: 2.6, may25: 1.7, jun25: 2.1, jul25: 2.5, aug25: 2.5, sep25: 1.9, oct25: 2.0, monthly: -0.3, type: "country" },
  { name: "Romania", oct24: 5.0, may25: 5.4, jun25: 5.8, jul25: 6.6, aug25: 8.5, sep25: 8.6, oct25: 8.4, monthly: 0.5, type: "country" },
  { name: "Slovenia", oct24: 0.0, may25: 1.9, jun25: 2.5, jul25: 2.9, aug25: 3.0, sep25: 2.7, oct25: 3.1, monthly: 0.1, type: "country" },
  { name: "Slovakia", oct24: 3.5, may25: 4.3, jun25: 4.6, jul25: 4.6, aug25: 4.4, sep25: 4.6, oct25: 3.9, monthly: 0.1, type: "country" },
  { name: "Finland", oct24: 1.5, may25: 2.0, jun25: 1.9, jul25: 1.9, aug25: 2.2, sep25: 2.2, oct25: 1.4, monthly: -0.1, type: "country" },
  { name: "Sweden", oct24: 1.6, may25: 2.3, jun25: 2.9, jul25: 3.1, aug25: 3.4, sep25: 3.2, oct25: 3.1, monthly: 0.4, type: "country" },
  { name: "Iceland", oct24: 3.7, may25: 3.5, jun25: 3.9, jul25: 3.7, aug25: 3.7, sep25: 4.3, oct25: 3.9, monthly: -0.5, type: "country" },
  { name: "Norway", oct24: 2.2, may25: 2.7, jun25: 2.7, jul25: 3.1, aug25: 3.5, sep25: 3.6, oct25: 3.0, monthly: 0.1, type: "country" },
  { name: "Switzerland", oct24: 0.7, may25: -0.2, jun25: 0.2, jul25: 0.1, aug25: 0.0, sep25: 0.0, oct25: 0.1, monthly: 0.0, type: "country" },
];

const sectorData = [
  { name: 'Services', value: 1.54, fill: '#0ea5e9' },
  { name: 'Food, Alcohol & Tobacco', value: 0.48, fill: '#22c55e' },
  { name: 'Non-energy Industrial Goods', value: 0.16, fill: '#eab308' },
  { name: 'Energy', value: -0.08, fill: '#ef4444' },
];

const PALETTE = [
  '#2563eb', // Blue
  '#dc2626', // Red
  '#16a34a', // Green
  '#d97706', // Amber
  '#7c3aed', // Violet
  '#db2777', // Pink
  '#0891b2', // Cyan
];

const App = () => {
  const [selectedCountries, setSelectedCountries] = useState(["Euro area", "Latvia"]);
  const [sortOrder, setSortOrder] = useState("desc"); // 'asc' or 'desc'

  // Handle Multi-Select Logic
  const addCountry = (e) => {
    const country = e.target.value;
    if (country && !selectedCountries.includes(country)) {
      if (selectedCountries.length >= 5) {
        alert("You can compare up to 5 countries at a time.");
        return;
      }
      setSelectedCountries([...selectedCountries, country]);
    }
    // Reset select to default
    e.target.value = ""; 
  };

  const removeCountry = (countryToRemove) => {
    if (selectedCountries.length > 1) {
      setSelectedCountries(selectedCountries.filter(c => c !== countryToRemove));
    }
  };

  // Filter out only countries for the bar chart
  const countriesOnly = useMemo(() => {
    const data = rawData.filter(d => d.type === "country");
    return data.sort((a, b) => {
      return sortOrder === "desc" 
        ? b.oct25 - a.oct25 
        : a.oct25 - b.oct25;
    });
  }, [sortOrder]);

  // Prepare data for Multi-Line chart
  const lineChartData = useMemo(() => {
    const months = [
      { key: 'oct24', label: 'Oct 24' },
      { key: 'may25', label: 'May 25' },
      { key: 'jun25', label: 'Jun 25' },
      { key: 'jul25', label: 'Jul 25' },
      { key: 'aug25', label: 'Aug 25' },
      { key: 'sep25', label: 'Sep 25' },
      { key: 'oct25', label: 'Oct 25' },
    ];

    return months.map(m => {
      const dataPoint = { month: m.label };
      selectedCountries.forEach(countryName => {
        const countryData = rawData.find(d => d.name === countryName);
        if (countryData) {
          dataPoint[countryName] = countryData[m.key];
        }
      });
      return dataPoint;
    });
  }, [selectedCountries]);

  const getInflationColor = (rate) => {
    if (rate >= 4) return "#dc2626"; // Red
    if (rate >= 2.5) return "#f97316"; // Orange
    if (rate >= 1) return "#22c55e"; // Green
    if (rate < 1) return "#3b82f6"; // Blue (Low/Deflation risk)
    return "#64748b";
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      {/* Header Section */}
      <header className="mb-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-2 text-blue-700 font-semibold">
            <Globe size={20} />
            <span className="uppercase tracking-wider text-sm">Eurostat Data Visualization</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            EU Annual Inflation Report <span className="text-blue-600">October 2025</span>
          </h1>
          <p className="text-slate-600 max-w-3xl text-lg">
            Annual inflation in the Euro area stands at 2.1%, down from 2.2% in September. 
            Across the broader EU, inflation is at 2.5%.
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* TOP KPI CARDS */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-500 uppercase mb-1">Euro Area</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-blue-700">2.1%</span>
              <span className="text-sm text-green-600 flex items-center font-medium">
                <TrendingDown size={14} className="mr-1" /> 0.1%
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-2">vs Sep 2025 (2.2%)</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-sm font-semibold text-slate-500 uppercase mb-1">EU Total</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-indigo-700">2.5%</span>
              <span className="text-sm text-green-600 flex items-center font-medium">
                <TrendingDown size={14} className="mr-1" /> 0.1%
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-2">vs Sep 2025 (2.6%)</p>
          </div>
          
          {/* Sector Breakdown */}
          <div className="col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <AlertCircle size={16} /> Inflation Contributors (pp)
             </h3>
             <div className="h-40">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart layout="vertical" data={sectorData} margin={{top: 0, left: 30, right: 30, bottom: 0}}>
                   <XAxis type="number" hide />
                   <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 10}} interval={0} />
                   <Tooltip 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                    formatter={(value) => [`${value} pp`, 'Contribution']}
                   />
                   <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                     {sectorData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={entry.fill} />
                     ))}
                   </Bar>
                 </BarChart>
               </ResponsiveContainer>
             </div>
          </div>
        </div>

        {/* TREND LINE CHART & COMPARISON TOOL */}
        <div className="lg:col-span-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
          <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Calendar size={20} className="text-blue-600"/> 
              12-Month Trend Comparison
            </h2>
            
            {/* Comparison Adder Dropdown */}
            <div className="relative">
              <div className="flex items-center gap-2">
                <Plus size={16} className="text-slate-400"/>
                <select 
                  className="bg-slate-50 border border-slate-300 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-48 p-2.5"
                  onChange={addCountry}
                  value=""
                >
                  <option value="" disabled>Compare country...</option>
                  {rawData.map(c => (
                    <option 
                      key={c.name} 
                      value={c.name} 
                      disabled={selectedCountries.includes(c.name)}
                    >
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          
          {/* Chart Area */}
          <div className="flex-grow min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineChartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} unit="%" />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                  itemStyle={{fontWeight: 600}}
                />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}}/>
                {selectedCountries.map((country, index) => (
                  <Line 
                    key={country}
                    type="monotone" 
                    dataKey={country} 
                    stroke={PALETTE[index % PALETTE.length]} 
                    strokeWidth={3} 
                    dot={{r: 4, fill: PALETTE[index % PALETTE.length], strokeWidth: 2, stroke: '#fff'}} 
                    activeDot={{r: 6}} 
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Dynamic Stat Cards (The Solution to the text problem) */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-slate-500 uppercase mb-3">Selected Comparisons</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3">
              {selectedCountries.map((country, index) => {
                const data = rawData.find(c => c.name === country);
                const color = PALETTE[index % PALETTE.length];
                const trend = (data.oct25 - data.oct24).toFixed(1);
                
                return (
                  <div key={country} className="bg-slate-50 p-3 rounded-lg border border-slate-200 relative group">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-bold text-sm text-slate-700 flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{backgroundColor: color}}></div>
                        {country}
                      </span>
                      <button 
                        onClick={() => removeCountry(country)}
                        className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="flex items-end gap-2">
                      <span className="text-2xl font-bold text-slate-800">{data.oct25}%</span>
                      <span className={`text-xs font-medium mb-1 ${trend > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {trend > 0 ? '▲' : '▼'} {Math.abs(trend)}% (1Y)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-slate-400 mt-2 italic text-right">
              Showing Oct 2025 rate and 1-year change (since Oct 2024).
            </p>
          </div>
        </div>

        {/* RANKING BAR CHART */}
        <div className="lg:col-span-12 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp size={20} className="text-blue-600"/>
              Country Rankings (Oct 2025)
            </h2>
            <button 
              onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
              className="text-sm font-medium text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-lg transition-colors flex items-center gap-1"
            >
              {sortOrder === 'desc' ? 'Highest First' : 'Lowest First'}
              {sortOrder === 'desc' ? <ArrowDown size={16}/> : <ArrowUp size={16}/>}
            </button>
          </div>

          <div className="h-80 w-full overflow-x-auto">
            <div className="min-w-[800px] h-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={countriesOnly} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    interval={0}
                    angle={-45}
                    textAnchor="end"
                    height={70}
                    tick={{fill: '#64748b', fontSize: 11}} 
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f1f5f9'}}
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                  />
                  <Bar dataKey="oct25" name="Inflation Rate (%)" radius={[4, 4, 0, 0]}>
                    {countriesOnly.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={getInflationColor(entry.oct25)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 mt-4 justify-center text-xs text-slate-600">
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-600 rounded-full"></div> High ({'>'}4%)</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-orange-500 rounded-full"></div> Elevated (2.5% - 4%)</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded-full"></div> Target Range (1% - 2.5%)</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded-full"></div> Low ({'<'}1%)</div>
          </div>
        </div>

        {/* DATA TABLE */}
        <div className="lg:col-span-12 bg-white p-6 rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Detailed Data Table</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-600">
              <thead className="text-xs text-slate-700 uppercase bg-slate-100">
                <tr>
                  <th className="px-4 py-3 rounded-tl-lg">Country / Area</th>
                  <th className="px-4 py-3 text-right">Oct 24</th>
                  <th className="px-4 py-3 text-right hidden md:table-cell">May 25</th>
                  <th className="px-4 py-3 text-right hidden md:table-cell">Aug 25</th>
                  <th className="px-4 py-3 text-right">Sep 25</th>
                  <th className="px-4 py-3 text-right font-bold text-blue-700 bg-blue-50">Oct 25</th>
                  <th className="px-4 py-3 text-right rounded-tr-lg">Monthly Change</th>
                </tr>
              </thead>
              <tbody>
                {rawData.map((row, i) => (
                  <tr key={row.name} className={`border-b border-slate-100 hover:bg-slate-50 ${row.type === 'aggregate' ? 'bg-slate-50 font-semibold' : ''}`}>
                    <td className="px-4 py-3 font-medium text-slate-900">{row.name}</td>
                    <td className="px-4 py-3 text-right">{row.oct24}%</td>
                    <td className="px-4 py-3 text-right hidden md:table-cell">{row.may25}%</td>
                    <td className="px-4 py-3 text-right hidden md:table-cell">{row.aug25}%</td>
                    <td className="px-4 py-3 text-right">{row.sep25}%</td>
                    <td className="px-4 py-3 text-right font-bold text-blue-700 bg-blue-50/50">{row.oct25}%</td>
                    <td className={`px-4 py-3 text-right ${row.monthly < 0 ? 'text-green-600' : 'text-slate-600'}`}>
                      {row.monthly > 0 ? '+' : ''}{row.monthly}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;