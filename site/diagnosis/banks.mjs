export const banks=[
{
 name:'Cooling', device:'Desktop restarts under load', clue:'CPU temperature', before:'Above safe limit',after:'Normal throughout',
 first:'Stop the load and inspect cooling safely',second:'Check power delivery and restart logs',
 reason:'Normal readings weaken the overheating explanation.',retry:'A laptop shuts down with a blocked vent and a heat warning. What comes first?',safe:'Stop using it and allow it to cool',
 rows:[
 'Airflow|What moves air through a desktop case?|Case fan|RAM|SSD',
 'Heat transfer|Why does dust on heat sink fins matter?|Less air passes through the fins|It increases RAM capacity|It encrypts storage',
 'Safe isolation|A fan has stopped and heat is rising. What now?|Shut down and disconnect power before inspection|Keep stressing it|Open the power supply',
 'Data safety|A drive reports imminent failure but files are readable. What takes priority?|Preserve critical data using the approved backup procedure|Benchmark repeatedly|Reformat immediately',
 'Compare loads|Only graphics-heavy work causes resets. Temperatures stay normal. What deserves attention?|Power available under peak load|Keyboard layout|Desktop wallpaper',
 'Separate faults|A PC loses its clock when unplugged but runs cool. Which lead fits?|Clock backup battery|CPU heat sink|Monitor refresh rate',
 'Weigh evidence|A fan and power supply were replaced together. Which conclusion is justified?|The cause remains unisolated|The fan was definitely faulty|The supply was definitely faulty',
 'Verify cooling|What evidence supports a cooling repair?|Safe temperatures during a monitored repeat of the workload|A single idle reading|A quieter login sound',
 'Cooling plan|Order a safe response to overheating.|Stop and isolate power|Correct the obstruction safely|Monitor a controlled retest after reassembly|Disable thermal protection',
 'Storage plan|Plan a replacement for an aging readable drive.|Verify a backup|Replace the drive with power isolated|Restore and verify files|Erase the only copy first']
},
{
 name:'Internal components',device:'Desktop starts with a blank screen',clue:'Diagnostic light',before:'DRAM',after:'VGA',
 first:'Check memory seating with power isolated',second:'Investigate graphics hardware and display path',
 reason:'The indicator now points to graphics initialization.',retry:'The board reports DRAM after a memory upgrade. Which check comes first?',safe:'Verify memory compatibility and seating with power isolated',
 rows:[
 'Identify memory|Which component holds active working data temporarily?|RAM|SSD|Power supply',
 'Interpret indicators|Why consult the motherboard manual for a beep code?|Meanings can differ by model|All beeps mean RAM failure|Beeps identify Windows passwords',
 'Display path|A monitor reports no signal after being moved. First external check?|Confirm input selection and cable|Replace the processor|Erase the drive',
 'Safe handling|Before reseating desktop memory, what should you do?|Shut down, unplug and apply static precautions|Leave standby power connected|Touch the contacts',
 'Isolate a module|One module fails in two supported slots. Another works in both. Strongest lead?|The first module|Both slots|The display cable',
 'Isolate a slot|Two working modules both fail only in one supported slot. What is suspect?|The slot or its memory channel|Both modules independently|The keyboard',
 'Evaluate a claim|Does a spinning fan establish a successful startup self-test?|No, it shows only some power is available|Yes, it proves RAM works|Yes, it proves video works',
 'Confirm stability|What best verifies a memory repair?|Clean memory tests and stable repeated boots|One power light|One fan rotation',
 'Memory plan|Plan a controlled module comparison.|Record the supported slot arrangement|Compare modules in the same slot with power isolated between swaps|Record which module fails|Swap the board and both modules together',
 'Display plan|Order an external display diagnosis.|Record the selected input and symptom|Substitute only a working cable|Compare and record the picture|Reset firmware before checking the input']
},
{
 name:'Startup',device:'No bootable device after self-test',clue:'System drive in firmware',before:'Detected',after:'Absent',
 first:'Check the boot entry and priority',second:'Investigate drive detection and connections',
 reason:'A missing drive must be detected before boot entries can help.',retry:'The firmware lists the system disk but selects an empty USB stick. What should you check?',safe:'Select the existing system boot entry',
 rows:[
 'Startup terms|What does POST mean?|Power-on self-test|Partition operating system table|Primary output storage tool',
 'Boot stages|Why check drive detection before boot order?|An absent disk cannot supply a boot loader|It clears user files|It guarantees a healthy OS',
 'Boot choice|An attached USB installer starts instead of the installed OS. What should you try?|Choose the installed OS in the one-time boot menu|Format the disk|Replace RAM',
 'Protect data|Recovery offers to erase the disk. What comes first?|Confirm authorisation and verified backups|Accept immediately|Disable the keyboard',
 'Trace startup|Firmware runs and the OS logo appears before a crash. Where should investigation move?|OS startup logs and drivers|A completely dead power supply|Missing monitor power',
 'Persistent settings|The clock and boot order reset after unplugging. Which shared cause fits?|Failing settings backup battery|Wrong keyboard language|Full downloads folder',
 'Evaluate detection|Firmware lists the SSD. Does that prove a valid boot loader?|No, detection does not validate boot files|Yes, every detected disk boots|Yes, it proves all files intact',
 'Verify recovery|Which check best confirms a permanent boot-order fix?|Repeated cold boots without manual selection|A one-time override|Viewing the settings screen',
 'Boot plan|Order a non-destructive boot investigation.|Record the exact startup message|Check firmware detection and boot entries|Test the correct existing entry|Erase all partitions',
 'Firmware plan|Order an authorised firmware update.|Verify exact model, recovery keys and stable power|Apply the approved vendor update without interruption|Confirm version and startup|Interrupt power halfway']
},
{
 name:'Mobile and docks',device:'Laptop runs on battery while docked',clue:'Charger directly connected',before:'Charges',after:'Fails',
 first:'Check the dock power path and rating',second:'Test a compatible known good charger directly',
 reason:'The direct test now fails without the dock.',retry:'A screen works directly but fails through a dock. Where should you look?',safe:'Check the dock display capability and connection',
 rows:[
 'Connector|Which connector has a reversible oval plug?|USB-C|VGA|RJ45',
 'Capabilities|Why can two USB-C cables behave differently?|Supported power and data modes differ|Colour guarantees speed|Every cable carries video',
 'Power budget|A laptop needs 90 W but a dock delivers 45 W. What should you check?|A compatible dock rated for the required output|A different wallpaper|A longer network cable',
 'Battery safety|A battery is visibly swollen. What should you do?|Stop use and follow the approved battery safety procedure|Press it flat|Continue charging',
 'Isolate video|A monitor works directly and dock USB devices work. What remains unproven?|Video support through the dock path|Whether the monitor ever works|Whether USB devices exist',
 'Compare cables|Only one cable fails with two compatible docks. Strongest lead?|Cable capability or damage|Both docks failed together|Laptop time zone',
 'Evaluate charging|Does a charging icon prove adequate power under load?|No, check net battery change under load|Yes, always|Yes, if the plug fits',
 'Verify mobility|What evidence confirms a dock repair?|Charging, display and network recover after reconnecting|Only the dock LED lights|The laptop lid closes',
 'Dock plan|Order a controlled charging test.|Check required and delivered power ratings|Compare direct and dock charging under the same load|Record battery trend for each path|Replace every accessory together',
 'Travel plan|Order a test for a travel presentation kit.|Check host video output and projector input|Connect a compatible adapter and select the input|Verify the presentation at target resolution|Assume every USB-C port supports video']
},
{
 name:'Networking',device:'Website unavailable by name',clue:'Same service by direct IP test',before:'Reachable',after:'Unreachable',
 first:'Test name resolution',second:'Check addressing and gateway reachability',
 reason:'Name resolution alone cannot explain a failed direct IP test.',retry:'An internal server responds by IP but its name will not resolve. What should you test?',safe:'Check DNS settings and query the name',
 rows:[
 'Naming|Which service resolves host names to IP addresses?|DNS|DHCP|NTP',
 'Local routing|Why can a local printer work with a missing default gateway?|Same-subnet traffic can stay local|The printer provides internet access|DNS routes packets',
 'Addressing|A DHCP client has a 169.254 address and no gateway. What should you check?|Link and DHCP lease availability|Screen brightness|Printer toner',
 'Name lookup|Which tool queries a DNS record directly?|nslookup|A disk formatter|A memory test',
 'Scope|Only one workstation fails while its neighbours work. Where should you begin?|That workstation and its link|Replace the entire router fleet|Change the public website',
 'Shared failure|All wired and wireless clients reach the gateway but external services fail. What is a shared lead?|Upstream connection or gateway routing|One laptop keyboard|One desktop patch cable',
 'Interpret tests|A website works but ping times out. Can you declare the server down?|No, echo traffic may be filtered|Yes, ping is mandatory for web traffic|Yes, the cable is broken',
 'Confirm DNS|What best verifies a DNS correction?|Resolve the expected address and open the service by name|Ping only the numeric address|Check the link light',
 'Connectivity plan|Order a local-to-remote investigation.|Verify link and assigned address|Test the local gateway|Compare remote IP and name results|Reset every router first',
 'DHCP plan|Order a lease recovery test.|Record current client configuration|Renew the lease on the affected test client|Verify address, gateway and service access|Assign a random occupied address']
}
]
