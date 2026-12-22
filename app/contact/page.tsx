"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MessageSquare, MapPin, Phone, Star } from "lucide-react";
import { toast } from "sonner";

const TEAM = [
  { name: "Amina Rahman", role: "Creator Relations", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" },
  { name: "Tariq Hasan", role: "Technical Support", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" },
  { name: "Nadia Islam", role: "Marketplace Quality", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" },
  { name: "Rafiq Ahmed", role: "Billing & Licensing", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" },
];

export default function ContactPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Support");
  const [message, setMessage] = useState("");
  const [contactInfo, setContactInfo] = useState({
    email: "support@pixelmart.dev",
    creatorEmail: "creators@pixelmart.dev",
    supportHours: "Sun–Thu, 9:00 AM – 6:00 PM (BST)",
    location: "Dhaka, Bangladesh",
  });

  useEffect(() => {
    apiFetch<{ data: any }>("/api/settings/footer")
      .then((res) => {
        if (res.data) {
          setContactInfo((prev) => ({
            email: res.data.email || prev.email,
            creatorEmail: res.data.creatorEmail || prev.creatorEmail,
            supportHours: res.data.supportHours || prev.supportHours,
            location: res.data.location || prev.location,
          }));
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiFetch("/api/contacts", {
        method: "POST",
        body: JSON.stringify({ firstName, lastName, email, topic, message }),
      });
      toast.success("Message sent! Our support team will get back to you within 24 hours.");
      setFirstName("");
      setLastName("");
      setEmail("");
      setMessage("");
    } catch (err: any) {
      toast.error(err.message || "Failed to send message.");
    }
  };

  return (
    <div className="bg-[#F4F0E8] text-[#25251F]">
      {/* 1. Header */}
      <section className="mx-auto max-w-4xl px-4 pt-14 pb-10 text-center sm:px-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#25251F] sm:text-5xl">
          Real support, from real experts — anytime you need it
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-[#55554F] sm:text-lg">
          Our dedicated team is here to help you with digital downloads, creator onboarding, and licensing.
        </p>
      </section>

      {/* 2. Team Strip */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {TEAM.map((member) => (
            <div key={member.name} className="overflow-hidden rounded-2xl border border-[#D8D0C2] bg-white">
              <img
                src={member.image}
                alt={member.name}
                className="aspect-square w-full object-cover grayscale"
              />
              <div className="p-4">
                <p className="font-bold text-[#25251F]">{member.name}</p>
                <p className="text-xs text-[#55554F]">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Contact Form + Direct Channels */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Form */}
          <Card className="lg:col-span-3">
            <CardContent className="p-6 sm:p-8">
              <h2 className="mb-1 text-xl font-extrabold text-[#25251F]">Send us a message</h2>
              <p className="mb-6 text-sm text-[#55554F]">We typically reply within one business day.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#25251F]">First name *</label>
                    <Input placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Last name *</label>
                    <Input placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Email *</label>
                  <Input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Topic</label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#D8D0C2] bg-white px-3 text-base text-[#25251F]"
                  >
                    <option value="General Support">General Support</option>
                    <option value="Order & Downloads">Order & Downloads</option>
                    <option value="Seller Onboarding">Seller Onboarding</option>
                    <option value="Licensing & Billing">Licensing & Billing</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#25251F]">Message *</label>
                  <textarea
                    rows={4}
                    placeholder="Leave us a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-[#D8D0C2] bg-white p-3 text-base text-[#25251F] focus:outline-none focus:ring-2 focus:ring-[#515A38]"
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="w-full">
                  Send message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Direct Channels */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-[#D8D0C2] bg-white p-6 space-y-5">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[#515A38]" />
                <div>
                  <h3 className="font-bold text-[#25251F]">Email support</h3>
                  <p className="text-sm text-[#55554F]">We&apos;ll get back to you within 24 hours.</p>
                  <p className="mt-1 text-sm font-semibold text-[#515A38]">{contactInfo.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 border-t border-[#D8D0C2] pt-4">
                <MessageSquare className="mt-0.5 h-5 w-5 text-[#515A38]" />
                <div>
                  <h3 className="font-bold text-[#25251F]">Creator team</h3>
                  <p className="text-sm text-[#55554F]">Questions about selling on PixelMart?</p>
                  <p className="mt-1 text-sm font-semibold text-[#515A38]">{contactInfo.creatorEmail}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 border-t border-[#D8D0C2] pt-4">
                <Phone className="mt-0.5 h-5 w-5 text-[#515A38]" />
                <div>
                  <h3 className="font-bold text-[#25251F]">Support hours</h3>
                  <p className="text-sm text-[#55554F]">{contactInfo.supportHours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 border-t border-[#D8D0C2] pt-4">
                <MapPin className="mt-0.5 h-5 w-5 text-[#515A38]" />
                <div>
                  <h3 className="font-bold text-[#25251F]">Office</h3>
                  <p className="text-sm text-[#55554F]">{contactInfo.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Testimonial */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-[#D8D0C2] bg-white p-8 text-center sm:p-10">
          <div className="mb-4 flex justify-center gap-1 text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-amber-500" />
            ))}
          </div>
          <p className="text-lg font-medium leading-relaxed text-[#25251F] sm:text-xl">
            &ldquo;PixelMart made selling our digital templates effortless. Support is fast, and the
            creator dashboard gives us everything we need.&rdquo;
          </p>
          <p className="mt-5 font-bold text-[#25251F]">Cara Valentine</p>
          <p className="text-sm text-[#55554F]">Product Manager</p>
        </div>
      </section>
    </div>
  );
}
