import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const items = [
  {
    id: 1,
    title: "JavaScript Basics",
    content: "Learn variables, functions, and loops in JavaScript.",
  },
  {
    id: 2,
    title: "React.js Overview",
    content: "Understand components, state, and props in React.",
  },
  {
    id: 3,
    title: "Node.js",
    content: "Basics of server-side development with Node.js.",
  },
  {
    id: 4,
    title: "Full-Stack Development",
    content: "Build full-stack apps with React and Node.js.",
  },
];

const Accordian = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  return (
    <>
      <div className="accordian-container">
        {items.map((item) => {
          return (
            <div
              className="accordian-items"
              onClick={() => {
                if (selectedItem === item.id) {
                  setSelectedItem(null);
                } else {
                  setSelectedItem(item.id);
                }
              }}
              key={item.id}
            >
              <div className="items">
                <p>{item.title}</p>
                {selectedItem === item.id ? <FaChevronUp /> : <FaChevronDown />}
              </div>
              <span>{selectedItem === item.id ? item.content : ""}</span>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Accordian;
