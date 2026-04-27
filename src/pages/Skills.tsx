import { motion } from 'framer-motion';

export default function Skills() {
  const skillCategories = [
    {
      title: "Core Routing & Switching",
      skills: ["BGP", "OSPF", "EIGRP", "VLAN / STP", "MPLS", "QoS", "Multicast"],
    },
    {
      title: "Network Security & Edge",
      skills: ["Palo Alto (PanOS)", "Fortinet", "Cisco ASA / Firepower", "IPSec VPN", "802.1X / ISE", "Zero Trust Architecture"],
    },
    {
      title: "Cloud & SDN",
      skills: ["AWS VPC Architecture", "Azure VNet", "Cisco ACI", "Viptela SD-WAN", "AWS Direct Connect"],
    },
    {
      title: "Automation & Programmability",
      skills: ["Python", "Ansible", "Terraform", "REST APIs", "JSON/YAML", "Netmiko / NAPALM"],
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6">
          The <span className="text-zinc-600">Arsenal.</span>
        </h1>
        <p className="text-xl text-zinc-400 mb-20 max-w-2xl font-light">
          A curated stack of protocols, platforms, and paradigms used to build resilient infrastructure.
        </p>

        <div className="space-y-24">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="border-t border-white/10 pt-12"
            >
              <h2 className="text-3xl font-bold text-white mb-10">{category.title}</h2>
              <div className="flex flex-wrap gap-4">
                {category.skills.map((skill, sIdx) => (
                  <motion.div
                    key={sIdx}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                    className="px-6 py-4 rounded-full border border-white/10 bg-white/5 text-lg font-medium text-zinc-300 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
