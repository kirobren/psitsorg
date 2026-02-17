PSITS Organization Website
Overview

This project is a web-based organizational page for the PSITS (Program Society / Student Organization) at WIT. It showcases the current academic year’s leadership team, committees, and previous officers in a visually engaging format.

The website is built using:

React / Next.js

Tailwind CSS

Lucide React Icons for user and interactive elements

Features

Organizational Hierarchy

Adviser

Executive Officers

Representatives

Committees with member details (name, position, and image)

WITSG Officers (BSIT Representatives and Judicial)

Previous Officers Section

Expandable list of officers from previous academic years

Dynamic Visuals

Animated entry for officers

Hover effects with glow borders

Collapsible sections for previous officers

Responsive Design

Fully responsive for mobile, tablet, and desktop devices

Grid layout adapts to screen size

Customizable Background

Option to set a homepage background image

Supports overlay for text readability

Folder Structure
/public
  /images
    - adviser.jpg
    - officers/
    - committees/
    - previous/
    
/src
  /components
    - Officers.tsx
  /pages
    - index.tsx
  /styles
    - globals.css


public/images – store all user photos and background images

components/Officers.tsx – main component for rendering organization structure

pages/index.tsx – homepage

styles/globals.css – Tailwind global styles

How to Add Images

Save the image inside /public/images or a subfolder.

Update the image property for a member, adviser, or officer:

const adviser = {
  name: "Mr. Al Christo Fe Monarca",
  position: "PSITS Adviser",
  image: "/images/adviser.jpg", // path relative to public folder
};


For committees, update the members array:

{
  name: "Alice Mendoza",
  position: "Creative Lead",
  image: "/images/committees/alice.jpg",
}

How to Change Homepage Background

Place your background image in /public/images.

In Officers.tsx, update the top-level container:

<div
  className="relative min-h-screen pt-24 pb-16"
  style={{ backgroundImage: "url('/images/homepage-bg.jpg')" }}
>
  ...
</div>


Optional: Add bg-cover bg-center or a semi-transparent overlay for readability.

How to View Previous Officers

Click the Previous Officers button to expand the section.

Displays past officers by academic year with name, position, and optional image.

Customization Tips

Colors: Update Tailwind classes like bg-primary, text-primary, or pink-gradient-text in your CSS.

Animations: Adjust animate-fade-in or transition classes for entry animations.

Committees: Add/remove committees or members in the committees array.

New Officers: Add new members in the officers or representatives arrays.

Future Enhancements

Add downloadable meeting minutes for transparency

Integrate dynamic CMS to automatically update officer info

Add multi-language support for inclusivity

Include contact form or social media links

License

This project is for academic purposes and personal portfolio. All images and member info are fictional or authorized.