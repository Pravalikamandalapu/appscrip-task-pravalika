import { useState } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState({});

  const toggle = (title) =>
    setOpen((prev) => ({ ...prev, [title]: !prev[title] }));

  const filters = [
    {
      title: "CUSTOMIZABLE",
      type: "checkbox",
    },
    {
      title: "IDEAL FOR",
      options: ["All", "Men", "Women", "Baby & Kids"],
    },
    {
      title: "OCCASION",
      options: ["All"],
    },
    {
      title: "WORK",
      options: ["All"],
    },
    {
      title: "FABRIC",
      options: ["All"],
    },
    {
      title: "SEGMENT",
      options: ["All"],
    },
    {
      title: "SUITABLE FOR",
      options: ["All"],
    },
    {
      title: "RAW MATERIALS",
      options: ["All"],
    },
    {
      title: "PATTERN",
      options: ["All"],
    },
  ];

  return (
    <aside className="sidebar">
      {filters.map((filter, idx) => (
        <div key={idx} className="filter-section">
          {/* CUSTOMIZABLE STYLE */}
          {filter.title === "CUSTOMIZABLE" ? (
            <div className="customizable-box">
              <input type="checkbox" id="customizable" />
              <label htmlFor="customizable">CUSTOMIZABLE</label>
            </div>
          ) : (
            <>
              <button
                className="filter-header"
                onClick={() => toggle(filter.title)}
              >
                <span>{filter.title}</span>
                <span className="arrow">{open[filter.title] ? "▾" : "▸"}</span>
              </button>

              {open[filter.title] && (
                <div className="filter-options">
                  {filter.options.map((opt, i) => (
                    <label key={i} className="option">
                      <input type="radio" name={filter.title} /> {opt}
                    </label>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      ))}

      <style jsx>{`
        .sidebar {
          padding: 10px 12px;
          border-right: 1px solid #eee;
          font-family: "Poppins", sans-serif;
        }

        .filter-section {
          border-bottom: 1px solid #eee;
          padding: 8px 0;
        }

        .customizable-box {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 0;
        }

        .customizable-box input {
          width: 16px;
          height: 16px;
          accent-color: #111;
          cursor: pointer;
        }

        .customizable-box label {
          font-weight: 600;
          text-transform: uppercase;
          font-size: 13px;
          letter-spacing: 0.3px;
          color: #111;
          cursor: pointer;
        }

        .filter-header {
          background: none;
          border: none;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          text-transform: uppercase;
          color: #111;
          padding: 4px 0;
        }

        .arrow {
          font-size: 12px;
        }

        .filter-options {
          margin-top: 6px;
          padding-left: 4px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .option {
          font-size: 13px;
          color: #333;
        }

        input[type="radio"] {
          margin-right: 6px;
          accent-color: #111;
        }
      `}</style>
    </aside>
  );
}
