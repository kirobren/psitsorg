import { User, ChevronDown } from "lucide-react";
import { useState } from "react";

// Adviser
const adviser = { name: "Mr. Al Christo Fe Monarca", position: "PSITS Adviser", image: null };

// Executive Officers
const officers = [
  { name: "Mabren Quiro", position: "President", image: "bren.jpg" },
  { name: "Ronimee Patsy Gascon", position: "Vice President", image: "pats.jpg" },
  { name: "Justine Ann Mariano", position: "Secretary", image: "justine.jpg" },
  { name: "John Rhe Poblacion", position: "Assistant Secretary", image: "rhe.jpg" },
  { name: "Audrey Margarette Camaya", position: "Treasurer", image: "auds.jpg" },
  { name: "Charles Vincent Jablo", position: "Assistant Treasurer", image: "charles.jpg" },
  { name: "Allyn Joy Fullo", position: "Auditor", image: "allyn.jpg" },
  { name: "Lebron James De La Cruz", position: "P.I.O.", image: "james.jpg" },
  { name: "Denmar Daylisan", position: "Business Manager (resigned)", image: "den.jpg" },
  { name: "Leonard Duero", position: "Sergeant at Arms", image: "nardy.jpg" },
];

// Representatives
const representatives = [
  { name: "Hanna Mae Sotela", position: "4th Year Rep", image: "hanna.jpg" },
  { name: "Krisha Geacaniga", position: "3rd Year Rep", image: "rags.jpg" },
  { name: "Casey Marie Louis Barrido", position: "2nd Year Rep", image: "casey.jpg" },
  { name: "Rogin Ace Segurigan", position: "1st Year Rep", image: "ace.jpg" },
  { name: "Sofia Cordero", position: "1st Year Rep", image: "sof.jpg" },
  { name: "Christine May Salcepuedes", position: "1st Year Rep", image: "tin.jpg" },
  { name: "Ronalyn Cuaresma", position: "1st Year Rep", image: "yen.jpg" },
  { name: "Louie Jee Virayo", position: "1st Year Rep", image: "louie.jpg" },
];

// Committees
const committees = [
  {
    name: "The Canopy Creatives",
    members: [
      { name: "Alice Mendoza", position: "Creative Lead", image: null },
      { name: "Benito Cruz", position: "Graphic Designer", image: null },
      { name: "Carla Reyes", position: "Photographer", image: null },
    ],
  },
  {
    name: "Canopy Developers",
    members: [
      { name: "Daniel Ramos", position: "Lead Developer", image: null },
      { name: "Ella Soriano", position: "Frontend Developer", image: null },
      { name: "Felix Navarro", position: "Backend Developer", image: null },
    ],
  },
  {
    name: "Program Committee",
    members: [
      { name: "Gina Lopez", position: "Program Head", image: null },
      { name: "Hector Salazar", position: "Event Coordinator", image: null },
      { name: "Isabel Cruz", position: "Logistics Officer", image: null },
    ],
  },
];

// WITSG Officers (BSIT Representatives + Judicial)
const WITSGOfficers = [
  { name: "Carl John Bulacan", position: "BSIT SG Representative", image: "car.jpg" },
  { name: "James Freian Hapitan", position: "BSIT SG Judicial", image: "gi.jpg" },
];

// CREDO Officers
const CREDOOfficers = [
  { name: "Ronimee Patsy Gascon", position: "Auditor", image: "ron.jpg" },
  { name: "Lebron James De La Cruz", position: "BSIT Representative", image: "jame.jpg" },
  { name: "Mabren Quiro", position: "BSIT Representative", image: "mab.jpg" },
  { name: "Denmar Daylisan", position: "CREED Writer", image: "mar.jpg" },
  { name: "Justine Ann Mariano", position: "CREED Writer", image: "jey.jpg" },
];

// Previous Officers
const previousOfficers = [
  {
    year: "2024-2025",
    members: [
      { name: "John Doe", position: "President", image: null },
      { name: "Jane Smith", position: "Vice President", image: null },
      { name: "Mark Lee", position: "Secretary", image: null },
    ],
  },
  {
    year: "2023-2024",
    members: [
      { name: "Anna Cruz", position: "President", image: null },
      { name: "Brian Tan", position: "Vice President", image: null },
      { name: "Clara Santos", position: "Secretary", image: null },
    ],
  },
];

const Officers = () => {
  const [expandedPrevious, setExpandedPrevious] = useState(false);

  const renderPerson = (person: { name: string; position: string; image: string | null }) => (
    <div className="group flex flex-col items-center text-center animate-fade-in">
      <div className="relative mb-2 h-28 w-28 rounded-2xl bg-secondary overflow-hidden border-2 border-border group-hover:border-primary/50 transition-all duration-300 card-glow-hover flex items-center justify-center">
        {person.image ? (
          <img src={person.image} alt={person.name} className="h-full w-full object-cover" />
        ) : (
          <User className="h-12 w-12 text-muted-foreground" />
        )}
      </div>
      <h3 className="font-display font-semibold text-sm leading-tight">{person.name}</h3>
      <p className="text-xs text-primary mt-1 font-medium">{person.position}</p>
    </div>
  );

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
          Our <span className="pink-gradient-text">Organization</span>
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto mb-12">
          Meet the dedicated leaders driving PSITS forward this academic year.
        </p>

        {/* Adviser */}
        <div className="mb-12">
          <h2 className="text-2xl font-display font-bold mb-4">Adviser</h2>
          <div className="flex justify-center">{renderPerson(adviser)}</div>
        </div>

        {/* Executive Officers */}
        <div className="mb-12">
          <h2 className="text-2xl font-display font-bold mb-6">Executive Officers</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
            {officers.map((officer) => renderPerson(officer))}
          </div>
        </div>

        {/* Representatives */}
        <div className="mb-12">
          <h2 className="text-2xl font-display font-bold mb-6">Representatives</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
            {representatives.map((rep) => renderPerson(rep))}
          </div>
        </div>

        {/* WITSG Officers */}
        <div className="mb-12">
          <h2 className="text-2xl font-display font-bold mb-6">WITSG Officers</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
            {WITSGOfficers.map((member) => renderPerson(member))}
          </div>
        </div>

        {/* CREDO Officers */}
        <div className="mb-12">
          <h2 className="text-2xl font-display font-bold mb-6">CREDO Officials</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
            {CREDOOfficers.map((member) => renderPerson(member))}
          </div>
        </div>

        {/* Committees */}
        <div className="mb-12">
          <h2 className="text-2xl font-display font-bold mb-6">Committees</h2>
          <div className="flex flex-col md:flex-row md:justify-center gap-10 flex-wrap">
            {committees.map((committee) => (
              <div key={committee.name} className="text-center mb-8">
                <h3 className="font-display font-bold text-lg mb-4">{committee.name}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 justify-items-center">
                  {committee.members.map((member, idx) => renderPerson(member))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Previous Officers */}
        <div className="mb-12">
          <button
            onClick={() => setExpandedPrevious(!expandedPrevious)}
            className="flex items-center justify-center gap-2 text-primary font-bold text-lg mb-6 hover:underline"
          >
            Previous Officers
            <ChevronDown
              className={`h-5 w-5 transition-transform duration-200 ${
                expandedPrevious ? "rotate-180" : ""
              }`}
            />
          </button>
          {expandedPrevious &&
            previousOfficers.map((yearData) => (
              <div key={yearData.year} className="mb-8">
                <h4 className="font-display font-semibold text-xl mb-4">{yearData.year}</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
                  {yearData.members.map((member, idx) => renderPerson(member))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Officers;
