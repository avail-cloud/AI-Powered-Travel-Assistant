
import React, { useState } from 'react';

interface ItineraryFormProps {
  onSend: (text: string) => void;
  isLoading: boolean;
}

export const ItineraryForm: React.FC<ItineraryFormProps> = ({ onSend, isLoading }) => {
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [budget, setBudget] = useState('Mid-Range');
  const [interests, setInterests] = useState('');
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination || !startDate || !endDate || !interests) {
      setError('Please fill out all fields.');
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
        setError('End date must be after the start date.');
        return;
    }
    setError('');

    const formattedPrompt = `
- Destination: ${destination}
- Travel Dates: From ${startDate} to ${endDate}
- Budget: ${budget}
- Interests: ${interests}
    `;
    onSend(formattedPrompt.trim());
  };

  const isFormDisabled = isLoading;

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 rounded-xl p-4 flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="destination" className="block text-sm font-medium text-slate-300 mb-1">Destination</label>
          <input
            type="text"
            id="destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g., Paris, France"
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
            disabled={isFormDisabled}
          />
        </div>
         <div>
          <label htmlFor="budget" className="block text-sm font-medium text-slate-300 mb-1">Budget</label>
          <select
            id="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
            disabled={isFormDisabled}
          >
            <option>Budget-Friendly</option>
            <option>Mid-Range</option>
            <option>Luxury</option>
          </select>
        </div>
        <div>
          <label htmlFor="startDate" className="block text-sm font-medium text-slate-300 mb-1">Start Date</label>
          <input
            type="date"
            id="startDate"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            min={today}
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
            disabled={isFormDisabled}
          />
        </div>
        <div>
          <label htmlFor="endDate" className="block text-sm font-medium text-slate-300 mb-1">End Date</label>
          <input
            type="date"
            id="endDate"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            min={startDate || today}
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
            disabled={isFormDisabled}
          />
        </div>
      </div>
       <div>
          <label htmlFor="interests" className="block text-sm font-medium text-slate-300 mb-1">Interests & Preferences</label>
          <textarea
            id="interests"
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            placeholder="e.g., Art museums, hiking, local cuisine, nightlife"
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
            rows={3}
            disabled={isFormDisabled}
          />
        </div>
         {error && <p className="text-red-400 text-sm">{error}</p>}
      <button
        type="submit"
        disabled={isFormDisabled}
        className="bg-sky-500 text-white rounded-lg px-4 py-2.5 font-semibold transition-colors duration-200 enabled:hover:bg-sky-600 disabled:bg-slate-600 disabled:cursor-not-allowed w-full"
      >
        {isLoading ? 'Generating...' : 'Generate Itinerary'}
      </button>
    </form>
  );
};
