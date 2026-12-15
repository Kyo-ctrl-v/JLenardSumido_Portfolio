/* Portfolio content. Add a new object to projects to extend the gallery. */
const work = 'assets/images/work/';
const analytics = 'assets/images/analytics/';
const doc = 'assets/documents/';
const image = (file, caption) => ({src: work + file + '.webp', caption});
const link = (label, href, download = false) => ({label, href, download});
const projects = [
 {id:'mcare', title:'M-CARE', subtitle:'OB-GYN Clinic Management System', categories:['System Development','Mobile Applications'], type:'Group project', featured:true, cover:work+'mcare-cover.webp', description:'A clinic management system developed collaboratively to support patient records, appointments and clinical workflows.', overview:'M-CARE brings clinic operations into a management interface. The supplied demonstration shows staff-facing workflows for scheduling, record management, transactions and reporting. The mobile recording also shows a patient-facing app for booking visits, checking visit history, medical records, payments, notifications and inquiries.', contribution:'Collaborated on system design, testing and implementation.', features:['Staff authentication and appointment scheduling','Patient and medical record management','Patient inquiries and transactions','Analytics, inventory and staff management','Patient-facing mobile appointment booking, visit history, records, payments and inquiries'], images:[image('mcare-analytics','Clinic analytics — aggregate dashboard, account area redacted'),image('mcare-mobile-service','Mobile app — choose a service'),image('mcare-mobile-date','Mobile app — choose a date (staff details masked)'),image('mcare-mobile-time','Mobile app — choose a time (staff details masked)')], videos:[{title:'Staff system — analytics',src:'assets/videos/mcare-demo.mp4',poster:work+'mcare-analytics.webp',caption:'13-second excerpt of the actual analytics dashboard. Cropped to remove the account sidebar; audio removed.'},{title:'Mobile app — appointment booking',src:'assets/videos/mcare-mobile-booking.mp4',poster:work+'mcare-mobile-service.webp',caption:'6.8-second excerpt showing service, date and time selection. Staff details masked and audio removed.',portrait:true}], note:'The embedded videos are short previews. Full system demonstrations are available through the Google Drive link below.',
links:[
    link(
        'Watch Full System Demonstrations',
        'https://drive.google.com/drive/folders/1OBg-Brez4OWc3zMxcMl00Qbwr-9Y-BpH?usp=sharing'
    )
]},
 {id:'thrift', title:'Thrift-E', subtitle:'Online thrift shop', categories:['UI/UX Design','Graphic Design'], type:'Design project', featured:true, cover:work+'thrift-cover.webp', description:'Brand exploration and e-commerce interface concepts for an online thrift shop.', overview:'A collection of visual identity explorations, including logo variations, type, palettes and digital interface concepts. The Figma prototype and pitch materials provide additional context.', features:['Three branding directions','Logo and identity explorations','Figma interface and interactive prototype'], images:[image('thrift-board-1','Branding board 01'),image('thrift-board-2','Branding board 02'),image('thrift-board-3','Branding board 03'),image('thrift-brand','Additional brand direction'),image('thrift-logo','Illustrated logo concept')], links:[link('Figma design','https://www.figma.com/design/CjlDR7j0QI6ctppRr1znMG/HCOMINT-Style-Guide---Login-Page?node-id=0-1'),link('Open prototype','https://www.figma.com/proto/CjlDR7j0QI6ctppRr1znMG/HCOMINT-Style-Guide---Login-Page?node-id=77-8815&starting-point-node-id=77%3A8815'),link('Pitch deck PDF',doc+'thrift-e-pitch.pdf')]},
 {id:'moody', title:'Moody Buddy', subtitle:'Mood tracking mobile application', categories:['Mobile Applications','UI/UX Design'], type:'Android project', featured:true, cover:work+'moody-cover.webp', description:'A friendly mobile experience for selecting moods and receiving mood-based feedback.', overview:'The provided application screens show sign-in, registration, onboarding, mood selection and contextual feedback. The colorful visual language makes the interaction approachable.', features:['Login and registration screens','Onboarding experience','Mood selection and contextual feedback'], images:[image('moody-1','Sign in'),image('moody-2','Sign up'),image('moody-3','Onboarding'),image('moody-4','Mood selection'),image('moody-5','Mood feedback')]},
 {id:'mcare-draft',title:'M-CARE — Early UI concept',subtitle:'Archived interface exploration',categories:['UI/UX Design'],type:'Archived draft',description:'An earlier Figma design for M-CARE, separate from the implemented clinic management system.',overview:'This is an old interface draft, not the design used by the current system. It is retained as a record of the design exploration.',links:[link('View archived Figma draft','https://www.figma.com/design/MT6lE2ln4Z8FuiUnavz0AZ/mcare?node-id=0-1')]},
 {id:'compets',title:'ComPets',subtitle:'Web and mobile interface',categories:['UI/UX Design'],type:'Figma design',description:'Web and mobile UI design exploration, with a separate homepage concept.',overview:'Explore the original Figma design files for the web and app interface and homepage.',links:[link('Web and app design','https://www.figma.com/design/3FmU4nwOTUQG6UWPpcbS3h/WEB-UI-Design-for-ComPets'),link('Homepage design','https://www.figma.com/design/7G8bPdLHFVIKroa4FdazzJ/Compets-Homepage')]},
 {id:'iclis',title:'ICLIS',subtitle:'Landing page concept',categories:['UI/UX Design'],type:'Figma design',description:'A landing page design concept for ICLIS.',overview:'The supplied Figma link contains the landing page design. View the source design for the layout and interface.',links:[link('Open Figma design','https://www.figma.com/design/iOwvQRQyHVAk8YuuU4Khg5/Demo?node-id=0-1')]},
 {id:'skyfood',title:'Skyfood Admin System',subtitle:'Programming and database presentation',categories:['Graphic Design'],type:'Presentation design',cover:work+'skyfood.webp',description:'A presentation cover for the Skyfood admin system, created for a programming and database project.',images:[image('skyfood','Skyfood presentation cover')]},
 {id:'history',title:'Santa Rita',subtitle:'History infographic',categories:['Graphic Design'],type:'Visual communication',cover:work+'history.webp',contain:true,description:'A heritage-themed infographic presenting historical information in a visual timeline.',images:[image('history','Full Santa Rita history infographic')]},
 {id:'climate',title:'Climate change',subtitle:'Advocacy poster',categories:['Graphic Design'],type:'Poster design',cover:work+'climate.webp',contain:true,description:'A visual call to action highlighting the importance of responding to climate change.',images:[image('climate','Full climate change poster')]},
 {id:'portfolio',title:'Personal portfolio',subtitle:'Responsive website',categories:['Web Development'],type:'Personal project',description:'A responsive portfolio built with HTML, CSS and JavaScript, with interactive work filtering, project details and theme switching.',overview:'This website brings together development, design and analytics work in a flexible project library.',features:['Responsive layout','Dark and light themes','Project filters and accessible image previews','Data-driven project content'],links:[link('Back to portfolio','#home')]}
];
projects.push(...[
  {
    "id": "network-nat",
    "title": "NAT & PAT labs",
    "subtitle": "Network address translation",
    "categories": [
      "Networking"
    ],
    "type": "Packet Tracer coursework",
    "cover": "assets/images/work/network-nat.webp",
    "description": "Packet Tracer activities named for dynamic NAT, PAT and IPv4 NAT.",
    "overview": "Packet Tracer activities named for dynamic NAT, PAT and IPv4 NAT. The gallery shows the supplied network topology. Open the downloadable original files in Cisco Packet Tracer to explore the configurations.",
    "note": "Topology screenshots supplied by the project author. Simulation configuration and completion have not been independently verified; review lab files and credentials before public sharing.",
    "links": [
      {
        "label": "6.5.6 Packet Tracer - Configure Dynamic NAT - Done.pka",
        "href": "assets/documents/networking/6.5.6%20Packet%20Tracer%20-%20Configure%20Dynamic%20NAT%20-%20Done.pka",
        "download": true
      },
      {
        "label": "6.6.7 Packet Tracer - Configure PAT - Done.pka",
        "href": "assets/documents/networking/6.6.7%20Packet%20Tracer%20-%20Configure%20PAT%20-%20Done.pka",
        "download": true
      },
      {
        "label": "6.8.1 Packet Tracer - Configure NAT for IPv4 - Done.pka",
        "href": "assets/documents/networking/6.8.1%20Packet%20Tracer%20-%20Configure%20NAT%20for%20IPv4%20-%20Done.pka",
        "download": true
      }
    ],
    "images": [
      {
        "src": "assets/images/work/network-nat.webp",
        "caption": "IPv4 NAT topology — supplied Packet Tracer screenshot"
      },
      {
        "src": "assets/images/work/network-dynamic-nat.webp",
        "caption": "Dynamic NAT topology — supplied Packet Tracer screenshot"
      }
    ],
    "contain": true
  },
  {
    "id": "network-etherchannel",
    "title": "EtherChannel labs",
    "subtitle": "Link aggregation",
    "categories": [
      "Networking"
    ],
    "type": "Packet Tracer coursework",
    "cover": "assets/images/work/network-etherchannel.webp",
    "description": "Two Packet Tracer files named for EtherChannel, including one router-based exercise.",
    "overview": "Two Packet Tracer files named for EtherChannel, including one router-based exercise. The gallery shows the supplied network topology. Open the downloadable original files in Cisco Packet Tracer to explore the configurations.",
    "note": "Topology screenshots supplied by the project author. Simulation configuration and completion have not been independently verified; review lab files and credentials before public sharing.",
    "links": [
      {
        "label": "ETHERCHANNEL.pkt",
        "href": "assets/documents/networking/ETHERCHANNEL.pkt",
        "download": true
      },
      {
        "label": "ETHERCHAN_WITH ROUTER.pkt",
        "href": "assets/documents/networking/ETHERCHAN_WITH%20ROUTER.pkt",
        "download": true
      }
    ],
    "images": [
      {
        "src": "assets/images/work/network-etherchannel.webp",
        "caption": "EtherChannel topology with LACP and VLANs — supplied Packet Tracer screenshot"
      }
    ],
    "contain": true
  },
  {
    "id": "network-routing",
    "title": "Routing, servers & ACLs",
    "subtitle": "Networking practice",
    "categories": [
      "Networking"
    ],
    "type": "Packet Tracer coursework",
    "cover": "assets/images/work/network-routing.webp",
    "description": "Coursework files whose names reference DHCP, OSPF, server configuration and access control lists, plus an extended lab.",
    "overview": "Coursework files whose names reference DHCP, OSPF, server configuration and access control lists, plus an extended lab. The gallery shows the supplied network topology. Open the downloadable original files in Cisco Packet Tracer to explore the configurations.",
    "note": "Topology screenshots supplied by the project author. Simulation configuration and completion have not been independently verified; review lab files and credentials before public sharing.",
    "links": [
      {
        "label": "FINALSACT_DHCPSERVER_OSPF_ACL.pkt",
        "href": "assets/documents/networking/FINALSACT_DHCPSERVER_OSPF_ACL.pkt",
        "download": true
      },
      {
        "label": "ServerConfigWithOspf.pkt",
        "href": "assets/documents/networking/ServerConfigWithOspf.pkt",
        "download": true
      },
      {
        "label": "LABACT_EXTENDED_DONE.pkt",
        "href": "assets/documents/networking/LABACT_EXTENDED_DONE.pkt",
        "download": true
      },
      {
        "label": "sumidoacl.pkt",
        "href": "assets/documents/networking/sumidoacl.pkt",
        "download": true
      }
    ],
    "images": [
      {
        "src": "assets/images/work/network-routing.webp",
        "caption": "DHCP server and OSPF lab topology — supplied Packet Tracer screenshot"
      }
    ],
    "contain": true
  },
  {
    "id": "network-other",
    "title": "Additional Packet Tracer labs",
    "subtitle": "Network simulation coursework",
    "categories": [
      "Networking"
    ],
    "type": "Packet Tracer coursework",
    "cover": "assets/images/work/network-other.webp",
    "description": "Four additional network simulation files. The specific objectives are not yet documented.",
    "overview": "Four additional network simulation files. The specific objectives are not yet documented. The gallery shows the supplied network topology. Open the downloadable original files in Cisco Packet Tracer to explore the configurations.",
    "note": "Topology screenshots supplied by the project author. Simulation configuration and completion have not been independently verified; review lab files and credentials before public sharing.",
    "links": [
      {
        "label": "activity.sum.pkt",
        "href": "assets/documents/networking/activity.sum.pkt",
        "download": true
      },
      {
        "label": "jl.pkt",
        "href": "assets/documents/networking/jl.pkt",
        "download": true
      },
      {
        "label": "MAINSS.pkt",
        "href": "assets/documents/networking/MAINSS.pkt",
        "download": true
      },
      {
        "label": "sums.pkt",
        "href": "assets/documents/networking/sums.pkt",
        "download": true
      }
    ],
    "images": [
      {
        "src": "assets/images/work/network-other.webp",
        "caption": "Additional network simulation topology — supplied Packet Tracer screenshot"
      }
    ],
    "contain": true
  },
  {
    "id": "photoshop-midterm",
    "title": "CCA Strike — poster concept",
    "subtitle": "Photoshop midterm coursework",
    "categories": [
      "Graphic Design"
    ],
    "type": "Poster design",
    "cover": "assets/images/work/photoshop-midterm.webp",
    "contain": true,
    "description": "A game-inspired poster composition created in Photoshop for a midterm project.",
    "images": [
      {
        "src": "assets/images/work/photoshop-midterm.webp",
        "caption": "Photoshop midterm poster"
      }
    ],
    "note": "Academic visual-design work. The imagery and title are game-inspired; consider whether this is appropriate for a public recruitment portfolio."
  }
]);
const coursework = [
 ['midterm-1','Data cleaning & modeling','Midterm Task 1','midtermtask1SS.png','Bike_Sales_Prepare_Lab_3.4.7_SUMIDOLENARD.xlsx','Data cleaning and modeling.'],
 ['midterm-2','Data preparation with Power Query','Midterm Task 2','ss.png','MidtermTask2_MallariXyprez_SumidoLenard.pdf','Data preparation and modeling using Power Query.'],
 ['practice-2','Demo data analysis','Midterm Practice Task 2','practask2SS.png','PracticeTask2_Sumido,JohnLenard.xlsx','Demo data analysis.'],
 ['practice-3','Advanced Excel functions','Midterm Practice Task 3','practask3SS.png','PracticeTask3_MallariXyprez_LenardSumido.xlsx','Advanced Excel functions.'],
 ['practice-4','Power Query data cleaning','Midterm Practice Task 4','practask4SS.png','https://drive.google.com/drive/folders/1EVghmXrlxubIcvgpG6xAUyb1Yomnr2CC?usp=sharing','Data cleaning and preparation using Power Query.'],
 ['final-1','Analytics reading task','Final Task 1','ft1.png','Finals Essay Task Activity_SUMIDO_LENARD.pdf','Reading task on analytics.'],
 ['final-2','Navigating Power BI','Final Task 2','FT2.png','Finals Task 2.pdf','Exploring Power BI.'],
 ['final-3','Time intelligence','Final Task 3','FINALS-TASK3-SS.png','Finals Lab Task 3 Using Time Intelligence.pdf','Using time intelligence functions.'],
 ['final-4','Interactive Power BI reports','Final Task 4','FINALS-TASK-4-SS1.png','Finals Lab Task 4.pdf','Designing interactive reports in Power BI.'],
 ['wellbeing','Student Wellbeing Insights','Final Data Analytics Project','fp1.png','Final Project in Data Analytics.pdf','Student wellbeing insights — final analytics project.']
];
for (const [id,title,subtitle,cover,file,description] of coursework) {
 const external = file.startsWith('https:');
 projects.push({id,title,subtitle,categories:['Data Analytics'],type:'Coursework',cover:analytics+cover,description,images:[{src:analytics+cover,caption:subtitle+' screenshot'}],links:[link(external?'Open coursework folder':'View / download coursework',external?file:analytics+file,!external&&file.endsWith('.xlsx'))]});
}
projects.find(p=>p.id==='final-3').links.push(link('Original project link','https://drive.google.com/file/d/1zQSGnpBcIcOS3MpXddXlXDsrQwYGzNI8/view'));
projects.find(p=>p.id==='final-4').links.push(link('Interactive report guide',analytics+'Finals Lab Task 4. Interactive Reports in PBI_GUIDE.pdf'));
const skillGroups = [
 ['01','Web & programming',['HTML','CSS','JavaScript','PHP','C','Python','Bootstrap']],
 ['02','Databases',['MySQL','Firebase','Supabase']],
 ['03','Creative design',['Figma','Canva','Adobe Photoshop','Graphic Design']],
 ['04','Data analytics',['Excel','Power Query','Power BI','DAX']],
 ['05','IT & networking',['Cisco Packet Tracer','NAT / PAT','EtherChannel','OSPF','DHCP','ACLs','Windows Troubleshooting','Hardware Diagnostics','Technical Support','Linux fundamentals']],
 ['06','Development & productivity',['Git','GitHub','VS Code','Google Workspace','Microsoft Office']]
];
// Profile URLs provided by the portfolio owner.
const socialLinks = [
  {
    "label": "GitHub",
    "href": "https://github.com/Kyo-ctrl-v",
    "icon": "github"
  },
  {
    "label": "LinkedIn",
    "href": "https://www.linkedin.com/in/lei-sums-a0979a410/",
    "icon": "linkedin"
  },
  {
    "label": "Facebook",
    "href": "https://www.facebook.com/leiinheart/",
    "icon": "facebook"
  }
];
