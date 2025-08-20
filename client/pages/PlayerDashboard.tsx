import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Filter,
  MapPin,
  Star,
  Clock,
  Calendar,
  User,
  Heart,
  Settings,
  LogOut,
  Grid,
  List,
  ArrowRight,
  Trophy,
  DollarSign,
} from "lucide-react";

interface Turf {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  amenities: string[];
  distance: string;
  availability: boolean;
}

const mockTurfs: Turf[] = [
  {
    id: "1",
    name: "Green Valley Sports Complex",
    location: "Downtown, City Center",
    price: 120,
    rating: 4.8,
    reviews: 156,
    image: "/placeholder.svg",
    amenities: ["Parking", "Washroom", "Lighting", "Seating"],
    distance: "2.5 km",
    availability: true,
  },
  {
    id: "2",
    name: "Champions Football Arena",
    location: "North Zone, Sports District",
    price: 150,
    rating: 4.9,
    reviews: 203,
    image: "/placeholder.svg",
    amenities: ["Parking", "Washroom", "Lighting", "Changing Room"],
    distance: "3.2 km",
    availability: true,
  },
  {
    id: "3",
    name: "Elite Turf Ground",
    location: "West Side, Stadium Area",
    price: 100,
    rating: 4.6,
    reviews: 89,
    image: "/placeholder.svg",
    amenities: ["Parking", "Washroom", "Lighting"],
    distance: "1.8 km",
    availability: false,
  },
  {
    id: "4",
    name: "Prime Sports Field",
    location: "East End, Recreation Zone",
    price: 135,
    rating: 4.7,
    reviews: 124,
    image: "/placeholder.svg",
    amenities: ["Parking", "Washroom", "Lighting", "Seating", "Cafeteria"],
    distance: "4.1 km",
    availability: true,
  },
];

interface Booking {
  id: string;
  turfName: string;
  date: string;
  time: string;
  status: "upcoming" | "completed" | "cancelled";
  price: number;
}

const mockBookings: Booking[] = [
  {
    id: "1",
    turfName: "Green Valley Sports Complex",
    date: "2024-01-15",
    time: "18:00 - 19:00",
    status: "upcoming",
    price: 120,
  },
  {
    id: "2",
    turfName: "Champions Football Arena",
    date: "2024-01-10",
    time: "16:00 - 17:00",
    status: "completed",
    price: 150,
  },
];

export default function PlayerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("browse");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const navigate = useNavigate();

  const sidebarItems = [
    {
      id: "browse",
      label: "Browse Turfs",
      icon: <Search className="w-5 h-5" />,
    },
    {
      id: "bookings",
      label: "My Bookings",
      icon: <Calendar className="w-5 h-5" />,
    },
    {
      id: "favorites",
      label: "Favorites",
      icon: <Heart className="w-5 h-5" />,
    },
    {
      id: "tournaments",
      label: "Tournaments",
      icon: <Trophy className="w-5 h-5" />,
    },
    { id: "profile", label: "Profile", icon: <User className="w-5 h-5" /> },
    {
      id: "settings",
      label: "Settings",
      icon: <Settings className="w-5 h-5" />,
    },
  ];

  const filterOptions = [
    "Available Now",
    "Under ₹100",
    "₹100-₹150",
    "Above ₹150",
    "High Rated (4.5+)",
    "Near Me (< 5km)",
  ];

  const filteredTurfs = mockTurfs.filter((turf) => {
    const matchesSearch =
      turf.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      turf.location.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedFilters.includes("Available Now") && !turf.availability)
      return false;
    if (selectedFilters.includes("Under ₹100") && turf.price >= 100)
      return false;
    if (
      selectedFilters.includes("₹100-₹150") &&
      (turf.price < 100 || turf.price > 150)
    )
      return false;
    if (selectedFilters.includes("Above ₹150") && turf.price <= 150)
      return false;
    if (selectedFilters.includes("High Rated (4.5+)") && turf.rating < 4.5)
      return false;
    if (
      selectedFilters.includes("Near Me (< 5km)") &&
      parseFloat(turf.distance) >= 5
    )
      return false;

    return true;
  });

  const renderBrowseTurfs = () => (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search turfs by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-black"
            />
          </div>

          <div className="flex items-center gap-4">
            {/* Filter Dropdown */}
            <div className="relative">
              <select
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-green-500 focus:border-green-500 text-black"
                onChange={(e) => {
                  const filter = e.target.value;
                  if (filter && !selectedFilters.includes(filter)) {
                    setSelectedFilters([...selectedFilters, filter]);
                  }
                }}
              >
                <option value="">Add Filter</option>
                {filterOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <Filter className="w-4 h-4 absolute right-2 top-3 text-gray-400 pointer-events-none" />
            </div>

            {/* View Mode Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-md ${viewMode === "grid" ? "bg-white shadow-sm" : ""}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-md ${viewMode === "list" ? "bg-white shadow-sm" : ""}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {selectedFilters.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {selectedFilters.map((filter) => (
              <span
                key={filter}
                className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {filter}
                <button
                  onClick={() =>
                    setSelectedFilters(
                      selectedFilters.filter((f) => f !== filter),
                    )
                  }
                  className="text-green-600 hover:text-green-800"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Turfs Grid/List */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
            : "space-y-4"
        }
      >
        {filteredTurfs.map((turf) => (
          <div
            key={turf.id}
            className={`bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer ${
              viewMode === "list" ? "flex items-center p-4" : "overflow-hidden"
            }`}
            onClick={() => navigate(`/turf/${turf.id}`)}
          >
            <div
              className={
                viewMode === "list" ? "w-24 h-24 flex-shrink-0" : "h-48"
              }
            >
              <img
                src={turf.image}
                alt={turf.name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            <div className={viewMode === "list" ? "ml-4 flex-1" : "p-4"}>
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 line-clamp-1">
                  {turf.name}
                </h3>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm text-gray-600">{turf.rating}</span>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{turf.location}</span>
              </div>

              <div className="flex items-center justify-between mb-3">
                <span className="text-lg font-bold text-green-600">
                  ₹{turf.price}/hr
                </span>
                <span className="text-sm text-gray-500">
                  {turf.distance} away
                </span>
              </div>

              <div className="flex flex-wrap gap-1 mb-3">
                {turf.amenities.slice(0, 3).map((amenity) => (
                  <span
                    key={amenity}
                    className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                  >
                    {amenity}
                  </span>
                ))}
                {turf.amenities.length > 3 && (
                  <span className="text-xs text-gray-500">
                    +{turf.amenities.length - 3} more
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span
                  className={`text-sm font-medium ${
                    turf.availability ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {turf.availability ? "Available" : "Not Available"}
                </span>
                <button className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700 transition-colors">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBookings = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          My Bookings
        </h2>

        <div className="space-y-4">
          {mockBookings.map((booking) => (
            <div
              key={booking.id}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {booking.turfName}
                  </h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {booking.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {booking.time}
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />₹{booking.price}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      booking.status === "upcoming"
                        ? "bg-green-100 text-green-800"
                        : booking.status === "completed"
                          ? "bg-gray-100 text-gray-800"
                          : "bg-red-100 text-red-800"
                    }`}
                  >
                    {booking.status.charAt(0).toUpperCase() +
                      booking.status.slice(1)}
                  </span>
                  {booking.status === "upcoming" && (
                    <button className="block mt-2 text-sm text-red-600 hover:text-red-800">
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "browse":
        return renderBrowseTurfs();
      case "bookings":
        return renderBookings();
      case "favorites":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            Favorites content coming soon...
          </div>
        );
      case "tournaments":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            Tournaments content coming soon...
          </div>
        );
      case "profile":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            Profile content coming soon...
          </div>
        );
      case "settings":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            Settings content coming soon...
          </div>
        );
      default:
        return renderBrowseTurfs();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white shadow-sm p-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <Grid className="w-6 h-6" />
          </button>
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm"></div>
            </div>
            <span className="text-xl font-bold text-gray-900">TurfAce</span>
          </Link>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <User className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`
          fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
        >
          <div className="p-6 border-b border-gray-200">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm"></div>
              </div>
              <span className="text-xl font-bold text-gray-900">TurfAce</span>
            </Link>
          </div>

          <nav className="p-4">
            <div className="space-y-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === item.id
                      ? "bg-green-100 text-green-700"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>

            <div className="border-t border-gray-200 mt-6 pt-6">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-red-600 hover:bg-red-50 transition-colors">
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </nav>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {sidebarItems.find((item) => item.id === activeTab)?.label}
              </h1>
              <p className="text-gray-600">
                {activeTab === "browse" &&
                  "Find and book the perfect turf for your game"}
                {activeTab === "bookings" &&
                  "Manage your upcoming and past bookings"}
                {activeTab === "favorites" &&
                  "Your saved turfs and preferred locations"}
                {activeTab === "tournaments" &&
                  "Join exciting tournaments and competitions"}
                {activeTab === "profile" &&
                  "Manage your account and preferences"}
                {activeTab === "settings" && "Configure your account settings"}
              </p>
            </div>

            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
