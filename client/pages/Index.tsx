import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Star,
  Camera,
  Trophy,
  DollarSign,
  Upload,
  Calendar,
  Settings,
  Users,
  Menu,
  X,
  ArrowRight,
  Shield,
  Clock,
} from "lucide-react";

type Mode = "player" | "owner";

export default function Index() {
  const [mode, setMode] = useState<Mode>("player");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const playerFeatures = [
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Easy Booking",
      description: "Book your favorite turf with just a few clicks",
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Ratings & Reviews",
      description: "Read reviews and rate your experience",
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Photos",
      description: "View high-quality photos before booking",
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Tournament Participation",
      description: "Join exciting tournaments and competitions",
    },
  ];

  const ownerFeatures = [
    {
      icon: <Upload className="w-6 h-6" />,
      title: "Add Turf",
      description: "List your turf and reach more players",
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Set Pricing",
      description: "Flexible pricing and availability management",
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Upload Pictures",
      description: "Showcase your turf with beautiful photos",
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location Pinning",
      description: "Help players find your turf easily",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm"></div>
              </div>
              <span className="text-xl font-bold text-gray-900">TurfAce</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className="text-gray-700 hover:text-green-600 font-medium"
              >
                Home
              </Link>
              <Link
                to="/how-it-works"
                className="text-gray-700 hover:text-green-600 font-medium"
              >
                How it Works
              </Link>
              <Link
                to="/login"
                className="text-gray-700 hover:text-green-600 font-medium"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Sign Up
              </Link>
            </nav>

            {/* Mode Toggle & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Mode Toggle */}
              <div className="hidden sm:flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setMode("player")}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    mode === "player"
                      ? "bg-white text-green-600 shadow-sm"
                      : "text-gray-600 hover:text-green-600"
                  }`}
                >
                  Player
                </button>
                <button
                  onClick={() => setMode("owner")}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    mode === "owner"
                      ? "bg-white text-green-600 shadow-sm"
                      : "text-gray-600 hover:text-green-600"
                  }`}
                >
                  Owner
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-green-600"
              >
                {isMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4">
              <div className="flex flex-col space-y-4">
                <Link
                  to="/"
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  Home
                </Link>
                <Link
                  to="/how-it-works"
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  How it Works
                </Link>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors w-fit"
                >
                  Sign Up
                </Link>
                {/* Mobile Mode Toggle */}
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setMode("player")}
                    className={`flex-1 px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                      mode === "player"
                        ? "bg-white text-green-600 shadow-sm"
                        : "text-gray-600 hover:text-green-600"
                    }`}
                  >
                    Player
                  </button>
                  <button
                    onClick={() => setMode("owner")}
                    className={`flex-1 px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                      mode === "owner"
                        ? "bg-white text-green-600 shadow-sm"
                        : "text-gray-600 hover:text-green-600"
                    }`}
                  >
                    Owner
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 lg:px-6">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Book the Perfect <span className="text-green-600">Turf</span>{" "}
                for Your Game
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                {mode === "player"
                  ? "Find and book premium turf facilities near you. Play with friends, join tournaments, and enjoy the best sporting experience."
                  : "List your turf, manage bookings, and grow your business. Connect with players and maximize your facility's potential."}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                  {mode === "player" ? "Book a Turf" : "List Your Turf"}
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-50 transition-colors">
                  Learn More
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">50+</div>
                  <div className="text-gray-600">Turfs Available</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">1000+</div>
                  <div className="text-gray-600">Happy Players</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">24/7</div>
                  <div className="text-gray-600">Support</div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-green-400 to-emerald-600 rounded-3xl p-8 transform rotate-3 shadow-2xl">
                <div className="bg-green-900 rounded-2xl h-96 flex items-center justify-center transform -rotate-3">
                  <div className="text-center text-white">
                    <Users className="w-20 h-20 mx-auto mb-4 opacity-80" />
                    <p className="text-lg font-medium">
                      Football Match in Progress
                    </p>
                    <p className="text-sm opacity-80">
                      Premium Turf Experience
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span className="font-semibold">4.9</span>
                </div>
                <p className="text-sm text-gray-600">Average Rating</p>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-green-500" />
                  <span className="font-semibold">24/7</span>
                </div>
                <p className="text-sm text-gray-600">Available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose TurfAce?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether you're a player looking for the perfect turf or an owner
              wanting to maximize your facility's potential, we've got you
              covered.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Player Features */}
            <div className="space-y-8">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  For Players
                </h3>
                <p className="text-gray-600">
                  Everything you need for an amazing sporting experience
                </p>
              </div>

              <div className="grid gap-6">
                {playerFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-6 bg-green-50 rounded-xl"
                  >
                    <div className="bg-green-600 text-white p-3 rounded-lg flex-shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Owner Features */}
            <div className="space-y-8">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  For Owners
                </h3>
                <p className="text-gray-600">
                  Powerful tools to manage and grow your turf business
                </p>
              </div>

              <div className="grid gap-6">
                {ownerFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-6 bg-emerald-50 rounded-xl"
                  >
                    <div className="bg-emerald-600 text-white p-3 rounded-lg flex-shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="container mx-auto px-4 lg:px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join thousands of players and owners who trust TurfAce for their
            sporting needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-50 transition-colors">
              {mode === "player" ? "Start Booking" : "List Your Turf"}
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/10 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Logo & Description */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <span className="text-xl font-bold">TurfAce</span>
              </div>
              <p className="text-gray-400">
                Your premier destination for turf booking and management.
                Connecting players with the best facilities.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Quick Links</h4>
              <div className="space-y-2">
                <Link
                  to="/"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </Link>
                <Link
                  to="/about"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  About
                </Link>
                <Link
                  to="/how-it-works"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  How it Works
                </Link>
                <Link
                  to="/contact"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </div>
            </div>

            {/* Support */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Support</h4>
              <div className="space-y-2">
                <Link
                  to="/help"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Help Center
                </Link>
                <Link
                  to="/faq"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  FAQ
                </Link>
                <Link
                  to="/terms"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
                <Link
                  to="/privacy"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Contact</h4>
              <div className="space-y-2 text-gray-400">
                <p>support@turfac.com</p>
                <p>+1 (555) 123-4567</p>
                <p>Available 24/7</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 TurfAce. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
