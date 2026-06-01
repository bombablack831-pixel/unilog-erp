import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "../../components/Button";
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

// Reusable card wrapper
const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-lg p-4 shadow-[0_1px_3px_rgba(0,0,0,0.1)] ${className}`}>
    {children}
  </div>
);

// Card title row
const CardTitle = ({ children }) => (
  <div className="flex justify-between items-center font-semibold text-sm text-gray-900 mb-4">
    {children}
  </div>
);

// Small secondary button
const SmBtn = ({ children, style, onClick, className = '' }) => (
  <button
    onClick={onClick}
    style={style}
    className={`border border-gray-300 bg-[#f8fafc] text-gray-900 px-2 py-1 text-xs rounded-full cursor-pointer hover:bg-gray-200 ${className}`}
  >
    {children}
  </button>
);

const LeadDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const leadInfo = location.state || {
    lead: 'Dr. Priya Sharma',
    company: 'Sharma Skin Clinic, Ahmedabad',
    source: 'Field visit',
    stage: 'Demo',
    assigned: 'AP Arjun Patel',
  };
  const [doctor, clinic] = leadInfo.company.split(', ');

  return (
    <div className="bg-white border border-gray-200 rounded-[18px] p-5 shadow-[0_10px_28px_rgba(15,23,42,0.05)] grid gap-4">

      {/* Back Button Row */}
      <div>
        <Button className=" border border-gray-300 rounded-[5px] bg-[#5a3278] text-white" variant="primary" onClick={() => navigate(-1)}>Back</Button>
      </div>

      {/* Top Bar */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2.5">
          <div>
            <div className="font-semibold text-lg text-gray-900">{leadInfo.lead}</div>
            <div className="text-xs text-gray-400">{leadInfo.company}</div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="border border-gray-300 bg-[#f8fafc] text-gray-900 px-[18px] py-[10px] rounded-full cursor-pointer text-sm hover:bg-gray-200">
            Schedule demo ↗
          </button>
          <button className="border border-gray-300 bg-[#f8fafc] text-gray-900 px-[18px] py-[10px] rounded-full cursor-pointer text-sm hover:bg-gray-200">
            Add task
          </button>
          <button className="border-none bg-[#5a3278] text-white px-[18px] py-[10px] rounded-full cursor-pointer text-sm shadow-[0_12px_24px_rgba(67,56,202,0.18)] hover:opacity-95">
            Convert to customer ↗
          </button>
        </div>
      </div>

      {/* Stage Tracker */}
      <div className="flex justify-between items-start relative mb-4">
        {[
          { label: 'New', num: '✓', done: true, current: false },
          { label: 'Contacted', num: '✓', done: true, current: false },
          { label: 'Demo', num: '3', done: false, current: true },
          { label: 'Negotiation', num: '4', done: false, current: false },
          { label: 'Won', num: '5', done: false, current: false },
        ].map((step, i) => (
          <div key={step.label} className="flex-1 flex flex-col items-center relative text-center">
            {/* Connector line */}
            <div className="relative w-full flex justify-center">
              {i > 0 && (
                <div
                  className={`absolute top-1/2 left-0 w-1/2 h-0.5 z-[1] ${step.done || step.current ? 'bg-[#C3DFB2]' : 'bg-gray-300'}`}
                  style={{ transform: 'translateY(-50%)' }}
                />
              )}
              {i < 4 && (
                <div
                  className={`absolute top-1/2 right-0 w-1/2 h-0.5 z-[1] ${step.done ? 'bg-[#C3DFB2]' : 'bg-gray-300'}`}
                  style={{ transform: 'translateY(-50%)' }}
                />
              )}
              {/* Dot */}
              <div
                className={`relative z-[2] w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium border-2 border-white
                  ${step.done ? 'bg-[#E2F2D5] text-[#3B6D11]' :
                    step.current ? 'bg-[#EEEDFE] text-[#5a3278] border-[#534AB7]' :
                      'bg-gray-100 text-gray-400'}`}
              >
                {step.num}
              </div>
            </div>
            <div className="mt-2 text-xs font-medium text-gray-500">{step.label}</div>
          </div>
        ))}
      </div>

      {/* Main Detail Grid */}
      <div className="grid gap-6" style={{ gridTemplateColumns: '2fr 1fr' }}>

        {/* Left Column */}
        <div className="flex flex-col gap-3">

          {/* Lead Information */}
          <Card>
            <CardTitle>
              Lead information
              <SmBtn>Edit</SmBtn>
            </CardTitle>
            {[
              { label: 'Doctor / clinic', val: `${leadInfo.lead}, ${doctor || leadInfo.company}` },
              { label: 'Location', val: clinic || leadInfo.company },
              { label: 'Phone', val: '+91 98765 43210' },
              { label: 'Product interest', val: 'HydraFacial MD + HIFU' },
              { label: 'Source', val: `${leadInfo.source} — ${leadInfo.assigned.replace(/^\w+\s+/, '')}` },
              { label: 'Assigned to', val: leadInfo.assigned.replace(/^\w+\s+/, '') },
            ].map((row, i, arr) => (
              <div
                key={row.label}
                className={`flex justify-between py-2 text-[13px] ${i < arr.length - 1 ? 'border-b border-gray-200' : ''}`}
              >
                <span className="text-gray-500">{row.label}</span>
                <span className="font-medium text-gray-900 text-right">{row.val}</span>
              </div>
            ))}
            {/* Stage row */}
            <div className="flex justify-between py-2 text-[13px]">
              <span className="text-gray-500">Stage</span>
              <span className={stageBadgeClass(leadInfo.stage)}>{leadInfo.stage}</span>
            </div>
          </Card>

          {/* Tasks */}
          <Card>
            <CardTitle>
              Tasks
              <SmBtn>Add task</SmBtn>
            </CardTitle>

            {/* Task 1 — Done */}
            <div className="flex gap-3 py-3 border-b border-gray-200">
              <div className="w-4 h-4 rounded flex items-center justify-center mt-0.5 bg-[#E2F2D5] border-[#E2F2D5] text-[#3B6D11] border text-[10px] font-bold flex-shrink-0">✓</div>
              <div className="flex-1">
                <div className="text-[13px] font-medium text-gray-900 mb-1">Initial phone call</div>
                <div className="flex flex-wrap gap-3 text-[11px] text-gray-400">
                  <span>Arjun Patel</span><span>18 min</span><span>May 19</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#E2F2D5] text-[#3B6D11] font-medium">Done</span>
                </div>
              </div>
            </div>

            {/* Task 2 — Done */}
            <div className="flex gap-3 py-3 border-b border-gray-200">
              <div className="w-4 h-4 rounded flex items-center justify-center mt-0.5 bg-[#E2F2D5] border-[#E2F2D5] text-[#3B6D11] border text-[10px] font-bold flex-shrink-0">✓</div>
              <div className="flex-1">
                <div className="text-[13px] font-medium text-gray-900 mb-1">Clinic visit — product walkthrough</div>
                <div className="flex flex-wrap gap-3 text-[11px] text-gray-400">
                  <span>Arjun Patel</span><span>45 min</span><span>GPS logged</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#E2F2D5] text-[#3B6D11] font-medium">Done</span>
                </div>
              </div>
            </div>

            {/* Task 3 — Scheduled */}
            <div className="flex gap-3 py-3 border-b border-gray-200">
              <div className="w-4 h-4 rounded flex items-center justify-center mt-0.5 border text-[10px] flex-shrink-0" style={{ borderColor: '#534AB7', background: '#EEEDFE', color: '#534AB7' }}>•</div>
              <div className="flex-1">
                <div className="text-[13px] font-medium text-gray-900 mb-1">HydraFacial MD demo — machine to be taken</div>
                <div className="flex flex-wrap gap-3 text-[11px] text-gray-400">
                  <span>Arjun Patel</span><span>Sneha Mehta (joint)</span><span>Jun 2, 11am</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#FDE8CF] text-[#A85300] font-medium">Scheduled</span>
                </div>
              </div>
            </div>

            {/* Task 4 — Pending */}
            <div className="flex gap-3 py-3">
              <div className="w-4 h-4 rounded flex items-center justify-center mt-0.5 border border-gray-300 flex-shrink-0"></div>
              <div className="flex-1">
                <div className="text-[13px] font-medium text-gray-900 mb-1">Send follow-up quotation</div>
                <div className="flex flex-wrap gap-3 text-[11px] text-gray-400">
                  <span>Arjun Patel</span><span>Jun 5</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#FDE8CF] text-[#A85300] font-medium">Pending</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Cost Tracker */}
          <Card>
            <CardTitle>Cost &amp; time tracker</CardTitle>
            {[
              { label: 'Travel — Arjun Patel (May 19)', val: '₹640' },
              { label: 'Travel — Arjun Patel (May 21)', val: '₹890' },
              { label: 'Call time — 18 min', val: '₹270' },
              { label: 'Meeting time — 45 min', val: '₹1,125' },
            ].map((row) => (
              <div key={row.label} className="flex justify-between py-1.5 text-[13px] text-gray-500">
                <span>{row.label}</span>
                <span className="font-medium">{row.val}</span>
              </div>
            ))}
            <div className="flex justify-between py-1.5 text-[13px] border-t border-gray-200 mt-1 pt-2">
              <span className="font-medium text-gray-900">Total lead cost</span>
              <span className="font-medium text-[#534AB7]">₹2,925</span>
            </div>
            <div className="mt-2.5">
              <SmBtn>See full breakdown ↗</SmBtn>
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-3">

          {/* Incentives */}
          <Card>
            <CardTitle>Incentives</CardTitle>
            {[
              { initials: 'AP', name: 'Arjun Patel', incentive: '₹2,000' },
              { initials: 'SM', name: 'Sneha Mehta', incentive: '₹800' },
            ].map((person, i, arr) => (
              <div key={person.name} className={`flex items-center gap-2.5 py-2 ${i < arr.length - 1 ? 'border-b border-gray-200' : ''}`}>
                <div className="w-6 h-6 rounded-full bg-[#EEEDFE] text-[#534AB7] flex items-center justify-center text-[10px] font-semibold flex-shrink-0">
                  {person.initials}
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-medium">{person.name}</div>
                  <div className="text-[11px] text-gray-400">On conversion: {person.incentive}</div>
                </div>
                <span className="bg-[#EEEDFE] text-[#534AB7] text-[11px] px-1.5 py-0.5 rounded">Set</span>
              </div>
            ))}
            <button className="w-full border border-gray-300 bg-[#f8fafc] text-gray-900 py-2 rounded-full cursor-pointer text-sm hover:bg-gray-200 mt-2">
              Add incentive
            </button>
          </Card>

          {/* Activity Timeline */}
          <Card>
            <CardTitle>Activity timeline</CardTitle>
            {[
              { action: 'Call recording uploaded + AI summary', time: 'May 19 · Arjun Patel', color: '#8882D3' },
              { action: 'Stage changed → Demo', time: 'May 21 · Admin', color: '#8882D3' },
              { action: 'Clinic visit logged · GPS captured', time: 'May 21 · Arjun Patel · 45 min', color: '#8882D3' },
              { action: 'Demo scheduled with HydraFacial MD', time: 'May 22 · Arjun Patel', color: '#3B6D11' },
              { action: 'Incentive assigned to Arjun Patel', time: 'May 22 · Admin', color: '#534AB7' },
            ].map((item, i, arr) => (
              <div key={i} className={`flex gap-3 relative pb-4 ${i < arr.length - 1 ? 'before:content-[\'\'] before:absolute before:left-[3px] before:top-3 before:bottom-0 before:w-px before:bg-gray-200' : ''}`}>
                <div className="w-[7px] h-[7px] rounded-full mt-1.5 relative z-[1] flex-shrink-0" style={{ backgroundColor: item.color }} />
                <div className="flex-1">
                  <div className="text-[13px] text-gray-900">{item.action}</div>
                  <div className="text-[11px] text-gray-400 mt-0.5">{item.time}</div>
                </div>
              </div>
            ))}
            <button className="w-full border border-gray-300 bg-[#f8fafc] text-gray-900 py-2 rounded-full cursor-pointer text-sm hover:bg-gray-200 mt-1">
              Full log ↗
            </button>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardTitle>Quick actions</CardTitle>
            <div className="grid grid-cols-2 gap-2">
              {['WhatsApp', 'Log call', 'Add task', 'Quotation ↗'].map((action) => (
                <button
                  key={action}
                  className="border border-gray-300 bg-[#f8fafc] text-gray-900 py-2.5 rounded-full cursor-pointer text-sm hover:bg-gray-200 text-center"
                >
                  {action}
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LeadDetail;
