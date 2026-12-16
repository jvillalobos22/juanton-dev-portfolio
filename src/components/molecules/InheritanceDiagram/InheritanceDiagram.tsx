import styles from "./InheritanceDiagram.module.scss";

interface INode {
  name: string;
  sub: string;
  y: number;
}

const SOURCE_X = 10;
const SOURCE_W = 150;
const SOURCE_H = 52;
const TEMPLATE = { x: 215, y: 172, w: 150, h: 76 };
const SERVICE_X = 420;
const SERVICE_W = 150;
const SERVICE_H = 56;
const CENTER_Y = TEMPLATE.y + TEMPLATE.h / 2;

const sources: INode[] = [
  { name: "skills/", sub: "grill · spec · tdd", y: 68 },
  { name: "standards/", sub: "lint · types · hooks", y: 184 },
  { name: "adr/", sub: "decision records", y: 300 },
];

const services: INode[] = [
  { name: "data-platform", sub: "running on OpenShift", y: 56 },
  { name: "web-app", sub: "infra in Terraform", y: 182 },
  { name: "first-api", sub: "delivered to SIT", y: 308 },
];

const sourcePath = (node: INode) => {
  const startX = SOURCE_X + SOURCE_W;
  const startY = node.y + SOURCE_H / 2;
  const endX = TEMPLATE.x;
  return `M${startX},${startY} C${startX + 30},${startY} ${endX - 30},${CENTER_Y} ${endX},${CENTER_Y}`;
};

const servicePath = (node: INode) => {
  const startX = TEMPLATE.x + TEMPLATE.w;
  const endX = SERVICE_X;
  const endY = node.y + SERVICE_H / 2;
  return `M${startX},${CENTER_Y} C${startX + 30},${CENTER_Y} ${endX - 30},${endY} ${endX},${endY}`;
};

/**
 * Animated diagram of the core claim: skills, standards and decision
 * records flow into one template repo, and every service inherits them.
 * Colors come from the site's CSS variables so it follows light/dark mode.
 */
const InheritanceDiagram = () => {
  return (
    <figure className={styles.figure}>
      <svg
        className={styles.svg}
        viewBox="0 0 580 420"
        role="img"
        aria-labelledby="inheritance-title inheritance-desc"
      >
        <title id="inheritance-title">How good practice is inherited</title>
        <desc id="inheritance-desc">
          Shared skills, team standards and architecture decision records flow
          into a single template repository. Every service is built from that
          template: a data platform running on OpenShift, a web application
          defined in
          Terraform, and a first API delivered to system integration testing.
        </desc>

        {/* Column labels */}
        <text x={SOURCE_X} y="34" className={styles.columnLabel}>
          01 / SHARED
        </text>
        <text x={TEMPLATE.x} y="34" className={styles.columnLabel}>
          02 / TEMPLATE
        </text>
        <text x={SERVICE_X} y="34" className={styles.columnLabel}>
          03 / SERVICES
        </text>

        {/* Connectors */}
        {sources.map((node) => (
          <path
            key={`p-${node.name}`}
            d={sourcePath(node)}
            className={styles.connector}
          />
        ))}
        {services.map((node) => (
          <path
            key={`p-${node.name}`}
            d={servicePath(node)}
            className={`${styles.connector} ${styles.connectorOut}`}
          />
        ))}

        {/* Packets travelling along the connectors */}
        <g className={styles.packets} aria-hidden="true">
          {sources.map((node, i) => (
            <rect
              key={`in-${node.name}`}
              width="8"
              height="8"
              x="-4"
              y="-4"
              className={styles.packet}
            >
              <animateMotion
                dur="2.4s"
                begin={`${i * 0.8}s`}
                repeatCount="indefinite"
                path={sourcePath(node)}
              />
            </rect>
          ))}
          {services.map((node, i) => (
            <rect
              key={`out-${node.name}`}
              width="8"
              height="8"
              x="-4"
              y="-4"
              className={`${styles.packet} ${styles.packetOut}`}
            >
              <animateMotion
                dur="2.4s"
                begin={`${1.2 + i * 0.8}s`}
                repeatCount="indefinite"
                path={servicePath(node)}
              />
            </rect>
          ))}
        </g>

        {/* Source nodes */}
        {sources.map((node, i) => (
          <g
            key={node.name}
            className={styles.node}
            style={{ animationDelay: `${0.2 + i * 0.12}s` }}
          >
            <rect
              x={SOURCE_X}
              y={node.y}
              width={SOURCE_W}
              height={SOURCE_H}
              className={styles.box}
            />
            <text x={SOURCE_X + 14} y={node.y + 22} className={styles.nodeName}>
              {node.name}
            </text>
            <text x={SOURCE_X + 14} y={node.y + 40} className={styles.nodeSub}>
              {node.sub}
            </text>
          </g>
        ))}

        {/* Template node */}
        <g className={styles.node} style={{ animationDelay: "0.6s" }}>
          <rect
            x={TEMPLATE.x + 6}
            y={TEMPLATE.y + 6}
            width={TEMPLATE.w}
            height={TEMPLATE.h}
            className={styles.shadow}
          />
          <rect
            x={TEMPLATE.x}
            y={TEMPLATE.y}
            width={TEMPLATE.w}
            height={TEMPLATE.h}
            className={styles.templateBox}
          />
          <text
            x={TEMPLATE.x + 14}
            y={TEMPLATE.y + 30}
            className={styles.templateName}
          >
            template-repo
          </text>
          <text
            x={TEMPLATE.x + 14}
            y={TEMPLATE.y + 52}
            className={styles.templateSub}
          >
            every repo starts here
          </text>
        </g>

        {/* Service nodes */}
        {services.map((node, i) => (
          <g
            key={node.name}
            className={styles.node}
            style={{ animationDelay: `${0.8 + i * 0.12}s` }}
          >
            <rect
              x={SERVICE_X}
              y={node.y}
              width={SERVICE_W}
              height={SERVICE_H}
              className={styles.box}
            />
            <rect
              x={SERVICE_X + SERVICE_W - 18}
              y={node.y + 10}
              width="8"
              height="8"
              className={styles.statusDot}
            />
            <text x={SERVICE_X + 14} y={node.y + 24} className={styles.nodeName}>
              {node.name}
            </text>
            <text x={SERVICE_X + 14} y={node.y + 42} className={styles.nodeSub}>
              {node.sub}
            </text>
          </g>
        ))}

        {/* Future service hint */}
        <g className={styles.node} style={{ animationDelay: "1.2s" }}>
          <rect
            x={SERVICE_X}
            y="378"
            width={SERVICE_W}
            height="30"
            className={styles.futureBox}
          />
          <text x={SERVICE_X + 14} y="398" className={styles.futureText}>
            + next-service
          </text>
        </g>

        <text x={SOURCE_X} y="398" className={styles.caption}>
          Good practice, inherited. Not optional.
        </text>
      </svg>
    </figure>
  );
};

export default InheritanceDiagram;
