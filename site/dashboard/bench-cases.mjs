// Fictional support calls, in the same topic order as the diagnostic dashboard.
// Each key identifies the strongest test, likely cause, corrective action and acceptance check.
export const tickets = [
  {
    title: 'The scanner lights up but sends nothing',
    brief: 'A checkout scanner stopped sending barcodes after a cable tidy. It still lights up. Isolate the fault without changing the till software.',
    tests: [
      {label:'Read the scanner status light',result:'The power light stays green throughout a scan.'},
      {label:'Compare two cables on the same scanner and port',result:'Only the labelled data cable delivers a barcode. Refitting the original cable reproduces the failure.'},
      {label:'Check the till application version',result:'The till runs the approved version used at every checkout.'}
    ],
    causes:['The scanner cannot read printed codes','The till application blocks all scanners','The original cable supplies power but fails to carry data'],
    fixes:['Fit and label a compatible USB data cable','Replace the scanner head','Reinstall the till application'],
    checks:['Confirm the green light returns','Scan several known items into a test sale and compare their codes','Check that the till launches'],
    key:[1,2,0,1],
    why:'The same scanner and port worked when only the cable changed. A power light cannot verify the data path.'
  },
  {
    title: 'A quiet PC slows down during exports',
    brief:'After a workstation was moved, long video exports slowed down and a heat warning appeared. Staff stopped the job and isolated power. Check the cooling path before restarting.',
    tests:[
      {label:'Check the last export file size',result:'The file size matches similar jobs.'},
      {label:'Read the inventory of installed memory',result:'The machine has the expected 32 GB.'},
      {label:'Inspect intake and exhaust clearance',result:'A foam packing sheet seals the intake. The exhaust grille is clear.'}
    ],
    causes:['Restricted intake airflow','Insufficient installed RAM','An unsupported export format'],
    fixes:['Lower the project resolution','Remove the packing and restore vent clearance','Schedule extra memory installation'],
    checks:['Confirm the desktop appears','Count the installed fans','After a safe inspection, monitor a controlled export and stop if limits are approached'],
    key:[2,0,1,2],
    why:'An obstructed intake restricts cooling under load. Verify that the original workload runs within the approved temperature range.'
  },
  {
    title:'Memory errors follow a repair',
    brief:'A workshop PC fails its startup memory test after a RAM upgrade. The manual allows either module alone in either test slot. All swaps use isolated power and static precautions.',
    tests:[
      {label:'Compare each module in both approved slots',result:'Module A passes in both slots. Module B fails in both, including after reseating.'},
      {label:'Compare advertised module sizes',result:'Both labels specify the same supported capacity and speed.'},
      {label:'Review the startup indicator',result:'The memory indicator stays lit during the failed self-test.'}
    ],
    causes:['The second slot is defective','Module B is unreliable','The operating system cannot load its display driver'],
    fixes:['Request a replacement motherboard','Reinstall the display driver','Replace module B with an approved compatible module'],
    checks:['Confirm the expected capacity, run the memory diagnostic and repeat cold starts','Confirm the case fan turns','Check whether the monitor detects a cable'],
    key:[0,1,2,0],
    why:'Errors follow B across the slots. Module A is the control that shows both slots can pass.'
  },
  {
    title:'A restart opens network boot',
    brief:'A firmware reset left a reception PC searching for a network boot server. The internal SSD is listed. Test whether the existing installation can start without changing stored settings.',
    tests:[
      {label:'Inspect the network link lights',result:'The link is active.'},
      {label:'Check the recorded SSD capacity',result:'The detected size matches the asset inventory.'},
      {label:'Select the existing local boot manager once',result:'The OS loads normally. The following unattended restart selects network boot again.'}
    ],
    causes:['The SSD is missing','The local boot manager is unreadable','The saved boot priority favours the network'],
    fixes:['With approval and recovery access confirmed, restore local boot priority','Request replacement of the detected SSD','Repair the working local boot manager'],
    checks:['Repeat the manual override','Confirm two unattended cold starts reach the local sign-in screen','Check the network link light again'],
    key:[2,2,0,1],
    why:'A successful one-time start shows the local installation can boot. The unattended restart reveals which choice persists.'
  },
  {
    title:'The dock drains the battery',
    brief:'A designer loses battery charge while connected to a dock during rendering. The laptop requires 90 W for that workload. Find whether the dock can meet the requirement.',
    tests:[
      {label:'Read the dock host-output rating and negotiated power',result:'The dock has a 100 W input but supplies the host at a maximum of 65 W. The laptop reports 65 W.'},
      {label:'Check external display resolution',result:'The monitor is running at its recommended resolution.'},
      {label:'Inspect the charging icon',result:'The operating system shows external power connected.'}
    ],
    causes:['The dock supplies less power than the workload requires','The monitor resolution prevents charging','The laptop is disconnected from external power'],
    fixes:['Replace the display cable','Keep the same dock and raise screen brightness','Use an approved dock and power chain rated for at least 90 W to the host'],
    checks:['Confirm the monitor wakes','Look for the charging icon','Verify negotiated power and stable or increasing charge during the same workload'],
    key:[0,0,2,2],
    why:'Input wattage includes the power used by the dock itself. The laptop receives only the host output.'
  },
  {
    title:'One workstation cannot find the stock server',
    brief:'A stock app reaches its server by IP address but fails by its full name. Nearby workstations succeed. Compare name resolution without changing the server.',
    tests:[
      {label:'Check the link speed',result:'The workstation has a stable wired link.'},
      {label:'Compare DNS settings and the same lookup on two clients',result:'The affected PC uses a retired manual resolver and times out. Its peer uses the approved resolver and returns the correct address.'},
      {label:'Check the default gateway response',result:'The local gateway responds on both computers.'}
    ],
    causes:['The stock server is offline','The workstation uses an obsolete DNS configuration','The network cable is disconnected'],
    fixes:['Replace the switch','Restore the approved automatic DNS configuration','Request a stock server restart'],
    checks:['Resolve the full name and open the stock app by name','Ping the gateway','Confirm that the link light stays on'],
    key:[1,1,1,0],
    why:'A working IP path and a failing lookup distinguish a client resolver problem from a general connectivity fault.'
  },
  {
    title:'One profile takes minutes to sign in',
    brief:'Two employees share a Windows PC. Only one waits several minutes after entering credentials. Investigate the delay before changing system-wide settings.',
    tests:[
      {label:'Compare the users’ sign-in events and logon tasks',result:'The slow profile waits 120 seconds for a retired file share. The other profile has no such mapping.'},
      {label:'Check free system disk space',result:'The system volume has ample free space.'},
      {label:'Compare installed RAM at both sign-ins',result:'Both sessions report the same expected memory capacity.'}
    ],
    causes:['The PC needs additional RAM','The system volume is full','A stale user-specific drive mapping is timing out'],
    fixes:['Schedule a disk upgrade','Confirm the replacement share and update the affected user’s approved mapping','Disable shared startup services for both users'],
    checks:['Measure the other user’s sign-in only','Time a new sign-in for the affected user and confirm required share access','Confirm there is still free space'],
    key:[0,2,1,1],
    why:'The measured delay matches the failed connection in one profile. Verify both improved sign-in time and continued access to the right files.'
  },
  {
    title:'An unexpected approval during lunch',
    brief:'An employee reports an unexpected account approval prompt and cannot remember the response. The security desk has opened an incident. Determine whether a session was granted using approved records.',
    tests:[
      {label:'Review the account’s usual working hours',result:'The alert occurred during a lunch break.'},
      {label:'Match the prompt time to the authorised sign-in audit',result:'The audit records an approved request and a new session. The employee confirms they did not initiate that sign-in.'},
      {label:'Check whether the employee can still open email',result:'The employee’s device still has mailbox access.'}
    ],
    causes:['A potentially unauthorised session was granted','The request was rejected before a session began','The account was locked out before the prompt'],
    fixes:['Keep the ticket open only as a display issue','Ask the employee to dismiss the old notification','Escalate for authorised session containment and verified account recovery'],
    checks:['Confirm the user can read old messages','Check whether the notification disappeared','Obtain security confirmation of session revocation and verify legitimate access'],
    key:[1,0,2,2],
    why:'A successful session paired with a user denial requires incident handling. A working mailbox alone does not establish that access is safe.'
  },
  {
    title:'The invoicing app crashes on print',
    brief:'A print preview started crashing after an optional invoice add-in was installed. The same document printed yesterday. Isolate the add-in without deleting user data.',
    tests:[
      {label:'Check that the printer is online',result:'The printer reports ready and has paper.'},
      {label:'Open the app without loading an invoice',result:'The start screen loads normally.'},
      {label:'Test the same preview with only the add-in disabled',result:'Preview succeeds without the add-in. The failure returns when it is re-enabled on the test profile.'}
    ],
    causes:['The printer has no paper','The optional add-in conflicts with preview','All invoice files are unreadable'],
    fixes:['Keep the add-in disabled under approval and request a compatible release','Replace the paper tray','Rebuild every employee profile'],
    checks:['Repeat preview and print a test invoice, then verify the output','Only launch the application','Check the paper level again'],
    key:[2,1,0,0],
    why:'Changing one add-in reproduces and removes the failure. The acceptance test must include the print task.'
  },
  {
    title:'The recovery drill passed too easily',
    brief:'A service failed at noon in a recovery exercise. The recovery point objective permits at most two hours of lost data. An isolated restore finished in 25 minutes. Decide whether the data target was met.',
    tests:[
      {label:'Read the restore duration again',result:'The recovery task ran for 25 minutes.'},
      {label:'Compare the latest restored transaction with the source log',result:'The newest restored transaction is from 08:00. The source log shows continuous transactions until noon.'},
      {label:'Review the backup job status icon',result:'The backup job displays a green completion badge.'}
    ],
    causes:['The 25-minute duration proves the data objective passed','The green status proves the entire data set was restored','The usable recovery point is four hours old and misses the two-hour target'],
    fixes:['Change the service target without review','Document the gap and test a newer approved recovery point in isolation','Repeat the same restore solely to reduce its duration'],
    checks:['Check whether the restore is faster','Verify restored records against the source log through at least 10:00 and record the result','Confirm the backup badge stays green'],
    key:[1,2,1,1],
    why:'Recovery time and recovered data age measure different outcomes. At noon, a two-hour data-loss allowance requires a verified recovery point of 10:00 or later.'
  }
]
