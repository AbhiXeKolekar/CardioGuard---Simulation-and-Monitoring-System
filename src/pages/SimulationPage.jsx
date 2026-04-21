import React, { useContext } from 'react';
import { SimulationContext } from '../context/SimulationContext';
import { Play, Square, RotateCcw, Flame, Bike, Waves, Dumbbell, PersonStanding, Activity, Thermometer, BatteryWarning, HeartCrack, Cpu, Target, CheckCircle, Heart, Wind, Battery } from 'lucide-react';

export default function SimulationPage() {
  const { 
    isRunning, setIsRunning, workout, setWorkout, phase, setPhase, 
    scenario, setScenario, intensity, setIntensity, resetSimulation, vitals 
  } = useContext(SimulationContext);

  const workouts = [
    { name: 'Running', icon: <PersonStanding size={18} /> },
    { name: 'Cycling', icon: <Bike size={18} /> },
    { name: 'Swimming', icon: <Waves size={18} /> },
    { name: 'Gym', icon: <Dumbbell size={18} /> },
    { name: 'Calisthenics', icon: <Target size={18} /> } // Updated Icon
  ];
  const phases = ['Warm-up', 'Active', 'Peak', 'Cooldown'];
  const scenarios = [
    { name: 'Normal', icon: <CheckCircle size={18} /> }, // Updated Icon
    { name: 'HR Spike', icon: <HeartCrack size={18} /> },
    { name: 'Oxygen Drop', icon: <Thermometer size={18} /> },
    { name: 'Overtraining', icon: <BatteryWarning size={18} /> }
  ];
  const intensityLevels = [{ label: 'Low', val: 25 }, { label: 'Medium', val: 50 }, { label: 'High', val: 75 }, { label: 'Max', val: 100 }];

  return (
    <div className="page-container">
      <div className="grid-layout sim-grid" style={{ alignItems: 'center' }}>
        
        {/* Left Column: Controls */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '35px' }}>
          
          <div>
            <h3 className="retro-heading" style={{ marginBottom: '12px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Workout Profile
            </h3>
            <div className="flex-row">
              {workouts.map(w => (
                <button key={w.name} className={`btn ${workout === w.name ? 'active' : ''}`} onClick={() => setWorkout(w.name)}>
                  {w.icon} {w.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="retro-heading" style={{ marginBottom: '12px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Simulation Phase
            </h3>
            <div className="flex-row">
              {phases.map(p => (
                <button key={p} className={`btn ${phase === p ? 'active' : ''}`} onClick={() => setPhase(p)}>
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div style={{ backgroundColor: 'rgba(0,0,0,0.02)', border: '1px solid var(--border-style)', padding: '25px', borderRadius: '8px' }}>
            <h3 className="retro-heading" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Intensity Level</span>
              <span style={{ color: 'var(--primary)', fontSize: '1.2rem', fontWeight: 'bold' }}>{intensity}%</span>
            </h3>
            <input type="range" min="10" max="100" value={intensity} onChange={(e) => setIntensity(Number(e.target.value))} />
            <div className="slider-labels">
              {intensityLevels.map(level => (
                <span key={level.label} className={`slider-label ${intensity >= level.val - 10 && intensity <= level.val + 10 ? 'active' : ''}`} onClick={() => setIntensity(level.val)}>
                  {level.label}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="retro-heading" style={{ marginBottom: '12px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Emergency Scenarios
            </h3>
            <div className="flex-row">
              {scenarios.map(s => (
                <button key={s.name} className={`btn ${scenario === s.name ? (s.name === 'Normal' ? 'active btn-primary' : 'active btn-danger') : ''}`} onClick={() => setScenario(s.name)}>
                  {s.icon} {s.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Animated Master Engine & Vitals */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0' }}>
          
          <div className={`engine-core ${isRunning ? 'running' : ''}`}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10 }}>
              <Cpu size={50} color={isRunning ? 'var(--primary)' : 'var(--text-muted)'} style={{ marginBottom: '15px' }} />
              
              <h1 className="retro-heading" style={{ fontSize: '1.6rem', color: isRunning ? 'var(--primary)' : 'var(--text-main)' }}>
                Simulation Core
              </h1>
              <p style={{ color: isRunning ? 'var(--text-main)' : 'var(--text-muted)', marginTop: '8px', fontSize: '1.1rem', fontWeight: '700' }}>
                {isRunning ? 'Running' : 'Standby'}
              </p>
              
              <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
                <button className={`btn ${isRunning ? 'active btn-danger' : 'btn-primary'}`} style={{ padding: '12px 30px' }} onClick={() => setIsRunning(!isRunning)}>
                  {isRunning ? <><Square size={16} /> Stop</> : <><Play size={16} fill="currentColor" /> Start</>}
                </button>
                <button className="btn" onClick={resetSimulation} style={{ padding: '12px' }}>
                  <RotateCcw size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* New Live Vitals Window */}
          <div style={{ display: 'flex', gap: '15px', marginTop: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
            
            <div className="card" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px', minWidth: '140px', boxShadow: 'none' }}>
              <Heart size={24} color="var(--danger)" />
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'Orbitron', textTransform: 'uppercase' }}>Heart Rate</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{vitals.hr}</div>
              </div>
            </div>

            <div className="card" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px', minWidth: '140px', boxShadow: 'none' }}>
              <Wind size={24} color="var(--info)" />
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'Orbitron', textTransform: 'uppercase' }}>Blood O2</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{vitals.spo2}</div>
              </div>
            </div>

            <div className="card" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px', minWidth: '140px', boxShadow: 'none' }}>
              <Battery size={24} color={vitals.fatigue.overall > 80 ? "var(--danger)" : "var(--warning)"} />
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'Orbitron', textTransform: 'uppercase' }}>Fatigue</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{vitals.fatigue.overall}</div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}