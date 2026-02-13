import React, { useState, useEffect } from 'react';
import { AlertCircle, Plus, Search, TrendingUp, TrendingDown, User, Users, Bed, Activity, Clock, FileText, LogOut, Calendar, Thermometer, ClipboardList, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

export default function HospitalManagementSystem() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('login');
  const [selectedPatient, setSelectedPatient] = useState(null);
  
  // Mock data
  const [patients, setPatients] = useState([
    {
      id: 'P001',
      name: 'Sarah Johnson',
      age: 45,
      gender: 'Female',
      room: '203A',
      admissionDate: '2026-02-10',
      condition: 'Recovering',
      diagnosis: 'Viral Fever Infection',
      allergies: 'Penicillin',
      bloodType: 'O+',
      temperatures: [
        { date: '2026-02-13 08:00', value: 36.8, recordedBy: 'Nurse Mary', nurseVisited: true, doctorVisited: true },
        { date: '2026-02-12 08:00', value: 36.9, recordedBy: 'Nurse Mary', nurseVisited: true, doctorVisited: true },
        { date: '2026-02-11 08:00', value: 37.0, recordedBy: 'Nurse John', nurseVisited: true, doctorVisited: true },
        { date: '2026-02-10 14:00', value: 38.5, recordedBy: 'Nurse John', nurseVisited: true, doctorVisited: true },
        { date: '2026-02-10 08:00', value: 39.2, recordedBy: 'Nurse Mary', nurseVisited: true, doctorVisited: true }
      ],
      remarks: [
        { date: '2026-02-13 09:15', text: 'Patient reports feeling much better, no fever for 3 days', by: 'Nurse Mary' },
        { date: '2026-02-12 09:00', text: 'Temperature normal, patient eating well', by: 'Nurse Mary' }
      ],
      doctorNotes: [
        { date: '2026-02-13 10:00', text: 'Patient eligible for discharge - 3 consecutive days without fever (temp <37.5°C)', by: 'Dr. Smith' },
        { date: '2026-02-12 16:00', text: 'Continue monitoring. Two days fever-free.', by: 'Dr. Smith' }
      ],
      dischargeRequested: false,
      dischargeApproved: null,
      eligibleForDischarge: true,
      daysWithoutFever: 3
    },
    {
      id: 'P002',
      name: 'Michael Chen',
      age: 62,
      gender: 'Male',
      room: '305B',
      admissionDate: '2026-02-11',
      condition: 'Critical',
      diagnosis: 'Viral Fever Infection',
      allergies: 'None',
      bloodType: 'A+',
      temperatures: [
        { date: '2026-02-13 08:00', value: 39.8, recordedBy: 'Nurse Lisa', nurseVisited: true, doctorVisited: true },
        { date: '2026-02-12 08:00', value: 39.5, recordedBy: 'Nurse Lisa', nurseVisited: true, doctorVisited: true },
        { date: '2026-02-11 14:00', value: 40.1, recordedBy: 'Nurse Tom', nurseVisited: true, doctorVisited: true }
      ],
      remarks: [
        { date: '2026-02-13 07:30', text: 'High fever persists. Patient weak but stable.', by: 'Nurse Lisa' }
      ],
      doctorNotes: [
        { date: '2026-02-13 09:00', text: 'Persistent high fever. Increase antipyretic dosage. Monitor closely.', by: 'Dr. Williams' }
      ],
      dischargeRequested: false,
      dischargeApproved: null,
      eligibleForDischarge: false,
      daysWithoutFever: 0
    },
    {
      id: 'P003',
      name: 'Emily Rodriguez',
      age: 28,
      gender: 'Female',
      room: '102A',
      admissionDate: '2026-02-12',
      condition: 'Stable',
      diagnosis: 'Viral Fever Infection',
      allergies: 'Latex',
      bloodType: 'B-',
      temperatures: [
        { date: '2026-02-13 08:00', value: 37.8, recordedBy: 'Nurse Sarah', nurseVisited: true, doctorVisited: true },
        { date: '2026-02-12 14:00', value: 38.2, recordedBy: 'Nurse Sarah', nurseVisited: true, doctorVisited: true }
      ],
      remarks: [
        { date: '2026-02-13 10:00', text: 'Fever slightly elevated. Patient resting.', by: 'Nurse Sarah' }
      ],
      doctorNotes: [
        { date: '2026-02-13 11:00', text: 'Fever still present. Continue treatment regimen.', by: 'Dr. Martinez' }
      ],
      dischargeRequested: false,
      dischargeApproved: null,
      eligibleForDischarge: false,
      daysWithoutFever: 0
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [newPatientForm, setNewPatientForm] = useState({
    name: '',
    age: '',
    gender: 'Male',
    room: '',
    diagnosis: '',
    allergies: '',
    bloodType: 'O+'
  });
  const [newTempForm, setNewTempForm] = useState({ value: '', patientId: '' });
  const [newRemarkForm, setNewRemarkForm] = useState({ text: '', patientId: '' });
  const [newDoctorNote, setNewDoctorNote] = useState({ text: '', patientId: '' });
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [showAddTemp, setShowAddTemp] = useState(false);
  const [showAddRemark, setShowAddRemark] = useState(false);
  const [showAddNote, setShowAddNote] = useState(false);

  const rooms = [
    '101A', '101B', '102A', '102B', '103A', '103B', '104A', '104B', '105A', '105B',
    '106A', '106B', '107A', '107B', '108A', '108B', '109A', '109B', '110A', '110B',
    '201A', '201B', '202A', '202B', '203A', '203B', '204A', '204B', '205A', '205B',
    '206A', '206B', '207A', '207B', '208A', '208B', '209A', '209B', '210A', '210B',
    '301A', '301B', '302A', '302B', '303A', '303B', '304A', '304B', '305A', '305B',
    '306A', '306B', '307A', '307B', '308A', '308B', '309A', '309B', '310A', '310B',
    '401A', '401B', '402A', '402B', '403A', '403B', '404A', '404B', '405A', '405B',
    '406A', '406B', '407A', '407B'
  ];

  const availableRooms = rooms.filter(room => !patients.some(p => p.room === room));

  // Calculate days without fever (fever threshold: 37.5°C)
  const calculateDaysWithoutFever = (temperatures) => {
    if (temperatures.length === 0) return 0;
    
    let consecutiveDays = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Group temperatures by date
    const tempsByDate = {};
    temperatures.forEach(temp => {
      const tempDate = new Date(temp.date);
      const dateKey = tempDate.toISOString().split('T')[0];
      if (!tempsByDate[dateKey]) {
        tempsByDate[dateKey] = [];
      }
      tempsByDate[dateKey].push(temp.value);
    });
    
    // Check consecutive days without fever (starting from most recent)
    const sortedDates = Object.keys(tempsByDate).sort().reverse();
    
    for (let dateKey of sortedDates) {
      const maxTempForDay = Math.max(...tempsByDate[dateKey]);
      if (maxTempForDay < 37.5) {
        consecutiveDays++;
      } else {
        break; // Stop counting if we hit a day with fever
      }
    }
    
    return consecutiveDays;
  };

  const handleLogin = (role) => {
    setCurrentUser({ role });
    setCurrentView(role === 'admin' ? 'admin-dashboard' : 'dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
    setSelectedPatient(null);
  };

  const addPatient = () => {
    if (!newPatientForm.name || !newPatientForm.age || !newPatientForm.room) {
      alert('Please fill all required fields');
      return;
    }

    const newPatient = {
      id: `P${String(patients.length + 1).padStart(3, '0')}`,
      name: newPatientForm.name,
      age: parseInt(newPatientForm.age),
      gender: newPatientForm.gender,
      room: newPatientForm.room,
      diagnosis: 'Viral Fever Infection',
      allergies: newPatientForm.allergies || 'None',
      bloodType: newPatientForm.bloodType,
      admissionDate: new Date().toISOString().split('T')[0],
      condition: 'Critical',
      temperatures: [],
      remarks: [],
      doctorNotes: [],
      dischargeRequested: false,
      dischargeApproved: null,
      eligibleForDischarge: false,
      daysWithoutFever: 0
    };

    setPatients([...patients, newPatient]);
    setNewPatientForm({ name: '', age: '', gender: 'Male', room: '', diagnosis: '', allergies: '', bloodType: 'O+' });
    setShowAddPatient(false);
    
    // Show success message
    if (currentUser.role === 'admin') {
      alert(`Patient ${newPatient.name} successfully added to Room ${newPatient.room}`);
    }
  };

  const addTemperature = () => {
    if (!newTempForm.value || !newTempForm.patientId) return;

    setPatients(patients.map(p => {
      if (p.id === newTempForm.patientId) {
        const updatedTemperatures = [
          {
            date: new Date().toLocaleString(),
            value: parseFloat(newTempForm.value),
            recordedBy: currentUser.role === 'nurse' ? 'Nurse' : 'Staff',
            nurseVisited: true,
            doctorVisited: false
          },
          ...p.temperatures
        ];
        
        const daysWithoutFever = calculateDaysWithoutFever(updatedTemperatures);
        const eligibleForDischarge = daysWithoutFever >= 3;
        
        // Update condition based on recent temperature
        let condition = 'Stable';
        if (parseFloat(newTempForm.value) >= 39.0) {
          condition = 'Critical';
        } else if (parseFloat(newTempForm.value) >= 37.5) {
          condition = 'Fever Present';
        } else if (daysWithoutFever >= 3) {
          condition = 'Recovering';
        }
        
        return {
          ...p,
          temperatures: updatedTemperatures,
          daysWithoutFever,
          eligibleForDischarge,
          condition
        };
      }
      return p;
    }));

    setNewTempForm({ value: '', patientId: '' });
    setShowAddTemp(false);
  };

  const addRemark = () => {
    if (!newRemarkForm.text || !newRemarkForm.patientId) return;

    setPatients(patients.map(p => {
      if (p.id === newRemarkForm.patientId) {
        return {
          ...p,
          remarks: [
            {
              date: new Date().toLocaleString(),
              text: newRemarkForm.text,
              by: currentUser.role === 'nurse' ? 'Nurse' : 'Staff'
            },
            ...p.remarks
          ]
        };
      }
      return p;
    }));

    setNewRemarkForm({ text: '', patientId: '' });
    setShowAddRemark(false);
  };

  const addDoctorNote = () => {
    if (!newDoctorNote.text || !newDoctorNote.patientId) return;

    setPatients(patients.map(p => {
      if (p.id === newDoctorNote.patientId) {
        return {
          ...p,
          doctorNotes: [
            {
              date: new Date().toLocaleString(),
              text: newDoctorNote.text,
              by: 'Dr. ' + (currentUser.role === 'doctor' ? 'User' : 'Staff')
            },
            ...p.doctorNotes
          ]
        };
      }
      return p;
    }));

    setNewDoctorNote({ text: '', patientId: '' });
    setShowAddNote(false);
  };

  const requestDischarge = (patientId) => {
    setPatients(patients.map(p => {
      if (p.id === patientId) {
        return {
          ...p,
          dischargeRequested: true,
          dischargeRequestDate: new Date().toLocaleString()
        };
      }
      return p;
    }));
  };

  const handleDischarge = (patientId, approved) => {
    setPatients(patients.map(p => {
      if (p.id === patientId) {
        return {
          ...p,
          dischargeApproved: approved,
          dischargeDate: approved ? new Date().toLocaleString() : null
        };
      }
      return p;
    }));
  };

  const filteredPatients = patients.filter(p => {
    if (!p.dischargeApproved) {
      return p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
             p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
             p.room.toLowerCase().includes(searchTerm.toLowerCase());
    }
    return false;
  });

  const pendingDischarges = patients.filter(p => p.dischargeRequested && p.dischargeApproved === null);

  const getTemperatureStatus = (temp) => {
    if (temp >= 37.5) return { status: 'Fever', color: 'text-rose-500', bgColor: 'bg-rose-50' };
    return { status: 'No Fever', color: 'text-emerald-500', bgColor: 'bg-emerald-50' };
  };

  const getConditionColor = (condition) => {
    switch(condition) {
      case 'Critical': return 'bg-gradient-to-r from-rose-500 to-pink-500';
      case 'Serious': return 'bg-gradient-to-r from-orange-500 to-amber-500';
      case 'Stable': return 'bg-gradient-to-r from-emerald-500 to-teal-500';
      default: return 'bg-gradient-to-r from-cyan-500 to-blue-500';
    }
  };

  // Login Screen
  if (currentView === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-50 flex items-center justify-center p-6">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
          
          * {
            font-family: 'Outfit', sans-serif;
          }
          
          .mono {
            font-family: 'Space Mono', monospace;
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(2deg); }
          }
          
          @keyframes pulse-glow {
            0%, 100% { box-shadow: 0 0 20px rgba(20, 184, 166, 0.3); }
            50% { box-shadow: 0 0 40px rgba(20, 184, 166, 0.5); }
          }
          
          .float-animation {
            animation: float 6s ease-in-out infinite;
          }
          
          .pulse-glow {
            animation: pulse-glow 2s ease-in-out infinite;
          }
          
          .card-hover {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .card-hover:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 20px 40px rgba(20, 184, 166, 0.2);
          }
          
          .gradient-text {
            background: linear-gradient(135deg, #14b8a6 0%, #06b6d4 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
        `}</style>
        
        <div className="max-w-6xl w-full">
          <div className="text-center mb-12 float-animation">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 mb-6 pulse-glow">
              <Activity className="text-white" size={48} />
            </div>
            <h1 className="text-6xl font-bold gradient-text mb-3">MediCore</h1>
            <p className="text-xl text-slate-600 font-light tracking-wide">Advanced Hospital Management System</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { role: 'nurse', icon: User, title: 'Nurse Portal', desc: 'Patient care & monitoring', gradient: 'from-teal-500 to-emerald-500' },
              { role: 'doctor', icon: ClipboardList, title: 'Doctor Portal', desc: 'Clinical decisions & reviews', gradient: 'from-cyan-500 to-blue-500' },
              { role: 'admin', icon: Users, title: 'Admin Portal', desc: 'Analytics & management', gradient: 'from-purple-500 to-pink-500' }
            ].map(({ role, icon: Icon, title, desc, gradient }) => (
              <div
                key={role}
                onClick={() => handleLogin(role)}
                className="card-hover bg-white rounded-2xl p-8 cursor-pointer border-2 border-slate-100"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${gradient} mb-6`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-semibold text-slate-800 mb-2">{title}</h3>
                <p className="text-slate-500 mb-6">{desc}</p>
                <div className={`inline-flex items-center text-sm font-medium bg-gradient-to-r ${gradient} text-white px-4 py-2 rounded-lg`}>
                  Sign In →
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-slate-400 text-sm mono">v2.0 • Secure & HIPAA Compliant</p>
          </div>
        </div>
      </div>
    );
  }

  // Admin Dashboard
  if (currentView === 'admin-dashboard') {
    const activePatients = patients.filter(p => !p.dischargeApproved);
    const criticalPatients = activePatients.filter(p => p.condition === 'Critical');
    const avgTemp = activePatients.reduce((acc, p) => {
      if (p.temperatures.length > 0) {
        return acc + p.temperatures[0].value;
      }
      return acc;
    }, 0) / activePatients.length;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
          * { font-family: 'Outfit', sans-serif; }
          .mono { font-family: 'Space Mono', monospace; }
          
          @keyframes slide-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .stat-card {
            animation: slide-in 0.5s ease-out forwards;
          }
          .stat-card:nth-child(1) { animation-delay: 0.1s; }
          .stat-card:nth-child(2) { animation-delay: 0.2s; }
          .stat-card:nth-child(3) { animation-delay: 0.3s; }
          .stat-card:nth-child(4) { animation-delay: 0.4s; }
        `}</style>

        {/* Header */}
        <div className="bg-white border-b border-slate-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Users className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Admin Dashboard</h1>
                <p className="text-sm text-slate-500 mono">Hospital Operations Overview</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowAddPatient(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-md transition-all"
              >
                <Plus size={18} />
                Add Patient
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="stat-card bg-white rounded-2xl p-6 border-2 border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
                  <Users className="text-white" size={24} />
                </div>
              </div>
              <div className="text-3xl font-bold text-slate-800 mb-1">{activePatients.length}</div>
              <div className="text-sm text-slate-500">Total Patients</div>
            </div>

            <div className="stat-card bg-white rounded-2xl p-6 border-2 border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center">
                  <AlertTriangle className="text-white" size={24} />
                </div>
              </div>
              <div className="text-3xl font-bold text-slate-800 mb-1">{criticalPatients.length}</div>
              <div className="text-sm text-slate-500">Critical Cases</div>
            </div>

            <div className="stat-card bg-white rounded-2xl p-6 border-2 border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <CheckCircle className="text-white" size={24} />
                </div>
              </div>
              <div className="text-3xl font-bold text-slate-800 mb-1">{activePatients.filter(p => calculateDaysWithoutFever(p.temperatures) >= 3).length}</div>
              <div className="text-sm text-slate-500">Eligible for Discharge</div>
            </div>

            <div className="stat-card bg-white rounded-2xl p-6 border-2 border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                  <Bed className="text-white" size={24} />
                </div>
              </div>
              <div className="text-3xl font-bold text-slate-800 mb-1">{rooms.length - availableRooms.length}/{rooms.length}</div>
              <div className="text-sm text-slate-500">Room Occupancy</div>
            </div>
          </div>

          {/* Charts & Info */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-100">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Patient Condition Distribution</h3>
              <div className="space-y-4">
                {['Critical', 'Serious', 'Stable'].map(condition => {
                  const count = activePatients.filter(p => p.condition === condition).length;
                  const percentage = (count / activePatients.length) * 100;
                  return (
                    <div key={condition}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700">{condition}</span>
                        <span className="text-sm text-slate-500">{count} patients</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${getConditionColor(condition)}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-slate-100">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Available Rooms</h3>
              <div className="grid grid-cols-6 gap-2">
                {rooms.map(room => {
                  const isOccupied = !availableRooms.includes(room);
                  return (
                    <div
                      key={room}
                      className={`p-2 rounded-lg text-center text-sm font-medium ${
                        isOccupied
                          ? 'bg-gradient-to-br from-rose-500 to-pink-500 text-white'
                          : 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white'
                      }`}
                    >
                      {room}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-gradient-to-br from-emerald-500 to-teal-500"></div>
                  <span className="text-slate-600">Available ({availableRooms.length})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-gradient-to-br from-rose-500 to-pink-500"></div>
                  <span className="text-slate-600">Occupied ({rooms.length - availableRooms.length})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Current Patients Table */}
          <div className="bg-white rounded-2xl p-6 border-2 border-slate-100 mb-8">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Current Patients</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Patient ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Name</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Room</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Condition</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Admission</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-600">Latest Temp</th>
                  </tr>
                </thead>
                <tbody>
                  {activePatients.map(patient => (
                    <tr key={patient.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 text-sm mono font-medium text-slate-800">{patient.id}</td>
                      <td className="py-3 px-4 text-sm text-slate-700">{patient.name}</td>
                      <td className="py-3 px-4 text-sm mono text-slate-700">{patient.room}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-white ${getConditionColor(patient.condition)}`}>
                          {patient.condition}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-600">{patient.admissionDate}</td>
                      <td className="py-3 px-4">
                        {patient.temperatures.length > 0 ? (
                          <span className={`text-sm font-medium ${getTemperatureStatus(patient.temperatures[0].value).color}`}>
                            {patient.temperatures[0].value}°C
                          </span>
                        ) : (
                          <span className="text-sm text-slate-400">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pending Actions */}
          <div className="bg-white rounded-2xl p-6 border-2 border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Pending Actions</h3>
            {pendingDischarges.length > 0 ? (
              <div className="space-y-3">
                {pendingDischarges.map(patient => (
                  <div key={patient.id} className="flex items-center justify-between p-4 bg-amber-50 rounded-xl border border-amber-200">
                    <div>
                      <div className="font-medium text-slate-800">{patient.name}</div>
                      <div className="text-sm text-slate-600">Discharge requested • Room {patient.room}</div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-amber-700">
                      <Clock size={16} />
                      Awaiting Doctor Approval
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-400">
                <CheckCircle size={48} className="mx-auto mb-3 opacity-50" />
                <p>No pending actions</p>
              </div>
            )}
          </div>

          {/* Export Button */}
          <div className="mt-6 text-center">
            <button className="px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all">
              Export Data
            </button>
          </div>
        </div>

        {/* Add Patient Modal for Admin */}
        {showAddPatient && currentUser.role === 'admin' && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Add New Patient</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Patient Name *</label>
                  <input
                    type="text"
                    value={newPatientForm.name}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, name: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Age *</label>
                  <input
                    type="number"
                    value={newPatientForm.age}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, age: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="45"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Gender *</label>
                  <select
                    value={newPatientForm.gender}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, gender: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Room *</label>
                  <select
                    value={newPatientForm.room}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, room: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">Select Room</option>
                    {availableRooms.map(room => (
                      <option key={room} value={room}>{room}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Blood Type</label>
                  <select
                    value={newPatientForm.bloodType}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, bloodType: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Allergies</label>
                  <input
                    type="text"
                    value={newPatientForm.allergies}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, allergies: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="None"
                  />
                </div>
              </div>
              <div className="text-sm text-slate-500 mb-2 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <strong>Note:</strong> All patients are being treated for Viral Fever Infection (15% mortality rate). Diagnosis is automatically set.
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={addPatient}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                >
                  Add Patient
                </button>
                <button
                  onClick={() => setShowAddPatient(false)}
                  className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Discharge Review Screen (Doctor Only)
  if (currentView === 'discharge-review' && currentUser.role === 'doctor') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
          * { font-family: 'Outfit', sans-serif; }
          .mono { font-family: 'Space Mono', monospace; }
        `}</style>

        <div className="bg-white border-b border-slate-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCurrentView('dashboard')}
                className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
              >
                ←
              </button>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Discharge Review</h1>
                <p className="text-sm text-slate-500">Pending discharge requests</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>

        <div className="p-8">
          {pendingDischarges.length > 0 ? (
            <div className="grid gap-6">
              {pendingDischarges.map(patient => (
                <div key={patient.id} className="bg-white rounded-2xl p-6 border-2 border-slate-100">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-800 mb-2">{patient.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-slate-600">
                        <span className="mono">{patient.id}</span>
                        <span>•</span>
                        <span>Room {patient.room}</span>
                        <span>•</span>
                        <span>{patient.age}y {patient.gender}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-slate-500 mb-1">Requested</div>
                      <div className="text-sm font-medium text-slate-700">{patient.dischargeRequestDate}</div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 bg-slate-50 rounded-xl">
                      <div className="text-sm text-slate-500 mb-1">Diagnosis</div>
                      <div className="font-medium text-slate-800">{patient.diagnosis}</div>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl">
                      <div className="text-sm text-slate-500 mb-1">Admission Date</div>
                      <div className="font-medium text-slate-800">{patient.admissionDate}</div>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-xl">
                      <div className="text-sm text-slate-500 mb-1">Latest Temperature</div>
                      <div className={`font-medium ${getTemperatureStatus(patient.temperatures[0]?.value || 37.0).color}`}>
                        {patient.temperatures[0]?.value || 'N/A'}°C
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-600 mb-3">Recent Notes</h4>
                    <div className="space-y-2">
                      {patient.doctorNotes.slice(0, 2).map((note, idx) => (
                        <div key={idx} className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                          <div className="text-sm text-slate-700">{note.text}</div>
                          <div className="text-xs text-slate-500 mt-1">{note.by} • {note.date}</div>
                        </div>
                      ))}
                      {patient.remarks.slice(0, 1).map((remark, idx) => (
                        <div key={idx} className="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                          <div className="text-sm text-slate-700">{remark.text}</div>
                          <div className="text-xs text-slate-500 mt-1">{remark.by} • {remark.date}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleDischarge(patient.id, true)}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                    >
                      <CheckCircle size={20} />
                      Approve Discharge
                    </button>
                    <button
                      onClick={() => handleDischarge(patient.id, false)}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                    >
                      <XCircle size={20} />
                      Deny Discharge
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <CheckCircle size={64} className="mx-auto mb-4 text-slate-300" />
              <h3 className="text-xl font-semibold text-slate-600 mb-2">No Pending Discharges</h3>
              <p className="text-slate-400">All discharge requests have been reviewed</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Patient Details Screen
  if (selectedPatient) {
    const patient = patients.find(p => p.id === selectedPatient);
    if (!patient) return null;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
          * { font-family: 'Outfit', sans-serif; }
          .mono { font-family: 'Space Mono', monospace; }
        `}</style>

        <div className="bg-white border-b border-slate-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedPatient(null)}
                className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
              >
                ←
              </button>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">{patient.name}</h1>
                <p className="text-sm text-slate-500 mono">{patient.id} • Room {patient.room}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>

        <div className="p-8">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-100">
              <h3 className="text-sm font-semibold text-slate-600 mb-4">Patient Information</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-slate-500">Age</div>
                  <div className="text-lg font-semibold text-slate-800">{patient.age} years</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Gender</div>
                  <div className="text-lg font-semibold text-slate-800">{patient.gender}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Blood Type</div>
                  <div className="text-lg font-semibold text-slate-800">{patient.bloodType}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Allergies</div>
                  <div className="text-lg font-semibold text-slate-800">{patient.allergies || 'None'}</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-slate-100">
              <h3 className="text-sm font-semibold text-slate-600 mb-4">Medical Status</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-slate-500">Diagnosis</div>
                  <div className="text-lg font-semibold text-slate-800">{patient.diagnosis}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Condition</div>
                  <div>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium text-white ${getConditionColor(patient.condition)}`}>
                      {patient.condition}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Admission Date</div>
                  <div className="text-lg font-semibold text-slate-800">{patient.admissionDate}</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border-2 border-slate-100">
              <h3 className="text-sm font-semibold text-slate-600 mb-4">Fever Status</h3>
              {patient.temperatures.length > 0 ? (
                <div>
                  <div className="text-xs text-slate-500 mb-1">Latest Temperature</div>
                  <div className={`text-4xl font-bold mb-2 ${getTemperatureStatus(patient.temperatures[0].value).color}`}>
                    {patient.temperatures[0].value}°C
                  </div>
                  <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getTemperatureStatus(patient.temperatures[0].value).color} ${getTemperatureStatus(patient.temperatures[0].value).bgColor} mb-3`}>
                    {getTemperatureStatus(patient.temperatures[0].value).status}
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <div className="text-xs text-slate-500 mb-1">Days Without Fever</div>
                    <div className={`text-3xl font-bold ${calculateDaysWithoutFever(patient.temperatures) >= 3 ? 'text-emerald-500' : 'text-slate-700'}`}>
                      {calculateDaysWithoutFever(patient.temperatures)} / 3
                    </div>
                    {calculateDaysWithoutFever(patient.temperatures) >= 3 && (
                      <div className="mt-2 flex items-center gap-2 text-sm text-emerald-600">
                        <CheckCircle size={16} />
                        <span className="font-medium">Eligible for Discharge</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-slate-400">No temperature recorded</div>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Temperature History */}
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-800">Temperature History</h3>
                {currentUser.role === 'nurse' && (
                  <button
                    onClick={() => {
                      setNewTempForm({ ...newTempForm, patientId: patient.id });
                      setShowAddTemp(true);
                    }}
                    className="px-3 py-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm rounded-lg hover:shadow-md transition-all"
                  >
                    <Plus size={16} className="inline mr-1" />
                    Add
                  </button>
                )}
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {patient.temperatures.map((temp, idx) => (
                  <div key={idx} className={`p-3 rounded-lg border ${getTemperatureStatus(temp.value).bgColor} border-slate-200`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-lg font-bold ${getTemperatureStatus(temp.value).color}`}>{temp.value}°C</span>
                      <span className={`text-xs font-medium px-2 py-1 rounded ${getTemperatureStatus(temp.value).color} ${getTemperatureStatus(temp.value).bgColor}`}>
                        {getTemperatureStatus(temp.value).status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{temp.date}</div>
                    <div className="text-xs text-slate-500">Recorded by {temp.recordedBy}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nurse Observations */}
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-800">Nurse Observations</h3>
                {currentUser.role === 'nurse' && (
                  <button
                    onClick={() => {
                      setNewRemarkForm({ ...newRemarkForm, patientId: patient.id });
                      setShowAddRemark(true);
                    }}
                    className="px-3 py-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm rounded-lg hover:shadow-md transition-all"
                  >
                    <Plus size={16} className="inline mr-1" />
                    Add
                  </button>
                )}
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {patient.remarks.map((remark, idx) => (
                  <div key={idx} className="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                    <div className="text-sm text-slate-700">{remark.text}</div>
                    <div className="text-xs text-slate-500 mt-1">{remark.date}</div>
                    <div className="text-xs text-slate-500">By {remark.by}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Doctor's Notes */}
          <div className="bg-white rounded-2xl p-6 border-2 border-slate-100 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-800">Doctor's Medical Notes</h3>
              {currentUser.role === 'doctor' && (
                <button
                  onClick={() => {
                    setNewDoctorNote({ ...newDoctorNote, patientId: patient.id });
                    setShowAddNote(true);
                  }}
                  className="px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm rounded-lg hover:shadow-md transition-all"
                >
                  <Plus size={16} className="inline mr-1" />
                  Add Note
                </button>
              )}
            </div>
            <div className="space-y-2">
              {patient.doctorNotes.map((note, idx) => (
                <div key={idx} className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="text-sm text-slate-700">{note.text}</div>
                  <div className="text-xs text-slate-500 mt-2">{note.date}</div>
                  <div className="text-xs text-slate-500">By {note.by}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Discharge Actions */}
          {!patient.dischargeApproved && (
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-100">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Discharge Management</h3>
              
              {calculateDaysWithoutFever(patient.temperatures) >= 3 && (
                <div className="mb-4 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                  <div className="flex items-center gap-2 text-emerald-700 mb-2">
                    <CheckCircle size={20} />
                    <span className="font-semibold">Patient Eligible for Discharge</span>
                  </div>
                  <div className="text-sm text-emerald-600">
                    Patient has been fever-free (temperature below 37.5°C) for 3 consecutive days.
                  </div>
                </div>
              )}
              
              {patient.dischargeRequested ? (
                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <div className="flex items-center gap-2 text-amber-700 mb-2">
                    <Clock size={20} />
                    <span className="font-medium">Discharge Requested by Nurse</span>
                  </div>
                  <div className="text-sm text-slate-600 mb-3">Request submitted: {patient.dischargeRequestDate}</div>
                  {currentUser.role === 'doctor' && (
                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={() => handleDischarge(patient.id, true)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium hover:shadow-md transition-all"
                      >
                        <CheckCircle size={18} />
                        Approve Discharge
                      </button>
                      <button
                        onClick={() => handleDischarge(patient.id, false)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-lg font-medium hover:shadow-md transition-all"
                      >
                        <XCircle size={18} />
                        Deny
                      </button>
                    </div>
                  )}
                  {currentUser.role === 'nurse' && (
                    <div className="text-sm text-amber-600 italic">Awaiting doctor approval...</div>
                  )}
                </div>
              ) : currentUser.role === 'nurse' ? (
                <div>
                  {calculateDaysWithoutFever(patient.temperatures) >= 3 ? (
                    <button
                      onClick={() => requestDischarge(patient.id)}
                      className="w-full px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                    >
                      Request Patient Discharge
                    </button>
                  ) : (
                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-center">
                      <div className="text-sm text-slate-600">
                        Patient needs {3 - calculateDaysWithoutFever(patient.temperatures)} more fever-free day(s) to be eligible for discharge
                      </div>
                    </div>
                  )}
                </div>
              ) : currentUser.role === 'doctor' ? (
                <div>
                  {calculateDaysWithoutFever(patient.temperatures) >= 3 ? (
                    <button
                      onClick={() => handleDischarge(patient.id, true)}
                      className="w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                    >
                      Approve Discharge (3-Day Criterion Met)
                    </button>
                  ) : (
                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-center">
                      <div className="text-sm text-slate-600">
                        Patient needs {3 - calculateDaysWithoutFever(patient.temperatures)} more fever-free day(s) before discharge
                      </div>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Add Temperature Modal */}
        {showAddTemp && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Record Temperature</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Temperature (°C)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newTempForm.value}
                    onChange={(e) => setNewTempForm({ ...newTempForm, value: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="37.5"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={addTemperature}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                  >
                    Record
                  </button>
                  <button
                    onClick={() => setShowAddTemp(false)}
                    className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add Remark Modal */}
        {showAddRemark && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Add Observation</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Observation</label>
                  <textarea
                    value={newRemarkForm.text}
                    onChange={(e) => setNewRemarkForm({ ...newRemarkForm, text: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    rows="4"
                    placeholder="Enter patient observation or complaint..."
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={addRemark}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => setShowAddRemark(false)}
                    className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add Doctor Note Modal */}
        {showAddNote && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Add Medical Note</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Medical Instructions</label>
                  <textarea
                    value={newDoctorNote.text}
                    onChange={(e) => setNewDoctorNote({ ...newDoctorNote, text: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                    rows="4"
                    placeholder="Enter medical notes or instructions..."
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={addDoctorNote}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => setShowAddNote(false)}
                    className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Main Dashboard (Nurse/Doctor)
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
        * { font-family: 'Outfit', sans-serif; }
        .mono { font-family: 'Space Mono', monospace; }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .patient-card {
          animation: slide-up 0.3s ease-out forwards;
        }
      `}</style>

      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${currentUser.role === 'nurse' ? 'bg-gradient-to-br from-teal-500 to-emerald-500' : 'bg-gradient-to-br from-cyan-500 to-blue-500'} flex items-center justify-center`}>
              {currentUser.role === 'nurse' ? <User className="text-white" size={24} /> : <ClipboardList className="text-white" size={24} />}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">{currentUser.role === 'nurse' ? 'Nurse Portal' : 'Doctor Portal'}</h1>
              <p className="text-sm text-slate-500">Patient Management System</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {currentUser.role === 'doctor' && pendingDischarges.length > 0 && (
              <button
                onClick={() => setCurrentView('discharge-review')}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:shadow-md transition-all"
              >
                <AlertCircle size={18} />
                {pendingDischarges.length} Pending Discharge{pendingDischarges.length !== 1 ? 's' : ''}
              </button>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Search and Actions */}
      <div className="p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search patients by name, ID, or room..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          {currentUser.role === 'nurse' && (
            <button
              onClick={() => setShowAddPatient(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
            >
              <Plus size={20} />
              Add Patient
            </button>
          )}
        </div>

        {/* Patient Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPatients.map((patient, idx) => (
            <div
              key={patient.id}
              className="patient-card bg-white rounded-2xl p-6 border-2 border-slate-100 hover:border-teal-300 hover:shadow-lg transition-all cursor-pointer"
              style={{ animationDelay: `${idx * 0.05}s` }}
              onClick={() => setSelectedPatient(patient.id)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-800 mb-1">{patient.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-slate-500 mono">
                    <span>{patient.id}</span>
                    <span>•</span>
                    <span>Room {patient.room}</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getConditionColor(patient.condition)}`}>
                  {patient.condition}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="text-xs text-slate-500 mb-1">Age / Gender</div>
                  <div className="text-sm font-semibold text-slate-800">{patient.age}y / {patient.gender}</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="text-xs text-slate-500 mb-1">Latest Temp</div>
                  {patient.temperatures.length > 0 ? (
                    <div className={`text-sm font-semibold ${getTemperatureStatus(patient.temperatures[0].value).color}`}>
                      {patient.temperatures[0].value}°C
                    </div>
                  ) : (
                    <div className="text-sm text-slate-400">Not recorded</div>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <div className="text-xs text-slate-500 mb-1">Diagnosis</div>
                <div className="text-sm font-medium text-slate-700">{patient.diagnosis}</div>
              </div>

              {patient.dischargeRequested && (
                <div className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg border border-amber-200 text-amber-700 text-xs mb-3">
                  <Clock size={14} />
                  <span>Discharge Pending</span>
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
                Admitted: {patient.admissionDate}
              </div>
            </div>
          ))}
        </div>

        {filteredPatients.length === 0 && (
          <div className="text-center py-16">
            <Users size={64} className="mx-auto mb-4 text-slate-300" />
            <h3 className="text-xl font-semibold text-slate-600 mb-2">No Patients Found</h3>
            <p className="text-slate-400">Try adjusting your search or add a new patient</p>
          </div>
        )}
      </div>

      {/* Add Patient Modal */}
      {showAddPatient && (currentUser.role === 'nurse' || currentUser.role === 'admin') && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Add New Patient</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Patient Name *</label>
                <input
                  type="text"
                  value={newPatientForm.name}
                  onChange={(e) => setNewPatientForm({ ...newPatientForm, name: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Age *</label>
                <input
                  type="number"
                  value={newPatientForm.age}
                  onChange={(e) => setNewPatientForm({ ...newPatientForm, age: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="45"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Gender *</label>
                <select
                  value={newPatientForm.gender}
                  onChange={(e) => setNewPatientForm({ ...newPatientForm, gender: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Room *</label>
                <select
                  value={newPatientForm.room}
                  onChange={(e) => setNewPatientForm({ ...newPatientForm, room: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="">Select Room</option>
                  {availableRooms.map(room => (
                    <option key={room} value={room}>{room}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Blood Type</label>
                <select
                  value={newPatientForm.bloodType}
                  onChange={(e) => setNewPatientForm({ ...newPatientForm, bloodType: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Allergies</label>
                <input
                  type="text"
                  value={newPatientForm.allergies}
                  onChange={(e) => setNewPatientForm({ ...newPatientForm, allergies: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="None"
                />
              </div>
            </div>
            <div className="text-sm text-slate-500 mb-2 p-3 bg-blue-50 rounded-lg border border-blue-100">
              <strong>Note:</strong> All patients are being treated for Viral Fever Infection (15% mortality rate). Diagnosis is automatically set.
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={addPatient}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
              >
                Add Patient
              </button>
              <button
                onClick={() => setShowAddPatient(false)}
                className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}