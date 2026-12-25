// Skill prompts are ordered by cognitive level. The correct option is first before presentation.
const sets=[
[
'Which internal connector typically serves a case USB socket?|USB header|PCIe slot|Fan header',
'A mouse lights up but never moves the pointer. Why is the light insufficient evidence?|Power and data use different connections|The OS has accepted the mouse|The entire data path works',
'A USB drive vanishes through a dock. Which comparison isolates the dock path?|Connect the same drive directly|Reformat the drive|Change the computer and drive together',
'Two peripherals work separately through a hub but fail together. What deserves investigation?|Shared hub power limits|Both keyboards need drivers|A broken monitor',
'A replacement cable fixed a phone connection after the phone also restarted. What can you conclude?|The cause remains uncertain|The cable was definitely faulty|The restart was irrelevant',
'Design a test for a suspect mouse. Which plan controls the variables?|Use the same port, compare mice, repeat the original test|Swap the PC and mouse together|Replace all cables, then compare ports'
],[
'Which part spreads heat away from a processor?|Heat sink|DIMM|SATA plug',
'Why can blocked vents reduce performance?|Heat can trigger clock throttling|Dust deletes firmware|Less air reduces disk capacity',
'The CPU temperature rises sharply after a fan stops. What comes first?|Stop the workload and shut down safely|Run another benchmark|Disable temperature alerts',
'Airflow is good but temperatures rose immediately after cooler installation. Which lead fits?|Poor contact at the cooler base|A full recycle bin|A display resolution change',
'Does a spinning fan establish adequate cooling?|No, check temperatures under a safe load|Yes, rotation guarantees airflow|Yes, thermal contact is irrelevant',
'Which plan best verifies a cooling repair?|Check idle temperature, monitor a controlled load, compare with safe limits|Run at maximum load without monitoring|Record only fan noise'
],[
'Which memory loses its contents when power is removed?|DRAM|Flash storage|ROM',
'Why isolate power before moving RAM?|Standby power may still reach the board|It clears the BIOS password|It reformats the memory',
'A POST indicator points to memory after an upgrade. What should you consult first?|Board memory compatibility and slot guidance|Printer settings|Network leases',
'A fault follows one RAM module through two supported slots. A spare passes both. Which is suspect?|The original module|Both slots equally|The boot order',
'A single successful boot follows reseating memory. Is the issue resolved?|Run repeat tests before closing|One boot proves stability|Replace the board anyway',
'Which sequence isolates a suspected slot?|Check supported layouts, compare known-good RAM across slots safely, record results|Swap RAM and board at once|Change voltage before gathering evidence'
],[
'Which firmware setting chooses the preferred startup device?|Boot priority|Fan profile|Audio mode',
'Why can a detected SSD still fail to boot?|Detection does not validate boot files|Detection guarantees startup|The drive must be empty',
'The PC starts an installer from removable media unexpectedly. What is a reversible test?|Use the one-time internal boot entry|Erase the internal drive|Replace the CPU',
'Startup succeeds only when the system drive is selected manually. Which setting matters most?|Saved boot priority|Keyboard repeat delay|Monitor refresh rate',
'Does resetting firmware always preserve a working boot configuration?|No, defaults can change boot settings|Yes, defaults match every installation|Yes, drives store every firmware option',
'Which plan minimises risk before a firmware change?|Record settings, verify recovery access and approval, change one setting and test|Load defaults and erase recovery media|Update every setting without a record'
],[
'Which connector shape is reversible?|USB-C|USB-A|VGA',
'Why can a USB-C port charge but not drive a screen?|Video mode support is separate|Every cable supports video|Power delivery disables all data',
'A dock supplies less power than the laptop requires. What should you verify?|Approved dock and charger ratings|Monitor brightness only|Wi-Fi channel width',
'The same laptop drives two screens separately but only one through a dock. What may limit it?|Dock display capacity|The laptop clock|The keyboard layout',
'Is matching the plug enough to approve a charger?|No, check power specifications and compatibility|Yes, all USB-C chargers are identical|Yes, cable ratings do not matter',
'How would you isolate a dock cable issue?|Verify specifications, substitute only the cable, retest the same display|Replace all devices together|Disable every display adapter'
],[
'Which service assigns automatic IP configurations?|DHCP|DNS|NTP',
'Why can local printing work during an internet outage?|Same-subnet traffic can stay local|The printer supplies internet|DNS routes local packets',
'A host has no valid lease. Which check comes first?|Verify its link and address settings|Delete browser history|Reset the printer',
'Only one PC fails name lookups. Others on its network work. What should you compare?|Client DNS settings|All router power supplies|Monitor cables',
'Does one failed ping prove a web service is down?|No, echo requests may be filtered|Yes, every web server must answer ping|Yes, DNS always blocks ping',
'Which test sequence separates connectivity from naming?|Check addressing, test gateway and remote IP, compare a name lookup|Change every DNS server first|Test only the browser home page'
],[
'Which Windows utility shows process resource use?|Task Manager|Disk Management|Character Map',
'Why can an update fail despite free space on another disk?|The system volume needs working space|All volumes pool free space|Updates require empty external storage',
'A user can view but not edit a shared folder. Where do you look?|Effective access permissions|Screen resolution|Power plan',
'Sign-in delays follow one user across PCs. Which lead is strongest?|User-specific scripts or mappings|A single failing CPU|One computer’s fan',
'Does administrator access prove a standard user can save files?|No, permissions depend on identity|Yes, access is machine-wide|Only if the file is small',
'Choose a safe startup investigation.|Time a baseline, disable one approved item, compare the next sign-in|Disable all protection tools|Reinstall Windows before measuring'
],[
'Which is a biometric factor?|Fingerprint|PIN|Security key',
'Why are two passwords still one factor type?|Both are knowledge|Both require hardware|Both are biometrics',
'An unexpected sign-in approval arrives. What should you do?|Deny and report through approved channels|Approve to stop alerts|Share a code with the caller',
'A supplier requests a bank change from a lookalike address. Which clue matters most?|The domain differs from the verified contact|The logo matches|The signature is polite',
'Does a familiar sender name alone establish identity?|No, verify using a trusted independent channel|Yes, names are unique|Yes, when a logo appears',
'Which plan limits temporary access appropriately?|Confirm scope, grant minimum rights with expiry, verify removal|Share an administrator password|Grant permanent department access'
],[
'Which Windows tool records application errors?|Event Viewer|Disk Cleanup|Snipping Tool',
'Why use a clean profile for comparison?|It isolates user-specific configuration|It repairs every driver|It removes network faults',
'A crash began after adding a browser extension. What is a reversible test?|Disable only that extension and retest|Delete the entire profile|Replace the computer',
'One file crashes an app on multiple devices. Other files open. What is the shared factor?|The file contents|A single user profile|One machine’s RAM',
'Does a successful launch prove a print crash was fixed?|No, repeat the failing print task|Yes, launch tests every feature|Yes, the printer is irrelevant',
'Which plan gives useful rollback evidence?|Record the error, roll back the approved change, repeat the task|Change several versions together|Clear logs before recording symptoms'
],[
'Which objective sets the acceptable time to restore service?|RTO|RPO|MFA',
'Why test a restore after a completed backup?|Completion alone does not prove recoverability|Testing replaces backups|Every backup restores automatically',
'A new task falls outside an approved change. What should happen?|Record and seek separate approval|Expand scope silently|Skip checks to save time',
'Service returns after 90 minutes against a one-hour target. What happened?|The target was exceeded by 30 minutes|The target was met|Data loss was exactly 90 minutes',
'A patch installs but sign-in fails. Should the ticket close?|No, acceptance checks failed|Yes, the installer succeeded|Yes, users can wait',
'Which recovery drill gives credible evidence?|Define targets, restore in isolation, verify data and timing|Overwrite live data immediately|Review only the backup log'
]]
export function practiceBank(index){
 return sets[index].map((text,i)=>{
  const [prompt,...options]=text.split('|')
  return {id:index+'-'+i,level:i+1,prompt,options}
 })
}
