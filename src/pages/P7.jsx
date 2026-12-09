import NavBar from "../components/NavBar";

export default function P7() {
  const services = [
    {
      name: "Pi-hole",
      tag: "Network-wide Ad Blocking",
      desc: "Runs as the DNS server for every device on the network, filtering ad and tracker domains before they ever load — no per-device extensions needed.",
    },
    {
      name: "Jellyfin",
      tag: "Media Server",
      desc: "Hosts my personal library of TV shows and movies so I can stream what I actually own to any device in the house instead of juggling subscriptions.",
    },
    {
      name: "Immich",
      tag: "Self-Hosted Photo Storage",
      desc: "A self-hosted alternative to paying for iCloud or Google Photos storage. Backs up photos and videos automatically, mirrored across two HDDs for redundancy.",
    },
    {
      name: "Frigate",
      tag: "Security Camera NVR",
      desc: "Runs on a second mini PC at my dad's place with a Google Coral USB accelerator doing the object detection, so it only flags and saves clips when something's actually there instead of recording nonstop. Footage streams over the network to be stored centrally on the home lab.",
    },
    {
      name: "Reverse Proxy",
      tag: "Friendly Hostnames",
      desc: "Routes each service to its own clean hostname instead of raw IP:port combinations, so I can just type jellyfin.home or immich.home instead of memorizing which port everything runs on.",
    },
  ];

  const hardware = [
    { label: "Host", value: "Repurposed office mini PC" },
    { label: "OS", value: "Ubuntu Server" },
    { label: "Virtualization", value: "Proxmox VE" },
    { label: "Storage", value: "2× HDD (mirrored for redundancy)" },
    { label: "Remote Node", value: "Second mini PC running Frigate + a Google Coral USB accelerator for camera capture" },
  ];

  return (
    <main id="main-content" className="bg-black w-full min-h-screen">
      <NavBar textColor="text-orange-200" />

      {/* Header */}
      <div className="px-6 lg:px-16 pt-10 pb-8">
        <p className="text-white/40 font-['Poppins'] text-sm uppercase tracking-widest mb-3">
          Self-Hosting / Infrastructure
        </p>
        <h1 className="text-white text-4xl lg:text-8xl font-['Poppins'] mb-8">
          Home Lab
        </h1>
        <p className="text-white/70 font-['Poppins'] text-base lg:text-lg leading-relaxed max-w-3xl">
          I took an old office mini PC that would've otherwise been collecting dust, put Ubuntu Server on it,
          and turned it into a small home lab using Proxmox for virtualization. It's grown into the thing that
          quietly runs a handful of services I actually use every day — blocking ads across my whole network,
          streaming my own media library, and backing up photos without paying for cloud storage. I'm also
          extending it out to my dad's house, where a second mini PC runs security camera software and sends
          the footage back to be stored on the home lab. It's an ongoing project — there's always another
          service worth self-hosting.
        </p>
      </div>

      {/* Hardware / Base Setup */}
      <div className="px-6 lg:px-16 pb-16">
        <h2 className="text-white text-2xl lg:text-4xl font-['Poppins'] mb-8">The Setup</h2>
        <div className="max-w-2xl border border-white/10 rounded-xl overflow-hidden">
          {hardware.map((h, i) => (
            <div
              key={i}
              className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 px-6 py-4 font-['Poppins'] ${
                i % 2 === 0 ? "bg-white/[0.03]" : "bg-transparent"
              }`}
            >
              <span className="text-orange-300 text-sm font-bold w-32 shrink-0">{h.label}</span>
              <span className="text-white/60 text-sm">{h.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <div className="px-6 lg:px-16 pb-16">
        <h2 className="text-white text-2xl lg:text-4xl font-['Poppins'] mb-8">What's Running</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
          {services.map((s, i) => (
            <div
              key={i}
              className="border border-white/10 rounded-xl p-6 bg-white/[0.03] hover:bg-white/[0.06] transition-colors duration-300"
            >
              <div className="flex items-baseline gap-3 mb-2 flex-wrap">
                <h3 className="text-white font-['Poppins'] text-lg">{s.name}</h3>
                <span className="text-orange-400 font-['Poppins'] text-xs uppercase tracking-wide">
                  {s.tag}
                </span>
              </div>
              <p className="text-white/55 font-['Poppins'] text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Proxmox */}
      <div className="px-6 lg:px-16 pb-16">
        <h2 className="text-white text-2xl lg:text-4xl font-['Poppins'] mb-8">Why Virtualize</h2>
        <div className="max-w-3xl bg-white/[0.04] border border-white/10 rounded-xl p-6">
          <p className="text-white/70 font-['Poppins'] text-sm lg:text-base leading-relaxed">
            Running everything through Proxmox instead of installing each service directly onto the host
            keeps them isolated from each other — if Frigate or Immich gets misconfigured, it doesn't take
            Pi-hole (and therefore my internet's DNS) down with it. It also makes it trivial to spin up a new
            container to try out another self-hosted service without touching anything already running.
          </p>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="px-6 lg:px-16 pb-20">
        <h2 className="text-white text-2xl lg:text-4xl font-['Poppins'] mb-6">Stack</h2>
        <div className="flex flex-wrap gap-3">
          {["Ubuntu Server", "Proxmox VE", "Pi-hole", "Jellyfin", "Immich", "Frigate NVR", "Google Coral TPU", "Reverse Proxy", "Networking", "RAID / Redundant Storage"].map(
            (t) => (
              <span
                key={t}
                className="px-4 py-2 rounded-full border border-orange-500/40 text-orange-300 font-['Poppins'] text-sm"
              >
                {t}
              </span>
            )
          )}
        </div>
      </div>
    </main>
  );
}
