// Ring radii, innermost first, as a percentage of the orbit's width.
const radii = [17.1, 26.4, 35.7, 45];
const spins = ["44s", "58s", "50s", "76s"];

// The whole stack as one circular loader: each ring fills in turn, lighting its
// tools as it passes. Decorative, because the list below it names every tool.
export const Orbit = ({ layers }) => (
  <div aria-hidden="true" className="orbit draw live">
    {layers.map(({ key, items }, layer) => (
      <div
        key={key}
        className="orbit-ring"
        style={{
          "--r": radii[layer],
          "--layer": layer,
          "--spin": spins[layer],
          "--way": layer % 2 ? "reverse" : "normal",
          "--unway": layer % 2 ? "normal" : "reverse",
        }}
      >
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="50" />
          <circle className="orbit-load" cx="50" cy="50" r="50" pathLength="1" />
        </svg>

        {items.map(({ name, image, icon: Icon }, index) => (
          <span
            key={name}
            className="orbit-slot"
            style={{
              "--angle": `${(index / items.length) * 360}deg`,
              "--at": index / items.length,
              "--i": layer * 4 + index,
            }}
          >
            <span className="enter block">
              <span className="orbit-item">
                <span className="tech-chip">
                  {image ? <img src={image} alt="" /> : <Icon strokeWidth={1.8} />}
                </span>
                <span className="orbit-name">{name}</span>
              </span>
            </span>
          </span>
        ))}
      </div>
    ))}

    <div className="orbit-core">
      <img
        src="/images/portrait-560.webp"
        alt=""
        width="560"
        height="700"
        loading="lazy"
      />
    </div>
  </div>
);
