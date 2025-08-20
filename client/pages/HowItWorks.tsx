import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Calendar,
  CreditCard,
  PlayCircle,
  Upload,
  Settings,
  Users,
  TrendingUp,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";

export default function HowItWorks() {
  const playerSteps = [
    {
      icon: <Search className="w-8 h-8" />,
      title: "Search & Browse",
      description:
        "Find turfs near you using our smart search and filter options. View photos, amenities, and pricing.",
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Select Date & Time",
      description:
        "Choose your preferred date and time slot. Check real-time availability and pricing.",
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Book & Pay",
      description:
        "Secure your booking with instant payment. Get confirmation with QR code and booking details.",
    },
    {
      icon: <PlayCircle className="w-8 h-8" />,
      title: "Play & Enjoy",
      description:
        "Arrive at the turf and enjoy your game. Rate and review your experience after playing.",
    },
  ];

  const ownerSteps = [
    {
      icon: <Upload className="w-8 h-8" />,
      title: "List Your Turf",
      description:
        "Create a detailed listing with photos, amenities, and location details. Make your turf stand out.",
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Set Pricing & Availability",
      description:
        "Configure flexible pricing, manage time slots, and set availability calendars.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Accept Bookings",
      description:
        "Receive instant notifications for new bookings. Manage requests and communicate with players.",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Grow Your Business",
      description:
        "Track analytics, manage reviews, and organize tournaments to maximize your turf's potential.",
    },
  ];

  const benefits = [
    "Real-time booking system",
    "Secure payment processing",
    "24/7 customer support",
    "Review and rating system",
    "Mobile-friendly platform",
    "Tournament organization",
    "Analytics and insights",
    "Multi-language support",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm"></div>
              </div>
              <span className="text-xl font-bold text-gray-900">TurfAce</span>
            </Link>

            {/* Back Button */}
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 lg:px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            How TurfAce Works
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Whether you're a player looking to book a turf or an owner wanting
            to list your facility, our platform makes it simple and efficient
            for everyone.
          </p>
        </div>
      </section>

      {/* Player Journey */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              For Players
            </h2>
            <p className="text-lg text-gray-600">
              Book your perfect turf in 4 simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {playerSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {step.icon}
                </div>
                <div className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Owner Journey */}
      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              For Turf Owners
            </h2>
            <p className="text-lg text-gray-600">
              Start earning from your turf in 4 easy steps
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {ownerSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-emerald-100 text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {step.icon}
                </div>
                <div className="bg-emerald-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose TurfAce?
            </h2>
            <p className="text-lg text-gray-600">
              Packed with features to enhance your experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-green-50 rounded-lg"
              >
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{benefit}</span>
              </div>
            ))}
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
            <Link
              to="/signup"
              className="bg-white text-green-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Sign Up Now
            </Link>
            <Link
              to="/login"
              className="border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 lg:px-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm"></div>
            </div>
            <span className="text-xl font-bold">TurfAce</span>
          </div>
          <p className="text-gray-400">
            &copy; 2024 TurfAce. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
