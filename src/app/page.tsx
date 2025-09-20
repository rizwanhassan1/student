"use client"; // This is necessary for client-side interactivity if you were to add it

import React from 'react';

// Sample student data
const students = [
  { id: 1, name: 'Alice Smith', age: 15, grade: '10th' },
  { id: 2, name: 'Bob Johnson', age: 16, grade: '11th' },
  { id: 3, name: 'Charlie Brown', age: 14, grade: '9th' },
  { id: 4, name: 'Diana Miller', age: 17, grade: '12th' },
];

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center text-blue-800 mb-8">School Student Data</h1>

      <div className="bg-white shadow-md rounded-lg p-6 max-w-2xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Current Students</h2>
        <ul className="space-y-4">
          {students.map(student => (
            <li key={student.id} className="border-b pb-4 last:border-b-0">
              <p className="text-lg font-medium text-gray-900">{student.name}</p>
              <p className="text-gray-600">Age: {student.age}</p>
              <p className="text-gray-600">Grade: {student.grade}</p>
            </li>
          ))}
        </ul>
      </div>

      <footer className="text-center text-gray-500 mt-12">
        &copy; {new Date().getFullYear()} My School App
      </footer>
    </div>
  );
};

export default HomePage;