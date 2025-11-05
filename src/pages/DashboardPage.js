import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import CalculatorGrid from '../components/common/CalculatorGrid'; // <-- 1. IMPORT THE NEW COMPONENT

// Mock data - in a real app, this would come from your state or an API
const botsData = [
  { name: 'Fury', weight: 110, electronics: 15, mechanical: 25 },
  { name: 'Vortex', weight: 120, electronics: 20, mechanical: 30 },
  { name: 'Raptor', weight: 100, electronics: 18, mechanical: 22 },
  { name: 'Goliath', weight: 150, electronics: 25, mechanical: 40 },
];

const materialData = [
    { name: 'Aluminum', value: 400 },
    { name: 'Steel', value: 300 },
    { name: 'Titanium', value: 300 },
    { name: 'Polycarbonate', value: 200 },
];
const COLORS = ['#4299E1', '#38B2AC', '#ECC94B', '#ED8936'];

function DashboardPage() {
  return (
    <div className="flex-1 p-8 overflow-y-auto bg-gray-200 rounded-tl-lg">
      <h2 className="text-3xl font-bold mb-8 text-gray-900">Bot Statistics Dashboard</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-lg flex items-center justify-between transition-transform transform hover:scale-105">
            <div>
                <p className="text-sm font-medium text-gray-500">Total Bots</p>
                <p className="text-3xl font-bold text-gray-900">4</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.657 7.343A8 8 0 0117.657 18.657z"></path></svg>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg flex items-center justify-between transition-transform transform hover:scale-105">
             <div>
                <p className="text-sm font-medium text-gray-500">Avg. Weight</p>
                <p className="text-3xl font-bold text-gray-900">120 kg</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
               <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01"></path></svg>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg flex items-center justify-between transition-transform transform hover:scale-105">
            <div>
                <p className="text-sm font-medium text-gray-500">Total Components</p>
                <p className="text-3xl font-bold text-gray-900">225</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
               <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
            </div>
        </div>
         <div className="bg-white p-6 rounded-xl shadow-lg flex items-center justify-between transition-transform transform hover:scale-105">
            <div>
                <p className="text-sm font-medium text-gray-500">Most Used Material</p>
                <p className="text-3xl font-bold text-gray-900">Aluminum</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
               <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
            </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="font-semibold text-lg text-gray-800 mb-4">Bot Weight vs Components</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={botsData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="electronics" stackId="a" fill="#8884d8" name="Electronics Parts" />
              <Bar dataKey="mechanical" stackId="a" fill="#82ca9d" name="Mechanical Parts" />
              <Bar dataKey="weight" fill="#ffc658" name="Weight (kg)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="font-semibold text-lg text-gray-800 mb-4">Material Distribution by Weight</h3>
          <ResponsiveContainer width="100%" height={300}>
             <PieChart>
                <Pie
                    data={materialData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={110}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                    {materialData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} kg`} />
                <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-4 text-gray-900">
          Essentials Guides & Calculators
        </h3>
        <CalculatorGrid />
      </div>  
    </div>
  );
}

export default DashboardPage;