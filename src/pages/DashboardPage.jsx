import React, { useContext } from 'react';
import { SimulationContext } from '../context/SimulationContext';
import { XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, CartesianGrid } from 'recharts';
import { Heart, Wind, AlertTriangle, Activity, Clock, Terminal } from 'lucide-react';
import CircularProgress from '../components/CircularProgress';

const MiniFatigueGraph = ({ title, data, dataKey, color, value }) => (
  <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', borderLeft: `3px solid ${color}`, paddingLeft: '15px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ color: 'var(--text-muted)', fontFamily: 'Space Mono', fontSize: '0.85rem', fontWeight: '700' }}>{title}</span>
      <span className="retro-heading" style={{ color: color, fontSize: '1.1rem', fontWeight: 'bold' }}>{value}%</span>
    </div>
    <div style={{ height: '70px', width: '100%', backgroundColor: 'rgba(0,0,0,0.02)', borderRadius: '4px', overflow: 'hidden' }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`color${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.4}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <YAxis domain={[0, 100]} hide />
          <Area type="monotone" dataKey={dataKey} stroke={color} fill={`url(#color${dataKey})`} strokeWidth={2} isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default function DashboardPage() {
  const { vitals, history, scenario, isRunning, elapsedTime, logs } = useContext(SimulationContext);

  const getStatus = () => {
    if (!isRunning) return { text: "System Offline", color: "var(--text-muted)", bg: "transparent" };
    if (vitals.hr > 185 || vitals.spo2 < 90 || vitals.fatigue.overall > 90) return { text: "Critical Load", color: "var(--danger)", bg: "rgba(239, 68, 68, 0.05)" };
    if (vitals.hr > 165 || vitals.spo2 < 94 || vitals.fatigue.overall > 70) return { text: "High Strain", color: "var(--warning)", bg: "rgba(245, 158, 11, 0.05)" };
    return { text: "Normal", color: "var(--success)", bg: "rgba(16, 185, 129, 0.05)" };
  };
  const status = getStatus();

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="page-container">
      
      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        <div className="dashboard-header-row" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <h1 className="retro-heading" style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>Live Dashboard</h1>
          {isRunning && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', border: '1px solid var(--primary)', borderRadius: '6px', padding: '5px 12px', fontSize: '0.9rem', fontWeight: 'bold', backgroundColor: 'rgba(59, 130, 246, 0.1)' }}>
              <Clock size={16} /> {formatTime(elapsedTime)}
            </div>
          )}
        </div>
        
        <div className="dashboard-header-row" style={{ display: 'flex', gap: '15px' }}>
          {scenario !== 'Normal' && (
            <div className="btn hide-on-mobile" style={{ borderColor: 'var(--danger)', color: 'var(--danger)', cursor: 'default' }}>
              <AlertTriangle size={16} /> Scenario: {scenario}
            </div>
          )}
          <div className="btn" style={{ borderColor: status.color, color: status.color, cursor: 'default', backgroundColor: status.bg }}>
            <Activity size={18} /> {status.text}
          </div>
        </div>
      </div>

      <div className="grid-layout dash-grid" style={{ flexGrow: 1 }}>
        
        {/* Left Column: Live Graphs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', flex: 2 }}>
          <div className="card" style={{ flexGrow: 1, minHeight: '300px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', borderBottom: '1px solid var(--border-style)', paddingBottom: '10px' }}>
              <h3 className="retro-heading" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                <Heart size={18} color="var(--danger)" /> Heart Rate
              </h3>
              <h2 className="retro-heading" style={{ color: 'var(--danger)', fontSize: '2.2rem', lineHeight: '1' }}>
                {vitals.hr} <span style={{fontSize: '1rem', color: 'var(--text-muted)'}}>BPM</span>
              </h2>
            </div>
            <div style={{ flexGrow: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--danger)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--danger)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--text-muted)" vertical={false} opacity={0.2} />
                  <XAxis dataKey="time" hide />
                  {/* INCREASED WIDTH TO 55 */}
                  <YAxis domain={['dataMin - 15', 'dataMax + 15']} stroke="var(--text-muted)" tick={{fontFamily: 'Space Mono', fontSize: 11}} width={55} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '6px', color: 'var(--text-main)', fontSize: '0.85rem' }} />
                  <Area type="monotone" dataKey="hr" stroke="var(--danger)" fill="url(#colorHr)" strokeWidth={3} isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card" style={{ flexGrow: 1, minHeight: '200px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', borderBottom: '1px solid var(--border-style)', paddingBottom: '10px' }}>
              <h3 className="retro-heading" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                 <Wind size={18} color="var(--info)" /> Blood Oxygen
              </h3>
              <h2 className="retro-heading" style={{ color: 'var(--info)', fontSize: '2.2rem', lineHeight: '1' }}>
                {vitals.spo2} <span style={{fontSize: '1rem', color: 'var(--text-muted)'}}>%</span>
              </h2>
            </div>
            <div style={{ flexGrow: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                   <defs>
                    <linearGradient id="colorSpo2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--info)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--info)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--text-muted)" vertical={false} opacity={0.2} />
                  <XAxis dataKey="time" hide />
                  {/* INCREASED WIDTH TO 55 */}
                  <YAxis domain={[80, 100]} stroke="var(--text-muted)" tick={{fontFamily: 'Space Mono', fontSize: 11}} width={55} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '6px', color: 'var(--text-main)', fontSize: '0.85rem' }} />
                  <Area type="monotone" dataKey="spo2" stroke="var(--info)" fill="url(#colorSpo2)" strokeWidth={3} isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: Advanced Graph-Based Fatigue Breakdown */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', flex: 1, minWidth: '350px' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-style)', paddingBottom: '20px' }}>
              <div>
                <h2 className="retro-heading" style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>System Fatigue</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>Exhaustion Levels</p>
              </div>
              <div>
                <CircularProgress value={vitals.fatigue.overall} size={80} strokeWidth={6} />
              </div>
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '25px', marginTop: '30px' }}>
              <MiniFatigueGraph title="Cardio Stress" data={history} dataKey="cardio" color="var(--danger)" value={vitals.fatigue.cardio} />
              <MiniFatigueGraph title="Muscular Load" data={history} dataKey="muscle" color="var(--warning)" value={vitals.fatigue.muscle} />
              <MiniFatigueGraph title="Lower Body Stress" data={history} dataKey="leg" color="var(--primary)" value={vitals.fatigue.leg} />
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '280px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', borderBottom: '1px solid var(--border-style)', paddingBottom: '10px' }}>
               <Terminal size={18} color="var(--primary)" />
               <h3 className="retro-heading" style={{ fontSize: '1rem' }}>Activity Monitor</h3>
            </div>
            
            <div className="log-container" style={{ flexGrow: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', paddingRight: '10px', minHeight: 0 }}>
              {logs.length === 0 && <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.9rem' }}>Awaiting system telemetry...</p>}
              
              {logs.map((log, index) => {
                let bgType = 'rgba(0,0,0,0.02)';
                let bdrColor = 'var(--text-muted)';
                if (log.type === 'danger') { bgType = 'rgba(239, 68, 68, 0.1)'; bdrColor = 'var(--danger)'; }
                if (log.type === 'warning') { bgType = 'rgba(245, 158, 11, 0.1)'; bdrColor = 'var(--warning)'; }
                if (log.type === 'success') { bgType = 'rgba(16, 185, 129, 0.1)'; bdrColor = 'var(--success)'; }
                if (log.type === 'info') { bgType = 'rgba(59, 130, 246, 0.05)'; bdrColor = 'var(--primary)'; }

                return (
                  <div key={index} style={{ display: 'flex', gap: '15px', padding: '12px', borderRadius: '6px', backgroundColor: bgType, borderLeft: `4px solid ${bdrColor}` }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>[{log.time}]</span>
                    <span style={{ color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: log.type === 'danger' || log.type === 'warning' ? 'bold' : 'normal' }}>
                      {log.message}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}