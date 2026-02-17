import { Megaphone, CalendarDays, ArrowRight, X, MapPin, Clock, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import heroBanner from "@/assets/hero-banner.jpg";

type TagType = "All" | "Meeting" | "Event" | "Project" | "Post";

const tags: TagType[] = ["All", "Meeting", "Event", "Project", "Post"];

interface Announcement {
  id: number;
  title: string;
  date: string;
  venue?: string;
  content: string;
  tag: TagType;
  details: string;
  time?: string;
  attendees?: string;
}

const announcements: Announcement[] = [
  {
    id: 1,
    title: "Meeting Announcements",
    date: "February 19, 2026",
    time: "4:00 PM - Onwards",
    venue: "CB 36",
    attendees: "PSITS Officers, BSIT SG representative, SG Judicial, PSITS Adviser",
    content: "All PSITS members are invited to the Meeting. Attendance is required for all bonafide members.",
    tag: "Meeting",
    details: `
📋 AGENDA

👥 Attendance Monitoring
- PSITS Secretary: Justine Ann Mariano

🙏 Prayer
- Christine May Salcepuedes (1st Year Representative)

🎤 Opening Remarks
- President: Mabren Quiro

📖 Reading of Minutes
- Assistant Secretary: John Rhe Poblacion

🎭 Feedback on College Days
- PSITS Runway Modeling

💰 Financial Statement Update
- PSITS Secretary: Audrey Margarette Camaya

🛡️ Sanction Project

👕 ID Laces & T-Shirt Merch

📅 Annual Year Report Preparation

📂 PSITS Projects 2025–2026

🖌️ Canopy Project (Creatives and Developers)

🏆 Accomplishments
- Vice President: Ronimee Patsy Gascon

🎉 Year-End Party Planning

📌 Other Matters

⏰ Reminders

🔚 Closing Remarks
`,
  },
];

const Index = () => {
  const [activeTag, setActiveTag] = useState<TagType>("All");
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);

  const filtered = activeTag === "All" ? announcements : announcements.filter((a) => a.tag === activeTag);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <img
          src={heroBanner}
          alt="PSITS Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/60" />
        <div className="relative z-10 text-center px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-display font-black mb-4 tracking-tight">
            <span className="pink-gradient-text text-glow">PSITS</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-lg mx-auto mb-8 font-light">
            Philippine Society of Information Technology Students
          </p>
          <Link
            to="/officers"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg pink-gradient text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            Meet Our Officers <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Announcements */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Megaphone className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-3xl font-display font-bold">Announcements</h2>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTag === tag
                    ? "pink-gradient text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filtered.map((a, index) => (
              <article
                key={a.id}
                onClick={() => setSelectedAnnouncement(a)}
                className="rounded-xl border border-border bg-card p-6 card-glow-hover transition-all duration-300 animate-fade-in cursor-pointer group"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                    {a.tag}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CalendarDays className="h-3 w-3" />
                    {a.date}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {a.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {a.content}
                </p>
                <span className="inline-flex items-center gap-1 mt-3 text-xs font-medium text-primary">
                  Read more <ArrowRight className="h-3 w-3" />
                </span>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <p className="font-display text-lg">No announcements in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Detail Modal */}
      {selectedAnnouncement && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedAnnouncement(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 md:p-8 card-glow animate-fade-in max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedAnnouncement(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/10 text-primary mb-4">
              {selectedAnnouncement.tag}
            </span>

            <h2 className="font-display font-bold text-2xl mb-2">
              {selectedAnnouncement.title}
            </h2>

            <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
              <CalendarDays className="h-4 w-4" />
              {selectedAnnouncement.date}
            </div>

            {/* Meta info */}
            {(selectedAnnouncement.venue || selectedAnnouncement.time || selectedAnnouncement.attendees) && (
              <div className="flex flex-col gap-2 mb-6 p-4 rounded-xl bg-secondary/50 border border-border">
                {selectedAnnouncement.venue && (
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-foreground/80">{selectedAnnouncement.venue}</span>
                  </div>
                )}
                {selectedAnnouncement.time && (
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-foreground/80">{selectedAnnouncement.time}</span>
                  </div>
                )}
                {selectedAnnouncement.attendees && (
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-foreground/80">{selectedAnnouncement.attendees}</span>
                  </div>
                )}
              </div>
            )}

            {/* Details rendered line-by-line */}
            <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">
              {selectedAnnouncement.details}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
