import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";

const stageTabs = [
  { label: 'All', count: 47, active: true },
  { label: 'New', count: 12 },
  { label: 'Contacted', count: 9 },
  { label: 'Demo', count: 7 },
  { label: 'Negotiation', count: 8 },
  { label: 'Won', count: 6 },
  { label: 'Lost', count: 3 },
  { label: 'Not interested', count: 2 },
];

const summaryCards = [
  { title: 'Total pipeline value', value: '₹18.4L', subtitle: '47 active leads', icon: '📊' },
  { title: 'Avg.time to close', value: '14 days', subtitle: 'last 30 days', icon: '⏱️'},
  { title: 'Conversion rate', value: '28%', subtitle: 'leads → won', icon: '📈'  },
  { title: 'Total spend on leads', value: '₹2.1L', subtitle: 'travel + time cost', icon: '💰'},
];

const leadRows = [
  { lead: 'Dr. Priya Sharma', company: 'Sharma Skin Clinic, Ahmedabad', source: 'Field visit', stage: 'Demo', assigned: 'AP Arjun Patel', task: 'Demo — Jun 2', cost: '₹4,200', created: 'May 18' },
  { lead: 'Dr. Karan Mehta', company: 'Mehta Dermatology, Surat', source: 'WhatsApp', stage: 'Negotiation', assigned: 'SM Sneha Mehta', task: 'Follow-up call', cost: '₹6,800', created: 'May 12' },
  { lead: 'Dr. Anita Desai', company: 'Glow Skin Clinic, Baroda', source: 'Referral', stage: 'New', assigned: 'RS Rohit Shah', task: 'Intro call overdue', cost: '₹0', created: 'May 20' },
  { lead: 'Dr. Vikas Joshi', company: 'Joshi Aesthetics, Rajkot', source: 'Cold call', stage: 'Won', assigned: 'AP Arjun Patel', task: 'Quotation sent', cost: '₹9,500', created: 'Apr 28' },
  { lead: 'Dr. Ritu Patel', company: 'Patel Skin Centre, Gandhinagar', source: 'Website', stage: 'Contacted', assigned: 'SM Sneha Mehta', task: 'Meeting — Jun 4', cost: '₹1,100', created: 'May 15' },
];

const sourceOptions = ['All sources', 'Field visit', 'WhatsApp', 'Referral', 'Website', 'Cold call'];
const employeeOptions = ['All employees', 'Arjun Patel', 'Sneha Mehta', 'Rohit Shah'];
const timeOptions = ['All time', 'Today', 'This week', 'This month'];

// Stage badge Tailwind classes
const stageBadgeClass = (stage) => {
  const base = 'inline-flex px-[10px] py-[6px] rounded-full text-[13px] font-bold';
  if (stage === 'Won') return `${base} bg-[#dcfce7] text-[#166534]`;
  if (stage === 'Lost') return `${base} bg-[#fee2e2] text-[#991b1b]`;
  if (stage === 'Demo') return `${base} bg-[#ede9fe] text-[#5b21b6]`;
  if (stage === 'Negotiation') return `${base} bg-[#fef3c7] text-[#92400e]`;
  if (stage === 'Contacted') return `${base} bg-[#e0f2fe] text-[#0369a1]`;
  if (stage === 'New') return `${base} bg-[#eff6ff] text-[#5a3278]`;
  return `${base} bg-[#e2e8f0] text-[#334155]`;
};

const LeadPipeline = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [source, setSource] = useState(sourceOptions[0]);
  const [employee, setEmployee] = useState(employeeOptions[0]);
  const [timeframe, setTimeframe] = useState(timeOptions[0]);

  return (
    <div className="bg-white border border-gray-200 rounded-[18px] p-6 shadow-[0_10px_28px_rgba(15,23,42,0.05)] grid gap-6">

      {/* Page Header */}
      <div className="flex items-start justify-between gap-5 flex-wrap">
        <div>
          <h1 className="m-0 text-[32px] font-bold text-gray-900">Lead pipeline</h1>
          <p className="mt-2 text-gray-500 max-w-[520px]">
            Track leads and pipeline health in one place with quick filters, metrics, and list view.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {/* <Button variant="secondary" size="md">
            Kanban view ↗
          </Button> */}
          <Button variant="primary" onClick={() => navigate('/')}> Kanban view ↗</Button>
          {/* <Button variant="secondary" size="md">
            Export
          </Button> */}
          <Button className=" rounded-sm bg-[#f8fafc] text-black border border-gray-30" variant="primary" onClick={() => navigate('/')}> Export</Button>
          {/* <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/add-lead-form')}
          >
            Add lead
          </Button> */}
          <Button  variant="primary" className=" bg-[#5a3278] text-white rounded-sm" onClick={() => navigate('/add-lead-form')}> Add lead</Button>
        </div>
      </div>

      {/* Stage Tabs */}
      <div className="flex flex-nowrap overflow-x-auto gap-3 pb-2">
        {stageTabs.map((tab) => (
          <button
            key={tab.label}
            className={`bg-white border border-gray-200 rounded-xl px-[10px] py-3 flex flex-col items-center justify-center gap-0.5 text-center cursor-pointer transition-[background,border-color] duration-150 flex-[1_0_auto] min-w-[90px] hover:bg-[#b5a6b5] ${tab.active ? 'border-[#5a3278]' : ''}`}
          >
            <span className="text-xl font-semibold text-gray-900">{tab.count}</span>
            <small className="text-xs text-gray-500 font-medium">{tab.label}</small>
          </button>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        {summaryCards.map((card) => (
          <div key={card.title} className="border border-gray-300  rounded-[10px] p-5 grid gap-2 relative">
            <div className="absolute top-3 right-5 h-10 rounded-lg flex items-center justify-center text-xl " style={{ backgroundColor: card.iconColor + '20' }}>
              {card.icon}
            </div>
            <div>
              <span className="text-xs font-bold  text-gray-500 tracking-[0.12em] ">{card.title}</span>
            </div>
            <div className="text-[28px] font-bold text-gray-900">{card.value}</div>
            <div className="text-sm text-gray-500">{card.subtitle}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="grid gap-4 items-end max-[950px]:grid-cols-1" style={{ gridTemplateColumns: '1.6fr repeat(3, 1fr)' }}>
        <label className="grid gap-2">
          <span className="sr-only">Search leads</span>
          <input
            type="search"
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-[14px] py-3 border border-gray-300 rounded-[14px] bg-white text-gray-900 outline-none focus:ring-2 focus:ring-[#5a3278]/30"
          />
        </label>
        <label className="grid gap-2">
          <span className="sr-only">Source</span>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="w-full px-[14px] py-3 border border-gray-300 rounded-[14px] bg-white text-gray-900 outline-none focus:ring-2 focus:ring-[#5a3278]/30"
          >
            {sourceOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2">
          <span className="sr-only">Assigned employee</span>
          <select
            value={employee}
            onChange={(e) => setEmployee(e.target.value)}
            className="w-full px-[14px] py-3 border border-gray-300 rounded-[14px] bg-white text-gray-900 outline-none focus:ring-2 focus:ring-[#5a3278]/30"
          >
            {employeeOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2">
          <span className="sr-only">Timeframe</span>
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="w-full px-[14px] py-3 border border-gray-300 rounded-[14px] bg-white text-gray-900 outline-none focus:ring-2 focus:ring-[#5a3278]/30"
          >
            {timeOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[900px] max-[720px]:min-w-[650px]">
          <thead>
            <tr>
              {['Lead', 'Source', 'Stage', 'Assigned to', 'Next task', 'Cost spent', 'Created', ''].map((col) => (
                <th
                  key={col}
                  className="px-[14px] py-4 text-left border-b border-gray-200 text-gray-500 text-[13px] uppercase tracking-[0.14em] font-semibold"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leadRows.map((row) => (
              <tr
                key={row.lead}
                onClick={() => navigate('/lead-detail', { state: row })}
                className="cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <td className="px-[14px] py-4 border-b border-gray-200">
                  <div className="grid gap-1">
                    <strong className="block text-gray-900">{row.lead}</strong>
                    <span className="text-gray-500 text-[13px]">{row.company}</span>
                  </div>
                </td>
                <td className="px-[14px] py-4 border-b border-gray-200">
                  <span className="inline-flex px-[10px] py-[6px] bg-[#eef2ff] text-[#5a3278] rounded-full text-[13px] font-semibold">
                    {row.source}
                  </span>
                </td>
                <td className="px-[14px] py-4 border-b border-gray-200">
                  <span className={stageBadgeClass(row.stage)}>{row.stage}</span>
                </td>
                <td className="px-[14px] py-4 border-b border-gray-200">
                  <div className="grid gap-1">
                    <span className="text-gray-500 text-xs">{row.assigned.split(' ')[0]}</span>
                    <strong>{row.assigned.replace(row.assigned.split(' ')[0] + ' ', '')}</strong>
                  </div>
                </td>
                <td className="px-[14px] py-4 border-b border-gray-200 text-gray-700">{row.task}</td>
                <td className="px-[14px] py-4 border-b border-gray-200 text-gray-700">{row.cost}</td>
                <td className="px-[14px] py-4 border-b border-gray-200 text-gray-700">{row.created}</td>
                <td className="px-[14px] py-4 border-b border-gray-200">
                  <Button variant="icon" aria-label="More actions">
                    ...
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeadPipeline;
