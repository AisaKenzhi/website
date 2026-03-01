'use client'

import { useState } from 'react'
import { Button, Card, Input, Badge } from '@portfolio-50/ui'

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const doctors = [
    { id: 1, name: 'Dr. Sarah Chen', specialty: 'Cardiologist', available: true, rating: 4.9 },
    { id: 2, name: 'Dr. Michael Ross', specialty: 'Dermatologist', available: true, rating: 4.8 },
    { id: 3, name: 'Dr. Emily Watson', specialty: 'Neurologist', available: false, rating: 4.9 },
    { id: 4, name: 'Dr. James Liu', specialty: 'General Practice', available: true, rating: 4.7 },
  ]

  const appointments = [
    { id: 1, doctor: 'Dr. Sarah Chen', date: 'Today, 2:00 PM', type: 'Video Call', status: 'upcoming' },
    { id: 2, doctor: 'Dr. Michael Ross', date: 'Tomorrow, 10:00 AM', type: 'In Person', status: 'confirmed' },
    { id: 3, doctor: 'Dr. Emily Watson', date: 'Mar 5, 3:30 PM', type: 'Video Call', status: 'pending' },
  ]

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-medical-light to-medical-main flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-medical-main">MediFlow</span>
          </div>
          <nav className="flex space-x-6">
            {['dashboard', 'doctors', 'appointments', 'records'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`capitalize ${activeTab === tab ? 'text-medical-main font-semibold' : 'text-gray-500'}`}
              >
                {tab}
              </button>
            ))}
          </nav>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">Medical Records</Button>
            <Button size="sm" className="bg-medical-main">Book Appointment</Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* AI Symptom Checker */}
        <Card className="mb-8 bg-gradient-to-r from-medical-light to-blue-50">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-full bg-medical-main/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-medical-main" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold mb-2">AI Symptom Checker</h2>
              <p className="text-gray-600 mb-4">Describe your symptoms and get preliminary assessment before consulting a doctor.</p>
              <div className="flex space-x-3">
                <Input placeholder="e.g., headache, fever, fatigue..." className="flex-1" />
                <Button className="bg-medical-main">Analyze Symptoms</Button>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Appointments */}
          <div className="lg:col-span-2">
            <Card>
              <h3 className="text-lg font-semibold mb-4">Upcoming Appointments</h3>
              <div className="space-y-4">
                {appointments.map((apt) => (
                  <div key={apt.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-medical-main/20 flex items-center justify-center">
                        <span className="text-medical-main font-semibold">{apt.doctor.split(' ').pop()?.[0]}</span>
                      </div>
                      <div>
                        <p className="font-medium">{apt.doctor}</p>
                        <p className="text-sm text-gray-500">{apt.date} • {apt.type}</p>
                      </div>
                    </div>
                    <Badge variant={apt.status === 'upcoming' ? 'success' : apt.status === 'confirmed' ? 'info' : 'warning'}>
                      {apt.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Health Stats */}
          <div>
            <Card>
              <h3 className="text-lg font-semibold mb-4">Health Metrics</h3>
              <div className="space-y-4">
                {[
                  { label: 'Heart Rate', value: '72', unit: 'bpm', icon: '❤️' },
                  { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', icon: '🩸' },
                  { label: 'Temperature', value: '98.6', unit: '°F', icon: '🌡️' },
                  { label: 'Steps Today', value: '8,432', unit: 'steps', icon: '👟' },
                ].map((metric) => (
                  <div key={metric.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{metric.icon}</span>
                      <span className="text-gray-600">{metric.label}</span>
                    </div>
                    <span className="font-semibold">{metric.value} <span className="text-xs text-gray-500">{metric.unit}</span></span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Available Doctors */}
        <Card className="mt-6">
          <h3 className="text-lg font-semibold mb-4">Available Doctors</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="p-4 border border-gray-200 rounded-lg hover:border-medical-main transition-colors cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-medical-light to-medical-main mx-auto mb-3 flex items-center justify-center text-xl font-bold text-white">
                  {doctor.name.split(' ').pop()?.[0]}
                </div>
                <p className="font-medium text-center">{doctor.name}</p>
                <p className="text-sm text-gray-500 text-center">{doctor.specialty}</p>
                <div className="flex items-center justify-center mt-2 space-x-2">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm font-medium">{doctor.rating}</span>
                </div>
                <Button
                  size="sm"
                  className={`w-full mt-3 ${doctor.available ? 'bg-medical-main' : 'bg-gray-300'}`}
                  disabled={!doctor.available}
                >
                  {doctor.available ? 'Book Now' : 'Unavailable'}
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </main>
  )
}
