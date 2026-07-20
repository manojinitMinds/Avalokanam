"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LogIn, LogOut, Calendar, ClipboardList, MessageSquare,
  Mail, CheckCircle, XCircle, CreditCard, User,
} from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Input";
import { ClientDashboard } from "@/components/dashboard/ClientDashboard";
import type { Booking, IntakeForm, Message, EmailNotification, User as UserType } from "@/lib/types";
import { formatDate, formatTime, cn } from "@/lib/utils";
import {
  firstFieldError,
  loginFieldErrors,
  validateLoginPayload,
  type FieldErrors,
} from "@/lib/validation";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-blue-100 text-blue-800",
  rejected: "bg-red-100 text-red-800",
  paid: "bg-purple-100 text-purple-800",
  confirmed: "bg-green-100 text-green-800",
  completed: "bg-gray-100 text-gray-800",
};

export default function DashboardPage() {
  const [user, setUser] = useState<UserType | null>(null);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [loginFieldErrs, setLoginFieldErrs] = useState<FieldErrors>({});
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [intakes, setIntakes] = useState<IntakeForm[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [emails, setEmails] = useState<EmailNotification[]>([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [rejectReason, setRejectReason] = useState("");
  const [rejectingId, setRejectingId] = useState<string | null>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem("avalokanam_user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (user?.role === "therapist") {
      fetchAll();
    }
  }, [user]);

  async function fetchAll() {
    const [b, i, m, e] = await Promise.all([
      fetch("/api/bookings").then((r) => r.json()),
      fetch("/api/intakes").then((r) => r.json()),
      fetch("/api/messages").then((r) => r.json()),
      fetch("/api/emails").then((r) => r.json()),
    ]);
    setBookings(b);
    setIntakes(i);
    setMessages(m);
    setEmails(e);
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");

    const validationError = validateLoginPayload(loginForm);
    if (validationError) {
      setLoginError(validationError);
      return;
    }

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginForm),
    });

    const data = await res.json();
    if (!res.ok) {
      setLoginError(data.error || "Invalid email or password.");
      return;
    }
    setUser(data.user);
    sessionStorage.setItem("avalokanam_user", JSON.stringify(data.user));
  }

  function handleLogout() {
    setUser(null);
    sessionStorage.removeItem("avalokanam_user");
  }

  async function handleApprove(type: "booking" | "intake", id: string) {
    const endpoint = type === "booking" ? `/api/bookings/${id}/approve` : `/api/intakes/${id}/approve`;
    await fetch(endpoint, { method: "POST" });
    fetchAll();
  }

  async function handleReject(type: "booking" | "intake", id: string) {
    const endpoint = type === "booking" ? `/api/bookings/${id}/reject` : `/api/intakes/${id}/reject`;
    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reason: rejectReason }),
    });
    setRejectingId(null);
    setRejectReason("");
    fetchAll();
  }

  async function handleConfirmPayment(id: string) {
    await fetch(`/api/bookings/${id}/confirm-payment`, { method: "POST" });
    fetchAll();
  }

  async function handleConfirmIntakePayment(id: string) {
    await fetch(`/api/intakes/${id}/confirm-payment`, { method: "POST" });
    fetchAll();
  }

  async function markMessageRead(id: string) {
    await fetch(`/api/messages/${id}/read`, { method: "POST" });
    fetchAll();
  }

  if (!user) {
    return (
      <>
      <div className="pt-8 pb-8 text-center border-b border-border bg-warm-white">
        <p className="section-label mb-3">Portal</p>
        <h1 className="heading-display text-4xl">Dashboard Login</h1>
      </div>
      <div className="section-padding min-h-[50vh] flex items-center justify-center bg-soft-beige/30">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md p-8 rounded-3xl glass"
        >
          <div className="text-center mb-8">
            <User className="w-12 h-12 text-charcoal-muted mx-auto mb-4" />
            <p className="text-charcoal-muted text-sm">
              Sign in to access your therapy dashboard
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              label="Email"
              type="email"
              required
              error={loginFieldErrs.email}
              value={loginForm.email}
              onChange={(e) => {
                setLoginForm({ ...loginForm, email: e.target.value });
                setLoginFieldErrs((p) => {
                  const next = { ...p };
                  delete next.email;
                  return next;
                });
                setLoginError("");
              }}
            />
            <Input
              label="Password"
              type="password"
              required
              error={loginFieldErrs.password}
              value={loginForm.password}
              onChange={(e) => {
                setLoginForm({ ...loginForm, password: e.target.value });
                setLoginFieldErrs((p) => {
                  const next = { ...p };
                  delete next.password;
                  return next;
                });
                setLoginError("");
              }}
            />
            {loginError && <p className="text-sm text-rose">{loginError}</p>}
            <Button type="submit" className="w-full">
              <LogIn className="w-4 h-4" />
              Sign In
            </Button>
          </form>

          <div className="mt-6 p-4 rounded-xl bg-lavender-light/30 text-sm text-charcoal-light">
            <p className="font-medium text-charcoal mb-1">Demo Credentials</p>
            <p>Therapist: yasashree@avalokanam.com / therapist123</p>
          </div>
        </motion.div>
      </div>
      </>
    );
  }

  if (user.role === "client") {
    return <ClientDashboard user={user} onLogout={handleLogout} />;
  }

  const pendingBookings = bookings.filter((b) => b.status === "pending");
  const pendingIntakes = intakes.filter((i) => i.status === "pending");
  const unreadMessages = messages.filter((m) => !m.read);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "bookings", label: `Bookings (${bookings.length})` },
    { id: "intakes", label: `Intakes (${intakes.length})` },
    { id: "messages", label: `Messages (${unreadMessages.length})` },
    { id: "emails", label: `Emails (${emails.length})` },
  ];

  return (
    <div className="section-padding pt-[calc(5rem+env(safe-area-inset-top))] sm:pt-24 bg-warm-white">
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="heading-display text-2xl sm:text-3xl md:text-4xl">
              Therapist Dashboard
            </h1>
            <p className="text-charcoal-light">W. Yasashree · II अवलोकनम् II</p>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4" /> Sign Out
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeTab === tab.id
                  ? "bg-lavender-dark text-warm-white"
                  : "bg-beige/50 text-charcoal-light hover:bg-beige"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Pending Bookings", count: pendingBookings.length, icon: Calendar, color: "lavender" },
              { label: "Pending Intakes", count: pendingIntakes.length, icon: ClipboardList, color: "sage" },
              { label: "Unread Messages", count: unreadMessages.length, icon: MessageSquare, color: "rose" },
              { label: "Emails Sent", count: emails.length, icon: Mail, color: "muted-blue" },
            ].map((stat) => (
              <div key={stat.label} className="p-6 rounded-2xl bg-warm-white border border-beige/50">
                <stat.icon className="w-6 h-6 text-lavender-dark mb-3" />
                <p className="text-3xl font-semibold text-charcoal">{stat.count}</p>
                <p className="text-sm text-charcoal-light">{stat.label}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "bookings" && (
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <p className="text-charcoal-light text-center py-12">No bookings yet.</p>
            ) : (
              bookings.map((booking) => (
                <div key={booking.id} className="p-6 rounded-2xl bg-warm-white border border-beige/50">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-medium text-charcoal">{booking.clientName}</h3>
                      <p className="text-sm text-charcoal-light">{booking.clientEmail} · {booking.clientPhone}</p>
                      <p className="text-sm text-charcoal-light mt-2">
                        {formatDate(booking.date)} at {formatTime(booking.time)} · {booking.sessionType}
                      </p>
                      {booking.concern && (
                        <p className="text-sm text-charcoal-light mt-1">Concern: {booking.concern}</p>
                      )}
                    </div>
                    <span className={cn("text-xs font-medium px-3 py-1 rounded-full capitalize", statusColors[booking.status])}>
                      {booking.status}
                    </span>
                  </div>

                  {booking.status === "pending" && (
                    <div className="flex gap-3 mt-4">
                      <Button size="sm" variant="secondary" onClick={() => handleApprove("booking", booking.id)}>
                        <CheckCircle className="w-4 h-4" /> Approve
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setRejectingId(booking.id)}>
                        <XCircle className="w-4 h-4" /> Reject
                      </Button>
                    </div>
                  )}

                  {booking.status === "approved" && (
                    <Button size="sm" variant="secondary" className="mt-4" onClick={() => handleConfirmPayment(booking.id)}>
                      <CreditCard className="w-4 h-4" /> Confirm Payment Received
                    </Button>
                  )}

                  {rejectingId === booking.id && (
                    <div className="mt-4 space-y-3">
                      <Textarea
                        label="Reason for rejection (optional)"
                        rows={2}
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                      />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleReject("booking", booking.id)}>Confirm Reject</Button>
                        <Button size="sm" variant="ghost" onClick={() => setRejectingId(null)}>Cancel</Button>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "intakes" && (
          <div className="space-y-4">
            {intakes.length === 0 ? (
              <p className="text-charcoal-light text-center py-12">No intake forms yet.</p>
            ) : (
              intakes.map((intake) => (
                <div key={intake.id} className="p-6 rounded-2xl bg-warm-white border border-beige/50">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-medium text-charcoal">{intake.name}</h3>
                      <p className="text-sm text-charcoal-light">{intake.email} · {intake.phone}</p>
                      <p className="text-sm text-charcoal-light mt-2">
                        {intake.sessionType} · Preferred: {intake.preferredTiming || "Not specified"}
                      </p>
                      <p className="text-sm text-charcoal mt-2">{intake.concern}</p>
                      {intake.additionalNotes && (
                        <p className="text-sm text-charcoal-light mt-1">Notes: {intake.additionalNotes}</p>
                      )}
                    </div>
                    <span className={cn("text-xs font-medium px-3 py-1 rounded-full capitalize", statusColors[intake.status])}>
                      {intake.status}
                    </span>
                  </div>

                  {intake.status === "pending" && (
                    <div className="flex gap-3 mt-4">
                      <Button size="sm" variant="secondary" onClick={() => handleApprove("intake", intake.id)}>
                        <CheckCircle className="w-4 h-4" /> Approve
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setRejectingId(intake.id)}>
                        <XCircle className="w-4 h-4" /> Reject
                      </Button>
                    </div>
                  )}

                  {(intake.status === "approved" || intake.status === "paid") && (
                    <Button size="sm" variant="secondary" className="mt-4" onClick={() => handleConfirmIntakePayment(intake.id)}>
                      <CreditCard className="w-4 h-4" /> Confirm Payment Received
                    </Button>
                  )}

                  {rejectingId === intake.id && (
                    <div className="mt-4 space-y-3">
                      <Textarea
                        label="Reason for rejection (optional)"
                        rows={2}
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                      />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleReject("intake", intake.id)}>Confirm Reject</Button>
                        <Button size="sm" variant="ghost" onClick={() => setRejectingId(null)}>Cancel</Button>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "messages" && (
          <div className="space-y-4">
            {messages.length === 0 ? (
              <p className="text-charcoal-light text-center py-12">No messages yet.</p>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => !msg.read && markMessageRead(msg.id)}
                  onKeyDown={(e) => e.key === "Enter" && !msg.read && markMessageRead(msg.id)}
                  className={cn("p-6 rounded-2xl border cursor-pointer", msg.read ? "bg-cream border-beige/50" : "bg-warm-white border-lavender/30")}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-medium text-charcoal">{msg.subject}</h3>
                      <p className="text-sm text-charcoal-light">{msg.senderName} · {msg.senderEmail}</p>
                    </div>
                    {!msg.read && (
                      <span className="text-xs font-medium bg-lavender-light text-lavender-dark px-2 py-1 rounded-full">New</span>
                    )}
                  </div>
                  <p className="text-charcoal-light leading-relaxed mt-3">{msg.content}</p>
                  <p className="text-xs text-charcoal-light/60 mt-3">
                    {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "emails" && (
          <div className="space-y-4">
            {emails.length === 0 ? (
              <p className="text-charcoal-light text-center py-12">No emails sent yet.</p>
            ) : (
              emails.map((email) => (
                <div key={email.id} className="p-6 rounded-2xl bg-warm-white border border-beige/50">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-medium text-charcoal">{email.subject}</h3>
                      <p className="text-sm text-charcoal-light">To: {email.to}</p>
                    </div>
                    <span className="text-xs font-medium bg-muted-blue-light text-muted-blue-dark px-2 py-1 rounded-full capitalize">
                      {email.type}
                    </span>
                  </div>
                  <pre className="text-sm text-charcoal-light mt-3 whitespace-pre-wrap font-sans leading-relaxed">
                    {email.body}
                  </pre>
                  <p className="text-xs text-charcoal-light/60 mt-3">
                    Sent: {new Date(email.sentAt).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
