import { FileText, Calendar, ChevronDown } from "lucide-react";
import { useState } from "react";

interface Meeting {
  id: number;
  title: string;
  date: string;
  summary: string;
  agenda: string[];
  fileUrl?: string; // URL for downloadable file
}

const meetingMinutes: Meeting[] = [
  {
    id: 1,
    title: "PSITS February Meeting",
    date: "February 19, 2026",
    summary: "Discussed upcoming events, officer updates, and annual projects.",
    agenda: [
      "Attendance Monitoring",
      "Prayer",
      "Opening Remarks",
      "Reading of Minutes",
      "College Days Feedback",
      "Financial Statement Update",
      "Sanction Project",
      "ID Laces & T-Shirt Merch",
      "Annual Year Report Preparation",
      "PSITS Projects 2025-2026",
      "Canopy Project (Creatives & Developers)",
      "Accomplishments",
      "Year-End Party Planning",
      "Other Matters",
      "Reminders",
      "Closing Remarks",
    ],
    fileUrl: "/files/PSITS_February_Meeting.pdf", // example file path
  },
];

const Minutes = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Meeting <span className="pink-gradient-text">Minutes</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Stay updated with decisions and discussions from our meetings.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {meetingMinutes.map((meeting, index) => (
            <div
              key={meeting.id}
              className="rounded-xl border border-border bg-card overflow-hidden card-glow-hover transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() =>
                  setExpandedId(expandedId === meeting.id ? null : meeting.id)
                }
                className="w-full flex items-center justify-between p-5 text-left hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">
                      {meeting.title}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {meeting.date}
                    </div>
                  </div>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-muted-foreground shrink-0 transition-transform duration-200 ${
                    expandedId === meeting.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {expandedId === meeting.id && (
                <div className="px-5 pb-5 pt-0 border-t border-border">
                  <p className="text-sm text-muted-foreground mt-4 mb-4">
                    {meeting.summary}
                  </p>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                    Agenda
                  </h4>
                  <ul className="space-y-2 mb-4">
                    {meeting.agenda.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-foreground/80"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Download file button */}
                  {meeting.fileUrl && (
                    <a
                      href={meeting.fileUrl}
                      download
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                      Download Minutes
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Minutes;
