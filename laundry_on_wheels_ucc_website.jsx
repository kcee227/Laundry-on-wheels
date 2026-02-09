import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone, MessageCircle, User, CreditCard } from "lucide-react";

export default function LaundryOnWheelsWebsite() {
  const [hostel, setHostel] = useState("");
  const [price, setPrice] = useState(50);
  const [loggedIn, setLoggedIn] = useState(false);
  const [orderStatus, setOrderStatus] = useState("No Active Order");

  const hostels = [
    { name: "Valco Hall Area", distance: 1 },
    { name: "Atlantic Hall Area", distance: 1 },
    { name: "Oguaa Hall Area", distance: 2 },
    { name: "Casely Hayford Hall Area", distance: 2 },
    { name: "Amamoma Hostels", distance: 3 },
    { name: "Kwaprow Hostels", distance: 4 },
    { name: "Apewosika Hostels", distance: 4 },
    { name: "Private Residence Near Campus", distance: 5 }
  ];

  const basePrice = 50;

  const handleHostelChange = (value) => {
    setHostel(value);
    const selected = hostels.find(h => h.name === value);
    if (selected) {
      setPrice(basePrice + selected.distance * 5);
    }
  };

  const simulateBooking = () => {
    setOrderStatus("Pickup Scheduled → Laundry Processing → Ready for Delivery");
  };

  const loginToggle = () => {
    setLoggedIn(!loggedIn);
  };

  const payWithMoMo = () => {
    alert("MoMo Payment Simulation Successful ✅");
  };

  const openWhatsApp = () => {
    window.open("https://wa.me/233000000000", "_blank");
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* NAVBAR */}
      <nav className="flex justify-between items-center p-6 shadow-md">
        <h1 className="text-2xl font-bold text-green-600">Laundry on Wheels</h1>
        <div className="space-x-6 hidden md:block">
          <a href="#services" className="hover:text-green-600">Services</a>
          <a href="#pricing" className="hover:text-green-600">Pricing</a>
          <a href="#booking" className="hover:text-green-600">Book Pickup</a>
          <a href="#tracking" className="hover:text-green-600">Track Order</a>
          <a href="#contact" className="hover:text-green-600">Help</a>
        </div>
        <Button onClick={loginToggle} className="bg-green-600 hover:bg-green-700 flex gap-2">
          <User size={16} /> {loggedIn ? "Logout" : "Student Login"}
        </Button>
      </nav>

      {/* HERO */}
      <section className="text-center py-20 px-6 bg-green-50">
        <h2 className="text-4xl font-bold mb-6">Fast Laundry Service for UCC Students</h2>
        <p className="max-w-2xl mx-auto text-lg">
          Affordable laundry pickup and delivery for students living on and around the University of Cape Coast campus.
        </p>
        <div className="mt-8 space-x-4">
          <Button className="bg-green-600 hover:bg-green-700">Book Now</Button>
          <Button variant="outline">View Prices</Button>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-16 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            ["Wash & Fold", "Professional washing and folding for everyday student wear."],
            ["Wash, Dry & Iron", "Complete laundry care perfect for presentations and events."],
            ["Express Service", "Same-day laundry service during exams or busy schedules."]
          ].map((s, i) => (
            <Card key={i} className="rounded-2xl shadow">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold mb-3">{s[0]}</h4>
                <p>{s[1]}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-16 px-6 bg-green-50">
        <h3 className="text-3xl font-bold text-center mb-12">Student Pricing</h3>
        <p className="text-center mb-6">Base Price: ₵50 (Distance may increase price slightly)</p>
      </section>

      {/* BOOKING */}
      <section id="booking" className="py-16 px-6 max-w-3xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-10">Book Hostel Pickup</h3>
        <Card className="rounded-2xl shadow">
          <CardContent className="p-8 space-y-6">
            <div>
              <label className="block mb-2 font-medium">Select Hostel / Pickup Location</label>
              <select
                className="w-full border rounded-xl p-3"
                value={hostel}
                onChange={(e) => handleHostelChange(e.target.value)}
              >
                <option value="">Choose Location</option>
                {hostels.map((h, i) => (
                  <option key={i} value={h.name}>{h.name}</option>
                ))}
              </select>
            </div>

            <div className="text-lg font-semibold text-green-600">
              Estimated Price: ₵{price}
            </div>

            <Button onClick={simulateBooking} className="w-full bg-green-600 hover:bg-green-700">
              Confirm Pickup Booking
            </Button>

            <Button onClick={payWithMoMo} className="w-full bg-yellow-500 hover:bg-yellow-600 flex gap-2 justify-center">
              <CreditCard size={16} /> Pay with MoMo (Simulation)
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* ORDER TRACKING */}
      <section id="tracking" className="py-16 px-6 max-w-3xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-6">Track Your Order</h3>
        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <p className="text-lg">Status:</p>
            <p className="text-xl font-semibold text-green-600 mt-2">{orderStatus}</p>
          </CardContent>
        </Card>
      </section>

      {/* HELP / WHATSAPP */}
      <section id="contact" className="py-16 px-6 max-w-4xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-8">Need Help?</h3>
        <div className="flex justify-center gap-6">
          <Button className="bg-green-600 hover:bg-green-700 flex gap-2">
            <MessageCircle /> Help Bot (Demo)
          </Button>
          <Button onClick={openWhatsApp} className="bg-green-500 hover:bg-green-600">
            WhatsApp Support
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-green-600 text-white text-center py-6">
        <p>© {new Date().getFullYear()} Laundry on Wheels – UCC Student Service</p>
      </footer>
    </div>
  );
}
