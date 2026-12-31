import { education, experience, publications } from "../data/background";

function Rows({ heading, items, projects, onNavigate }) {
  return (
    <div className="bg-block">
      <h3 className="bg-heading">{heading}</h3>
      <div className="bg-table">
        {items.map((item) => (
          <div className="bg-row" key={item.dates + item.title}>
            <div className="bg-dates">{item.dates}</div>
            <div className="bg-info">
              <h4>
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
                ) : (
                  item.title
                )}
              </h4>
              <p className="bg-place">{item.place}</p>
              <p className="bg-detail">{item.detail}</p>
              {item.projects && (
                <div className="bg-links">
                  {item.projects
                    .map((id) => projects.find((p) => p.id === id))
                    .filter(Boolean)
                    .map((p) => (
                      <button key={p.id} onClick={() => onNavigate("project", p)}>{p.title}</button>
                    ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Background({ projects, onNavigate }) {
  const shared = { projects, onNavigate };
  return (
    <section className="background-section" id="background">
      <h2 className="section-title">Background</h2>
      <Rows heading="Education" items={education} {...shared} />
      <Rows heading="Experience" items={experience} {...shared} />
      <Rows heading="Publications" items={publications} {...shared} />
    </section>
  );
}
