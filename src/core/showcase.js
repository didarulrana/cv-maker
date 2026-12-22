import { createEmptyData } from './schema.js';
import photo from './showcase-photo.jpg';

// The site owner's CV, shown on the home page and template cards.
export const showcaseData = {
  ...createEmptyData(),
  ...{
  "basics": {
    "name": "DIDARUL ISLAM RANA",
    "title": "Senior Executive – IT",
    "email": "ranadidarulislam@gmail.com",
    "phone": "+880 1XXX-XXXXXX",
    "address": "Mohakhali, Dhaka",
    "links": [
      "https://linkedin.com/in/didarulrana"
    ],
    "photo": photo,
    "summary": "IT Professional with 4+ years of experience in network infrastructure, server administration, end-user support, and broadcasting system operations. Proficient in MikroTik router configuration and Cisco, Nexus, and BDCom switch management, LAN/WAN/VPN/VLAN implementation, firewall management, Windows Server, Microsoft 365, desktop and laptop troubleshooting, Soyal attendance system management, and WordPress customization. Committed to delivering secure, reliable, and scalable IT solutions while ensuring high system availability, operational efficiency, and business continuity."
  },
  "experience": [
    {
      "role": "Senior Executive – IT",
      "company": "Steelmark Group",
      "location": "Dhaka, Bangladesh",
      "start": "Jan 2026",
      "end": "Present",
      "desc": "A leading steel and engineering group managing multiple concern companies in Bangladesh.",
      "bullets": [
        "Managed IT operations across three group companies, supporting ERP systems, CCTV, and end-user support.",
        "Configured and managed MikroTik Router OS for network routing, bandwidth management, traffic shaping, and network security.",
        "Administered LAN/WAN/VLAN infrastructure, firewalls, VPN connectivity, and system access controls to ensure secure and reliable network operations.",
        "Administered Soyal biometric attendance systems, including device configuration, employee enrollment, data import/export, and attendance reporting",
        "Managed CCTV surveillance systems, including IP camera configuration, monitoring and troubleshooting to ensure continuous security operations."
      ]
    },
    {
      "role": "System Engineer",
      "company": "Bengal Communication Ltd",
      "location": "Dhaka, Bangladesh",
      "start": "Mar 2022",
      "end": "Feb 2026",
      "desc": "IT Solutions company offering IT support, ISP/Wi-Fi and Broadcasting Services.",
      "bullets": [
        "Delivered IT support, network administration, and broadcasting system maintenance for enterprise clients.",
        "Configured and maaged Cisco, Nexus and BDCom switches to ensure stable and secure high-performance network operations.",
        "Managed servers and performed system monitoring, maintenance, troubleshooting, and upgrades to maximize availability.",
        "Administered Sumavision QAM and Transcoder systems, ensuring uninterrupted digital TV broadcasting services.",
        "Performed 24/7 monitoring of network, server and broadcasting systems, proactively identifying and resolving issues to minimize downtime."
      ]
    }
  ],
  "education": [
    {
      "degree": "Bachelor of Science in Computer Science & Engineering",
      "school": "Northern University Bangladesh",
      "location": "Dhaka, Bangladesh",
      "start": "",
      "end": "Expected 2028",
      "result": "Ongoing"
    },
    {
      "degree": "Diploma in Engineering (Computer Science)",
      "school": "Moulvibazar Polytechnic Institute",
      "location": "Moulvibazar, Bangladesh",
      "start": "",
      "end": "2021",
      "result": "GPA: 4.39"
    },
    {
      "degree": "Secondary School Certificate",
      "school": "Lutfur Rahman School & College",
      "location": "Sylhet, Bangladesh",
      "start": "",
      "end": "2017",
      "result": ""
    }
  ],
  "skills": [
    "Networking: LAN, WAN, VLAN, TCP/IP, DHCP, DNS, VPN",
    "Network Devices: MikroTik Router OS, Cisco, Nexus, BDCom Switches.",
    "Network Security: Firewall Management, Bandwidth Management, Traffic Shaping.",
    "Server Administration: Windows Server, Server Management, System Backup.",
    "Broadcasting Systems: Sumavision QAM, Transcoder, Broadcasting System Monitoring.",
    "IT Support: Desktop & Laptop Troubleshooting, Hardware Installation, End-User Support, Remote Support.",
    "ERP & Productivity: ERP Support, Microsoft 365, Microsoft Office.",
    "Surveillance & Access Control: CCTV/IP Camera Systems, Soyal Attendance Systems.",
    "Web Technologies: WordPress Customization",
    "Email Servers: Microsoft Exchange Server (2016/2019), Microsoft 365 Administration"
  ],
  "languages": [
    {
      "name": "Bengali",
      "level": "Native"
    },
    {
      "name": "English",
      "level": "Professional Proficiency"
    }
  ],
  "projects": [],
  "certifications": [
    {
      "name": "CCNA (Cisco Certified Network Associate)",
      "issuer": "CSL IT, Dhaka",
      "year": "2022"
    },
    {
      "name": "MTCNA (MikroTik Certifies Network Associate)",
      "issuer": "CSL IT, Dhaka",
      "year": "2022"
    },
    {
      "name": "Wordpress Theme Customization",
      "issuer": "Sofol Freelancer, Dhaka",
      "year": "2020"
    },
    {
      "name": "Digital Marketing",
      "issuer": "Learning & Earning Development Project, Sylhet",
      "year": "2020"
    },
    {
      "name": "Graphics Design & Multimedia Programming",
      "issuer": "ABZ Computer Institute, Sylhet",
      "year": "2017"
    }
  ],
  "references": []
},
};
