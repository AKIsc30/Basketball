import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "/firebase.config";
import { useNavigate } from "react-router-dom";



export default function TeamBookingPage() {
  const [playerName, setPlayerName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  const teams = [
    { id: 1, name: "Lions", color: "bg-red-500" },
    { id: 2, name: "Eagles", color: "bg-blue-500" },
    { id: 3, name: "Sharks", color: "bg-green-500" },
    { id: 4, name: "Tigers", color: "bg-yellow-500" },
  ];

  const handleBooking = () => {
    if (!playerName || !email || !selectedTeam) return alert("Please fill all fields and select a team.");
    const booking = {
      id: Date.now(),
      name: playerName,
      email,
      team: selectedTeam.name,
    };
    setBookings([...bookings, booking]);
    setPlayerName("");
    setEmail("");
    setSelectedTeam(null);
  };
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/"); // 👈 Redirects to login page
    } catch (error) {
      console.error("Logout failed: ", error);
    }
  };

  return (
    <div className="inset-0  min-h-screen bg-cover bg-contain text-white flex flex-col items-center p-8 bg-no-repeat bg-center"
     style={{ backgroundImage: "url('bkw.jpg')" }}>
      <nav>
        <button
          onClick={handleLogout}
          className="flex bg-red-500 hover:bg-red-700 px-4 py-2 rounded-xl font-semibold"
        >
          Logout
        </button>
      </nav>
      <h1 className="text-3xl font-bold mb-6">🏀 Basketball Team Booking</h1>
      {/* Form */}
      <div className="bg-gray-800 opacity-70 backdrop-blur-md p-6 rounded-2xl shadow-2xl shadow-black/50 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Player Information</h2>
        <input
          type="text"
          placeholder="Your Name"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          className="w-full p-2 mb-3 rounded-lg text-white"
        />
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-3 rounded-lg text-white"
        />

        <h2 className="text-xl font-semibold mb-3">Select a Team</h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          {teams.map((team) => (
            <button
              key={team.id}
              onClick={() => setSelectedTeam(team)}
              className={`p-4 rounded-xl text-white font-bold ${team.color} ${selectedTeam?.id === team.id ? "ring-4 ring-white" : ""
                }`}
            >
              {team.name}
            </button>
          ))}
        </div>

        <button
          onClick={handleBooking}
          className="w-full bg-blue-900 hover:bg-slate-900 p-3 rounded-xl font-semibold"
        >
          Book Team
        </button>
      </div>

      {/* Bookings */}
      <div className="mt-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold mb-4">📋 Booked Players</h2>
        {bookings.length === 0 ? (
          <p className="text-black font-bold">No bookings yet.</p>
        ) : (
          <ul className="space-y-3">
            {bookings.map((b) => (
              <li
                key={b.id}
                className="bg-gray-800 p-4 rounded-xl flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">{b.name}</p>
                  <p className="text-sm text-gray-400">{b.email}</p>
                </div>
                <span className="px-3 py-1 bg-pink-600 rounded-lg text-sm font-bold">{b.team}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

