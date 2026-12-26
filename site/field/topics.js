const topics=[
 [
  "01",
  "Service intake",
  "A service desk restores interrupted work and routes requests. Start with an open question about the task, then confirm the time, affected users, last successful attempt and business impact. Obtain permission before viewing files. Replace a costly recommendation with a comparison of cost, delay and risk.",
  "One person cannot sign in and payroll closes in ten minutes. Another wants a faster screen. Write the first two questions and explain the order.",
  "Ask about deadlines and an authorised workaround. A single affected person can have the higher priority. Keep personal data out of the handover."
 ],
 [
  "01",
  "Test one change",
  "Identify the problem and recent changes. Establish and test a probable cause. Plan an authorised fix with a fallback. Implement or escalate. Verify the full user task, prevent recurrence where possible and document the outcome. Predict what would disprove your theory before testing. Ask about recent updates, environmental changes and prior attempts. Confirm that important data has a current, usable backup before any risky change.",
  "A keyboard and mouse fail after a desk move. Choose a shared cause and one comparison before buying replacements.",
  "Move just the keyboard to a known working direct connection. If it works, inspect the shared hub path. Confirm both devices and record the final connections."
 ],
 [
  "01",
  "Read a board diagram",
  "Trace external device → socket → cable or board trace → controller. A header connects internal wiring. A slot receives a card. An adapter changes the connection but may also need active signal conversion. Isolate power, follow the service guide and use approved static protection before internal work. For a history task, compare seven legacy and current connectors. Draw the shape, label pins or keying, note the original task and state one compatibility risk. Present your conclusions in an accessible chart.",
  "Make a seven-label sketch showing processor socket, memory slot, card slot, storage connector, power input, front header and rear ports. Mark the path for a front USB fault.",
  "Only the front path needs the case wiring. A rear success narrows the fault but cannot distinguish the header from the cable."
 ],
 [
  "02",
  "Network purpose and reach",
  "Classify by traffic and administration before counting buildings. PAN links nearby personal devices. LAN and wireless LAN serve a local site. MAN links a metropolitan area. WAN spans distant networks. A SAN presents block storage to servers while NAS shares files. A VPN is a protected logical connection over an existing network.",
  "One campus has three buildings on one managed network, a Wi-Fi printer and a disk array appearing as server volumes. Give three labels and reject a tempting alternative.",
  "A campus LAN can include a WLAN. The dedicated block storage path fits a SAN. The building count alone cannot establish a WAN."
 ],
 [
  "02",
  "Match a display path",
  "VGA carries analogue video. DVI-D is digital and DVI-I can carry analogue and digital signals. HDMI and DisplayPort commonly carry digital video and audio. USB-A, B and C describe shapes. USB speed, charging and alternate video modes require separate evidence. Thunderbolt capability needs confirmation on the host and cable.",
  "Trace a digital-only source to a VGA projector. Compare a passive plug with a powered converter. Add one observation for a modern USB-C screen that charges but stays dark.",
  "A digital-only output needs conversion to analogue. Charging confirms power only. Verify video support, cable capability and selected input before replacing a display."
 ],
 [
  "02",
  "Panel and memory choices",
  "An LCD uses a backlight. TN, IPS and VA describe different panel designs. IPS often favours consistent colour across viewing angles, VA contrast and TN fast response. OLED emits light per pixel. AMOLED drives pixels with active circuitry. VRAM holds graphics data. SRAM is fast volatile memory often used in cache.",
  "A team reviews colours from several seats. Another watches dark video head-on. Choose what to measure on each sample instead of relying only on the label.",
  "Compare colour consistency off-axis for the first task and black level for the second. Refresh rate alone does not establish either."
 ],
 [
  "03",
  "Power conversion and capacity",
  "The supply converts AC input to regulated DC. Check the nameplate input range, connector pinouts and combined output. A 12 V rail at 15 A permits 180 W. Efficiency compares useful output to wall input. A redundant pair must meet the critical load after one unit fails. Never open the supply.",
  "Two 500 W supplies serve a 650 W critical load. At 80% efficiency, what input supplies 400 W output? Can one unit carry the critical load?",
  "500 W input gives 400 W output. A single surviving 500 W unit cannot carry 650 W. Verify actual load and vendor redundancy mode."
 ],
 [
  "03",
  "Heat and performance",
  "A heat sink transfers heat from the processor. A fan moves air across it. A liquid cooler moves heat to a radiator using a pump. Dust, blocked intake or a failed pump can reduce cooling. Throttling lowers performance to limit temperature. Core count, architecture and workload affect speed alongside clock rate. Check room temperature, humidity and airflow against the equipment specification. Follow the cooler’s mounting guide. Never force an unfamiliar fastener.",
  "Two computers have equal clock rates. One slows after ten minutes. Predict which comparison separates sustained heating from a slow drive.",
  "Compare temperatures, clock rate and storage waits under the same approved workload. Stop for abnormal heat or leakage. A falling clock with rising temperature supports a cooling investigation."
 ],
 [
  "03",
  "Compatibility and memory",
  "Read the board support list for socket, chipset, firmware, power and supported memory. DDR generations are not interchangeable. DIMM and SO-DIMM are different sizes. ECC needs platform support. The specified slot order matters for channels. PCI Express uses lanes. Legacy PCI and AGP cards do not fit PCIe by name alone. Error-correcting memory can detect and correct certain errors, commonly single-bit errors. A module fitting physically does not guarantee ECC support.",
  "The system stopped at the power-on self-test after an upgrade. Plan a minimum supported configuration and one follow-up comparison.",
  "Use the correct CPU, cooling, power, one approved memory module and required display path. Add one component per powered-down change and record the POST result."
 ],
 [
  "03",
  "Storage and redundancy",
  "An SSD may use SATA or PCIe with NVMe. M.2 describes physical fit. AHCI is commonly associated with SATA controllers. PATA uses a legacy parallel interface. NAND retains data without power. RAID 0 stripes, RAID 1 mirrors, RAID 5 distributes parity and RAID 10 stripes mirrored pairs. JBOD alone guarantees no redundancy. Single-level cells encode one bit. Two-bit MLC and three-bit TLC increase density at different endurance and cost trade-offs. On a clicking mechanical disk holding the only copy, stop stress tests and refer for data-safe recovery.",
  "Four equal 2 TB drives are available. Compare theoretical usable capacity for RAID 5 and RAID 10. Explain whether either protects against deleting the wrong folder.",
  "Ignoring overhead, RAID 5 offers 6 TB and RAID 10 offers 4 TB. Neither replaces a separate tested backup. RAID 10 survival depends on which members fail."
 ],
 [
  "04",
  "Startup evidence",
  "Firmware selects a boot entry after basic hardware checks. Review the device category and the drive order inside it. PXE is network startup. Secure Boot checks startup trust. A TPM may protect recovery secrets. Virtualisation support permits a hypervisor to run virtual machines. These settings solve different problems.",
  "A disk is visible but the PC attempts network startup. A second PC loses the disk on alternate starts. Choose a reversible comparison for each.",
  "Try the intended one-time boot entry on the first system. On the second, record intermittent detection and refer for data-safe hardware inspection before any operating system repair."
 ],
 [
  "05",
  "Learn a switching table",
  "A switch learns the source address on the arrival port. It forwards known destinations to the recorded port and floods unknown destinations within the same virtual LAN, apart from the arrival port. SPAN copies selected traffic for authorised observation. A TAP provides a dedicated observation point. A busy mirror port can drop copies. An approved TAP can provide independent visibility. A captured sample is not proof that no traffic was missed.",
  "With an empty table, A on port 1 sends to B on port 3. B replies. Predict delivery on the first and second transmissions and draw the table.",
  "First learn A → 1 and flood the unknown destination to the other eligible ports. Then learn B → 3 and send the reply only to 1."
 ],
 [
  "05",
  "Wireless association and power",
  "An SSID names a network. A BSSID distinguishes a particular basic service set, commonly a radio interface. Association links the station to the access point. DHCP, routing and DNS remain separate steps. Power over Ethernet supplies a compatible device through a wired connection. Check total and per-port limits. A standards-based PoE switch checks for a compatible powered device before applying full operating power. A passive injector can behave differently. Verify the equipment instead of guessing.",
  "Two radios advertise the same name. One client associates but has a 169.254 address. Draw the wired return path and identify a useful comparison.",
  "Compare a client on the same BSSID and inspect address assignment. Association proves neither a lease nor external access. Trace the access point uplink back to the switch."
 ],
 [
  "05",
  "Copper installation and tests",
  "T568A and T568B exchange the green and orange pair positions. Match the selected scheme at both ends for a straight-through run. Preserve twists at the termination. A wire map detects pin errors. A time-domain reflectometer estimates distance to a fault. Certification checks performance including near-end crosstalk. Select jacket and shielding for the installation environment. Check building requirements for low-smoke or plenum-rated cable and outdoor protection. Do not assume ordinary indoor PVC is permitted everywhere.",
  "A run passes continuity but fails the specified link speed. Its permanent cable is 92 m with two 5 m patch leads. Compare with the project limits of 90 m fixed and 100 m total.",
  "Both limits are exceeded by 2 m. Shorten the permanent path and certify the complete channel. Continuity alone cannot establish performance."
 ],
 [
  "05",
  "Fibre and coax decisions",
  "Check the transceiver, wavelength, fibre type, loss budget and connector at both ends. Single-mode and multimode are not interchangeable by connector shape. LC and SC are fibre connectors. A threaded F connector is common on television coax. BNC uses a bayonet coupling. Never view a fibre end directly. Cladding surrounds the core and helps guide light. Some multimode modules use a vertical-cavity surface-emitting laser. Verify the optics and reach together.",
  "A replacement LC lead fits both sockets but the link is down. A second ticket concerns a threaded coax splitter. Give one safe check per ticket.",
  "Verify matching optics, approved fibre and transmit-to-receive orientation on the first. Check connector fit and rated splitter path on the second."
 ],
 [
  "05",
  "Mobile service decisions",
  "A dock may carry display, charging and network signals on separate paths. A function-lock change can alter what a brightness key controls. Bluetooth pairs nearby devices, NFC works at short range and a hotspot shares a connection. A SIM identifies a subscription. Follow device management policy. Stop use and charging of a swollen battery and refer it for safe handling. Check the model guide for hidden clips and fasteners. Do not force a cover. Mobile application management can restrict work apps without managing every personal feature. GPS location and connectivity are separate functions.",
  "An external keyboard works, the brightness key changes the keyboard lighting and touch is unreliable. State two independent observations before requesting a panel.",
  "Check the function-key mode and compare touch with pointer input. Those symptoms can have separate causes. Any battery swelling takes priority over continued testing."
 ],
 [
  "06",
  "Access links and providers",
  "The modem or optical terminal ends the access link. A router forwards between networks. A home gateway can combine both roles. An ISP point of presence connects customers into a provider network. An exchange point connects participating networks. Distinguish access speed from measured application throughput. A point-to-point circuit links two endpoints. A shared access segment divides capacity among active users. Compare congestion at different times before assuming a device fault.",
  "A branch sends 900 MB at 10 megabits per second. The contract promises much faster downloads. Estimate ideal upload time and define a controlled test.",
  "Multiply by eight and divide by ten for 720 seconds, or 12 minutes before overhead. Compare wired uploads to the same destination at two recorded times."
 ],
 [
  "06",
  "Copper, cable and fibre access",
  "DSL uses a telephone pair to reach a provider DSLAM. ADSL usually favours downstream traffic. VDSL rates depend on line conditions and distance. In a shared voice installation, use the provider-specified splitter or filter. DOCSIS cable modems use coax and connect through an HFC system toward a CMTS. A passive optical network uses an OLT, splitters and an ONT. Modulation represents data as signal changes. Echo cancellation helps recover a received signal in the presence of a local transmission. Published version limits are not a prediction of the service at a particular address.",
  "Compare loss of DSL synchronisation, a cable modem unable to register and an optical loss indicator. Which evidence belongs in the provider ticket?",
  "Record link indicators, timestamps, scope and approved external connection checks. Separate line synchronisation from account registration. Never look into an optical connector."
 ],
 [
  "06",
  "Satellite and fixed wireless",
  "Fixed wireless usually aims customer equipment at a local provider site. A satellite terminal needs suitable sky visibility. A geostationary path is long and contributes delay. A low-orbit constellation can reduce that delay but requires changing satellite coverage. Round-trip time includes the return path. Throughput and delay measure different things.",
  "At a remote school, calls pause despite fast downloads. Compare a tower link and two satellite options. Specify one site observation and one measurement for each.",
  "Check visibility, obstructions, provider coverage and peak-hour call measurements. A large download alone cannot predict conversational delay."
 ],
 [
  "06",
  "Cellular access",
  "GSM and CDMA describe older cellular families. UMTS and HSPA belong to a 3G evolution path. LTE is associated with 4G and NR with 5G. A SIM or eSIM represents a subscription. MIMO uses multiple antenna paths. Beamforming directs radio energy. High-frequency mmWave can offer capacity with poor wall penetration. G, E and 1X indicate older connection types on some phones. Spectrum allocations and displayed icons depend on the provider and region. A fixed cellular installation may use a stationary outdoor receiver.",
  "A phone reports 5G outside but works better on LTE indoors. Design a comparison that keeps provider, device and service constant.",
  "Compare location, band where available, signal and successful uploads in repeat trials. A network generation label cannot guarantee indoor throughput."
 ],
 [
  "06",
  "Packets and routing",
  "An application creates data. TCP provides an ordered stream with retransmission. UDP sends datagrams without that guarantee. IP selects a routed destination. A local frame addresses the next hop. On IPv4 Ethernet, ARP resolves a local address to a hardware address. A router generally separates broadcast domains. NAT can translate addresses at the boundary. IP provides best-effort delivery. Packets can be missing, duplicated or reordered. The Internet Engineering Task Force publishes specifications through the RFC series. Check whether a document is a standard, informational or obsolete.",
  "A client sends a request outside its subnet. Identify the next frame destination, the intended remote host and what changes on the next link.",
  "The first frame goes to the gateway interface. The router builds a new link-layer frame. The remote IP normally remains the destination unless a translation changes it."
 ],
 [
  "06",
  "Addressing and tools",
  "A /26 prefix leaves six host bits. A block contains 64 addresses. In an ordinary IPv4 /26, the first names the network and the last is broadcast. Allocate hosts between them. A reservation is still leased through DHCP. A manual address must avoid conflicts. Use ipconfig /all for settings and nslookup to test a name independently. An octet spans 0 through 255. On Windows, compare the adapter address, gateway and resolver before changing configuration. PowerShell is a command environment, not a networking protocol.",
  "A laptop has 192.168.8.126/26 and gateway 192.168.8.129. Calculate the range, identify the problem and propose a check before editing anything.",
  "The block is .64–.127. Hosts run .65–.126. The proposed gateway is outside the block. Confirm the authorised scope and intended gateway with the network owner."
 ],
 [
  "06",
  "Read a policy decision",
  "A firewall may evaluate direction, protocol, source, destination, service and existing connection state. With a first-match policy, order matters. A stateful device can recognise return traffic for an allowed connection. A DNS success, a connection success and an application permission are three distinct observations.",
  "A site resolves correctly. A log shows the exact client, time and destination with an explicit deny. What evidence would distinguish a network rule from an application refusal?",
  "Match the log source and service to the failed transaction. Ask the policy owner to review the decision. Do not bypass the restriction or widen permissions."
 ],
 [
  "07B",
  "Follow mail through four roles",
  "A client submits through a submission agent. Transfer agents relay between servers. The receiving domain publishes MX targets which must resolve to usable addresses. The mailbox stores delivered messages. IMAP synchronises server folders, while POP3 downloads according to retention settings. A local Sent copy does not prove delivery.",
  "An external sender gets a routing error, yet colleagues exchange messages internally. Choose evidence that distinguishes a public delivery problem from phone retrieval.",
  "Compare the external delivery report and published MX target with webmail arrival. If webmail has the message but the phone lacks it, investigate the reader separately."
 ],
 [
  "07B",
  "Secure service selection",
  "Provider settings govern the service and protection method. Typical mail ports include 25 for relay, 587 for submission with STARTTLS, 465 for implicit TLS submission, 993 for protected IMAP and 995 for protected POP3. Ports 143 and 110 alone do not establish a protected session.",
  "A phone synchronises securely on 993 but submission fails after an account change. What should be compared without asking for a password?",
  "Check the approved submission host, port, transport mode, clock, certificate warning and account authorisation. Preserve the working incoming profile."
 ],
 [
  "07C",
  "Identity and administration",
  "An endpoint supplicant requests access through an authenticator such as a switch or access point. RADIUS commonly uses UDP 1812 for authentication and 1813 for accounting. TACACS+ commonly uses TCP 49 for device administration. LDAP supports directory access, with LDAPS often on 636. SSH uses 22 for text administration. RDP commonly uses 3389 for graphical access. Legacy Telnet on TCP 23 does not protect credentials in transit. Use the approved encrypted management service instead.",
  "A staff member can sign in, cannot edit switch settings and has no accounting entry. Separate these three outcomes and identify the minimum authorised inspection.",
  "Sign-in confirms identity acceptance. Read-only access may be correct policy. Missing records need a separate accounting-path review. No password reset is justified by those facts."
 ],
 [
  "07C",
  "Time and monitoring",
  "A management station polls an SNMP agent for values described by a management information base (MIB). UDP 161 and 162 commonly serve polling and notifications respectively. Syslog collects events. NTP synchronises time on UDP 123. Network Time Security can use TCP 4460 for key establishment. Stratum describes distance in the clock hierarchy.",
  "A switch is seven minutes fast and reports 15:02. A trusted collector logs an event at 14:58. Put them in order without modifying either record.",
  "The switch event corresponds to 14:55 and precedes the collector event. Keep original values, offsets, time zones and confidence in the clock comparison."
 ],
 [
  "07D",
  "Intermediaries and mail policy",
  "A forward proxy represents clients. A reverse proxy fronts servers. A load balancer distributes work among backends. An IDS alerts while an IPS may block. A UTM appliance combines functions. SPF relates sending infrastructure to a domain, DKIM checks a domain signature and DMARC evaluates alignment with the visible sender domain. None guarantees benign content. Port address translation can distinguish sessions from several internal devices using a shared external address. A data loss prevention policy examines sensitive outbound information. These are distinct from the firewall decision.",
  "One in three requests fails and three backends serve the site. A separate message passes domain checks but requests private data. What evidence matters for each?",
  "Compare failed request identifiers with backend health. For the message, use approved reporting and independent verification. Authentication is not proof of intent."
 ],
 [
  "07D",
  "Industrial and connected devices",
  "Sensors measure. A programmable logic controller applies a rule. An actuator changes the process. An HMI presents local information. A supervisory system can aggregate data. Zigbee and Z-Wave devices may depend on a hub. Unsupported systems require isolation and an operator-approved replacement plan.",
  "The remote display freezes but the local reading is current. Then the operator can no longer confirm local safety. State how your priority changes.",
  "Start with permitted reporting evidence. Once local safety is uncertain, stop technical experimentation and alert the responsible operator. Verify safety and reporting separately."
 ],
 [
  "07E",
  "Fault location and tools",
  "Start with scope. A dark link light points to a physical check. Link flapping means repeated connection changes. Autonegotiation coordinates speed and duplex. An insulation displacement contact terminates conductors. A wire map checks continuity and order. In negative dBm, −55 is stronger than −80. Signal strength and interference are different observations. An intermittent connection may reflect a damaged plug, mismatched port settings, an incorrect VLAN or changing interference. Confirm the suspected layer before running the next test.",
  "One desk has no link, one receives a 169.254 address and a third reaches services only by address. Choose one different first check per desk.",
  "Inspect seating and a known working lead, then lease and VLAN assignment, then the configured resolver. A single building-wide restart would destroy useful comparisons."
 ],
 [
  "07E",
  "Measure service quality",
  "Latency measures delay. Jitter concerns delay variation. Packet loss measures missing traffic. Compare local gateway and remote service results on wired and wireless clients at the same time. A probe may be treated differently from application traffic.",
  "A sends 200 probes and receives 192. B receives every probe but swings from 15 to 115 ms. Explain which path has loss and how to validate a voice complaint.",
  "A shows 4% loss. B has a 100 ms range, a simple indicator of variation. Repeat a controlled call and record the user outcome rather than relying solely on probes."
 ],
 [
  "W07",
  "Select an operating system tool",
  "Windows Pro supports domain join and Remote Desktop hosting. An unattended installation can use an approved answer file. Event Viewer records events. Task Manager shows running processes. Safe Mode narrows startup dependencies. SFC checks protected files and DISM services images. In Linux, pwd reports the working directory. On macOS, Time Machine supports versioned recovery. NTFS permissions differ from exFAT portability. FAT32 cannot hold a single 5 GB file. A backup and restore workflow is different from reinstalling the operating system. Confirm edition, supported hardware and application compatibility first. A click or grinding sound warrants data protection before diagnostics.",
  "A report disappears after a profile change. A second PC crashes after a driver update. Give a read-only first check for each.",
  "Compare the active account, folder and access on the first PC. Review event times and driver changes on the second. System repair does not restore a missing personal document."
 ],
 [
  "W07",
  "Virtual and cloud resources",
  "A hypervisor shares physical resources between virtual machines. VDI delivers a hosted desktop. A private cloud is dedicated to one organisation. Hybrid arrangements connect private and public environments. Elasticity changes allocation with demand. SaaS delivers an application, PaaS a managed development platform and IaaS infrastructure. Hardware virtualisation support and available host memory are separate requirements.",
  "A VM starts successfully but slows when other guests launch. The host swaps heavily. What would distinguish a capacity problem from disabled virtualisation?",
  "Compare host memory pressure and guest allocations as workload changes. Successful startup plus swapping suggests resource contention. Record the baseline before changing allocations."
 ],
 [
  "W08",
  "Access, privacy and containment",
  "Least privilege limits what an identity can do. Two passwords are one factor category. Interlocking doors reduce tailgating. BitLocker protects volumes and EFS selected files. A suspicious sign-in or file change needs verification and reporting. Follow authorised containment procedures and preserve records. Never ask a learner for real credentials. A standard user normally has narrower privileges than an administrator. Never request a real password to test an access problem.",
  "A caller demands an urgent reset while an unrelated device shows rapidly renamed files. How do you keep both investigations safe?",
  "Follow the approved identity check for the caller. Isolate the device only under incident policy and notify responders. Keep private information out of ordinary tickets."
 ],
 [
  "W08",
  "Recovery and operations",
  "A recovery point objective limits tolerable data loss in time. A recovery time objective limits downtime. A change request names scope, owner, risk, test, approval and rollback. A ticket records symptoms, actions and verified outcome. A successful job log alone cannot prove a usable backup.",
  "A service failed at noon. The last clean copy is from 09:00 and recovery finishes at 13:30. Targets are two hours of data loss and two hours of downtime. Evaluate both.",
  "Three hours of potential loss exceeds the recovery point target. Ninety minutes of downtime fits the recovery time target. Validate restored records and report the missed target before closure."
 ],
 [
  "01",
  "Read the question before acting",
  "Identify asks for a name. Explain asks for cause and effect. Compare requires a common criterion. Justify requires evidence and a rejected alternative. In a first-step question, safety and authority can outweigh the fastest repair. State what you believe and what could change that belief.",
  "A learner says a failed attempt means they cannot troubleshoot. Rewrite that belief as a prediction that can be tested, then name the evidence to collect.",
  "Describe a specific uncertainty. Choose one reversible comparison. Record how its outcome changes the next action. A wrong forecast is useful if the revision follows evidence."
 ],
 [
  "06",
  "Read an access offer",
  "Upstream carries data away from the customer. Downstream delivers it. An asymmetric offer gives different rates. Round-trip time (RTT) measures out and back. Dial-up uses a telephone call. DSL performance depends on line conditions. A cell is a coverage area served by radio equipment. Weather, distance and obstruction can change service availability. Historical peak rates are examples rather than promises.",
  "A supplier advertises 24 Mbps down and 1 Mbps up. Estimate the ideal time to send a 12 MB file and explain why the guarantee matters.",
  "At 1 Mbps the 96 megabits take at least 96 seconds. Measure a real upload at peak time and compare it to a written service requirement."
 ],
 [
  "06",
  "Read a network diagram",
  "Draw the client, switch, gateway, provider and destination. Label each link with its purpose. A screened subnet can isolate public services from internal clients. In binary, the eight place values are 128, 64, 32, 16, 8, 4, 2 and 1. A one adds that value. For example 11000000 represents 192.",
  "Convert 10101000 and 00000001. Decide whether 192.168.1.101 and 192.168.1.105 share a /24 network. Explain why a shared subnet does not guarantee service access.",
  "128 + 32 + 8 gives 168. The second value is 1. Both addresses share the first 24 bits. Service and access policies still apply."
 ],
 [
  "01",
  "Build a support proposal",
  "An IT specialist connects technical evidence to user needs. Record who is affected, when the task last worked, changes, frequency and impact. Check for an approved workaround. Compare support cost, compatibility, disruption and training before proposing replacement. A labelled picture should explain location, purpose and symptom with an accessible text alternative.",
  "A printer works but users cannot select finishing features. Produce a one-page proposal with an annotated connection path, one service test and a replacement alternative.",
  "Check the model, approved driver and configured options. Print a controlled test using the missing feature. Price replacement only if the requirement cannot be met safely with the existing setup."
 ],
 [
  "03",
  "Interpret a supply label",
  "On a standard ATX illustration, yellow commonly denotes +12 V, red +5 V and orange +3.3 V. Standby power may be present even when the computer appears off. Colour is never sufficient proof of pinout. Use manufacturer documentation and never mix modular cables across unsupported models. Do not open a power supply.",
  "A +12 V output lists 33 A and the combined label lists 396 W for that rail. Check the arithmetic and explain why adding all connector limits could give a false total.",
  "12 × 33 = 396 W. The combined rating limits simultaneous demand. Consult the total rating, separate rail constraints and approved wiring."
 ],
 [
  "05",
  "Specify an Ethernet channel",
  "100BASE-TX is 100 megabits per second. 1000BASE-T is gigabit Ethernet over twisted pair. Use a properly installed Cat 5e or better channel for gigabit at up to 100 m. Cat 6 can carry 10GBASE-T over shorter distances under suitable conditions. Use Cat 6A for a specified 100 m 10GBASE-T channel. Verify both endpoints and certification results. High-speed data-centre designs require a media-specific reference. Do not infer a generic 100 Gbps distance from an isolated table cell.",
  "An 80 m run needs 10 Gbps. A quote bases its claim on a 55 m Cat 6 example. What would you request before accepting the quote?",
  "Specify a complete rated channel, suitable interfaces and a passing certification report. A short example does not guarantee 80 m performance."
 ],
 [
  "07D",
  "Trace industrial history",
  "A process historian stores time-stamped operational values. The controller makes local decisions. A monitoring screen may display cached data even when history is incomplete. Distinguish sample time from display time before attributing a fault.",
  "The current local value changes normally but yesterday’s chart ends at 14:00. Which role should investigate?",
  "Send the collection timestamps and asset identifier to the authorised monitoring owner. Do not change a working control loop to restore a chart."
 ],
 [
  "02",
  "Choose a site design",
  "A small office may combine routing, switching and wireless functions. An enterprise often separates them for policy control, maintenance and resilience. A data centre is a purpose-built facility with managed power, cooling, physical security and monitoring. Size alone cannot identify the purpose of a network.",
  "A two-room company rents a secure rack with redundant power and dedicated cooling. How would you classify the office and the rack location?",
  "A small office can use a data centre. Describe both sites separately. Neither the employee count nor the presence of a router determines the service type."
 ],
 [
  "06",
  "Identify the handoff",
  "A DSL input often uses a narrow telephone connector such as RJ11. An Ethernet handoff commonly uses an eight-position modular plug known as RJ45. A threaded F connector is common on coax. Follow the fitting instructions and do not overtighten. A unit with antennas and Ethernet sockets may also contain a switch and an access point. Licensed spectrum is subject to permission. Shared unlicensed spectrum can still have interference and rules. Lower frequencies can propagate better through obstacles under comparable conditions. Antenna design, legal transmit limits and interference also matter. Unlicensed does not mean unused.",
  "An office reports a stable wired link and a poor wireless call. Identify the two physical paths and a safe way to compare them.",
  "Keep destination and time constant. Compare Ethernet and wireless results before blaming the provider. Record radio band, interference and distance."
 ],
 [
  "01",
  "Support a remote user",
  "Separate the local application from the remote service. Ask when it last worked and what changed. Check scope, site status and approved backups before altering a system. A remote power problem belongs with authorised facilities staff. Keep the user informed and agree on a follow-up time.",
  "A local editor opens documents but two offices cannot open shared templates. Facilities reports an outage at the file site. Prepare a message and a test for recovery.",
  "Explain the dependency, offer an approved local workaround and avoid changing individual PCs. Confirm access to a test template after the site recovers."
 ],
 [
  "07E",
  "Check reachability",
  "Ping can test basic IP reachability where permitted. A blocked echo reply is inconclusive. A hidden SSID may require an exact manual profile and still needs secure authentication. Verify VLAN assignment before changing remote services. Test the nearest relevant boundary first.",
  "A workstation reaches the local gateway but a named service fails. How could you separate name lookup from blocked traffic?",
  "Check the resolver response and then the approved service itself. A ping result alone cannot show that an application is usable."
 ],
 [
  "01",
  "Calibrate a decision",
  "Before checking the answer, label your prediction as known, inferred or guessed. State what the component connects, what it does and one failure symptom. Record the exact clue that would reverse your choice. A correct guess is a reason to practise again with a changed case.",
  "Explain a connector without naming it, draw its location, and teach the distinction to someone else. Record their first misunderstanding.",
  "Use a unique combination of location, function and failure behaviour. If the learner identifies a different connector, improve the comparison and retry with a fresh example."
 ]
];
