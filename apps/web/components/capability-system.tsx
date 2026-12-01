import Image from "next/image";
import { services } from "@nexaris/content";

const networkPaths = [
  "M267 210 C224 190 218 84 184 84",
  "M333 210 C376 190 382 84 416 84",
  "M264 230 H184",
  "M336 230 H416",
  "M267 250 C224 270 218 376 184 376",
  "M333 250 C376 270 382 376 416 376",
];
const mobileNetworkPaths = [
  "M180 56 V88 H90 V111",
  "M180 56 V88 H270 V111",
  "M180 56 V162 H90 V185",
  "M180 56 V162 H270 V185",
  "M180 56 V236 H90 V259",
  "M180 56 V236 H270 V259",
];

export function CapabilitySystem() {
  return (
    <section
      className="capability-system"
      aria-labelledby="capability-system-title"
    >
      <h2 className="sr-only" id="capability-system-title">
        Seis áreas de servicio conectadas
      </h2>
      <div className="capability-system-head" aria-hidden="true">
        <span>SISTEMA NEXARIS / 01—06</span>
        <span>CAPACIDADES CONECTADAS</span>
      </div>
      <div className="capability-network">
        <svg
          className="capability-network-lines"
          viewBox="0 0 600 460"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          {networkPaths.map((path, index) => (
            <g key={path}>
              <path className="network-line" d={path} />
              <circle
                className="network-node"
                cx={index % 2 === 0 ? 184 : 416}
                cy={index < 2 ? 84 : index < 4 ? 230 : 376}
                r="3"
              />
            </g>
          ))}
          <circle className="network-core-ring" cx="300" cy="230" r="78" />
          <circle
            className="network-core-ring network-core-ring-inner"
            cx="300"
            cy="230"
            r="62"
          />
        </svg>
        <svg
          className="capability-network-lines capability-network-lines-mobile"
          viewBox="0 0 360 340"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          {mobileNetworkPaths.map((path) => (
            <path className="network-line" d={path} key={path} />
          ))}
        </svg>
        <div className="capability-core">
          <Image
            src="/brand/lockups/nexaris-horizontal-white-1400w.png"
            alt=""
            width={210}
            height={38}
            sizes="160px"
          />
          <span>ESTRATEGIA / DISEÑO / TECNOLOGÍA</span>
        </div>
        <div className="capability-node-list">
          {services.map((service) => (
            <div
              className={`capability-node capability-node-${service.number}`}
              key={service.slug}
              data-service={service.slug}
            >
              <span className="capability-node-number">{service.number}</span>
              <span className="capability-node-copy">
                <strong>{service.title}</strong>
                <small>{service.tags.join(" / ")}</small>
              </span>
              <span className="capability-node-mark" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
      <div className="capability-system-foot" aria-hidden="true">
        <span>UNA IDEA / MUCHAS POSIBILIDADES</span>
        <span>NEXARIS · WE ARE NEXT.</span>
      </div>
    </section>
  );
}
