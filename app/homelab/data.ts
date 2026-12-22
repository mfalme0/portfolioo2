export type HomelabServer = {
  slug: "super-potato" | "dietpotato";
  name: string;
  subtitle: string;
  os: string;
  cpu: string;
  ram: string;
  storage: string;
  role: string;
  image: { src: string; alt: string; width: number; height: number };
  summary: string;
  exposed: string[];
  groups: { title: string; description: string; services: string[] }[];
  pulseServices: string[];
};

/**
 * Service artwork lives in /public/images/homelab/services.
 * Keys are the slugs used in the service lists below.
 */
export const serviceIcons: Record<string, string> = {
  plex: "/images/homelab/services/plex.svg",
  jellyfin: "/images/homelab/services/jellyfin.svg",
  jellyseerr: "/images/homelab/services/jellyseerr.svg",
  tautulli: "/images/homelab/services/tautulli.svg",
  navidrome: "/images/homelab/services/navidrome.svg",
  swingmusic: "/images/homelab/services/swingmusic.svg",
  feishin: "/images/homelab/services/feishin.svg",
  "music-assistant": "/images/homelab/services/music-assistant.svg",
  radarr: "/images/homelab/services/radarr.svg",
  sonarr: "/images/homelab/services/sonarr.svg",
  lidarr: "/images/homelab/services/lidarr.svg",
  prowlarr: "/images/homelab/services/prowlarr.svg",
  qbittorrent: "/images/homelab/services/qbittorrent.svg",
  pyload: "/images/homelab/services/pyload.svg",
  "home-assistant": "/images/homelab/services/home-assistant.svg",
  esphome: "/images/homelab/services/esphome.svg",
  mosquitto: "/images/homelab/services/mosquitto.svg",
  portainer: "/images/homelab/services/portainer.svg",
  dozzle: "/images/homelab/services/dozzle.svg",
  beszel: "/images/homelab/services/beszel.svg",
  scrutiny: "/images/homelab/services/scrutiny.svg",
  peanut: "/images/homelab/services/peanut.svg",
  tailscale: "/images/homelab/services/tailscale.svg",
  gitea: "/images/homelab/services/gitea.svg",
  n8n: "/images/homelab/services/n8n.svg",
  nextcloud: "/images/homelab/services/nextcloud.svg",
  immich: "/images/homelab/services/immich.svg",
  "actual-budget": "/images/homelab/services/actual-budget.svg",
  homebox: "/images/homelab/services/homebox.svg",
  crafty: "/images/homelab/services/crafty.svg",
  dht11: "/images/homelab/services/dht11.svg",
  authelia: "/images/homelab/services/authelia.svg",
  "pi-hole": "/images/homelab/services/pi-hole.svg",
  nut: "/images/homelab/services/nut.svg",
  cloudflared: "/images/homelab/services/cloudflared.svg",
  filebrowser: "/images/homelab/services/filebrowser.svg",
  caddy: "/images/homelab/services/caddy.svg",
  postgres: "/images/homelab/services/postgres.svg",
  redis: "/images/homelab/services/redis.svg",
  docker: "/images/homelab/services/docker.svg",
  github: "/images/homelab/services/github.svg",
};

export function serviceIcon(slug: string): string {
  return serviceIcons[slug] ?? serviceIcons.docker;
}

export const homelabServers: HomelabServer[] = [
  {
    slug: "super-potato",
    name: "super potato",
    subtitle: "Primary server",
    os: "Debian",
    cpu: "Intel i5-6500",
    ram: "16 GB",
    storage: "15 TB",
    role: "Primary: media and applications",
    image: {
      src: "/images/potato.png",
      alt: "Super potato tower server",
      width: 500,
      height: 500,
    },
    summary:
      "The main workhorse. It handles the heavy media stack, storage, monitoring, automation, and most self-hosted apps.",
    exposed: [
      "Gitea (2222/3008)",
      "Immich (2283)",
      "Jellyseerr (5055) / *arr stack (7878/8686/8989/9696)",
      "n8n (5678) + Mosquitto MQTT (1883)",
      "Beszel (8090), Dozzle (8888), Scrutiny (7094), Peanut (8084)",
      "Nextcloud (10443), Actual Budget (15006), HomeBox (3100)",
    ],
    groups: [
      {
        title: "Media & downloads",
        description:
          "The media stack and its acquisition side, with request workflows and viewing telemetry.",
        services: [
          "plex",
          "jellyfin",
          "jellyseerr",
          "tautulli",
          "navidrome",
          "swingmusic",
          "feishin",
          "music-assistant",
          "radarr",
          "sonarr",
          "lidarr",
          "prowlarr",
          "qbittorrent",
          "pyload",
        ],
      },
      {
        title: "Automation & IoT",
        description: "Event-driven automation and MQTT for sensors and services.",
        services: ["n8n", "esphome", "mosquitto", "dht11"],
      },
      {
        title: "Infrastructure & monitoring",
        description:
          "Container management, log views, health checks, UPS awareness, and secure access.",
        services: [
          "portainer",
          "dozzle",
          "beszel",
          "scrutiny",
          "peanut",
          "nut",
          "cloudflared",
          "tailscale",
          "docker",
        ],
      },
      {
        title: "Apps & development",
        description:
          "Git, photos, files, budgets, and the small utilities that keep daily life organized.",
        services: [
          "gitea",
          "github",
          "nextcloud",
          "immich",
          "actual-budget",
          "homebox",
          "crafty",
          "postgres",
          "redis",
        ],
      },
    ],
    pulseServices: [
      "plex",
      "jellyfin",
      "immich",
      "gitea",
      "n8n",
      "beszel",
      "dozzle",
      "tailscale",
      "nextcloud",
      "home-assistant",
      "docker",
      "mosquitto",
    ],
  },
  {
    slug: "dietpotato",
    name: "dietpotato",
    subtitle: "Secondary server",
    os: "diepti",
    cpu: "Intel i5-3320M",
    ram: "6 GB",
    storage: "500 GB",
    role: "Secondary: IoT and redundancy",
    image: {
      src: "/images/small-potato.png",
      alt: "Dietpotato laptop server",
      width: 690,
      height: 362,
    },
    summary:
      "The lighter node. It keeps home automation, a secondary media stack, and redundancy services running without competing with the primary box.",
    exposed: [
      "Jellyfin (8096/8921/7359/1901)",
      "*arr stack (8989/9696) + qBittorrent (8181)",
      "File Browser (10180)",
      "Portainer (8000/9000/9443) + agent (9001), Dozzle (8888)",
      "Peanut (9191), Tailscale mesh",
      "Job Scout (8494), Tech Scout (8493)",
    ],
    groups: [
      {
        title: "Media & downloads",
        description:
          "A lighter secondary media stack for redundancy and local playback.",
        services: [
          "plex",
          "jellyfin",
          "navidrome",
          "sonarr",
          "prowlarr",
          "qbittorrent",
        ],
      },
      {
        title: "Automation & IoT",
        description: "Home control and sensor telemetry, kept on its own host.",
        services: ["home-assistant", "esphome", "mosquitto", "dht11"],
      },
      {
        title: "Infrastructure & monitoring",
        description:
          "Container visibility, health reporting, UPS awareness, and the VPN mesh.",
        services: [
          "portainer",
          "dozzle",
          "beszel",
          "peanut",
          "nut",
          "tailscale",
          "docker",
        ],
      },
      {
        title: "Apps & utilities",
        description: "File access, inventory, and the job-search utilities.",
        services: ["filebrowser", "homebox", "caddy", "github"],
      },
    ],
    pulseServices: [
      "home-assistant",
      "jellyfin",
      "esphome",
      "filebrowser",
      "portainer",
      "dozzle",
      "peanut",
      "tailscale",
      "sonarr",
      "qbittorrent",
      "homebox",
      "docker",
    ],
  },
];

export function getHomelabServer(slug: string): HomelabServer | undefined {
  return homelabServers.find((s) => s.slug === slug);
}
