// Each row supplies a skill, prompt, correct response and alternatives.
// Planning rows supply the three correct steps in order, then a distractor.
export const coreTwo=[
{
 name:'Operating Systems',device:'Windows sign-in takes four minutes',clue:'Affected accounts',before:'Only one profile',after:'All profiles',
 first:'Inspect the affected user’s sign-in items',second:'Compare machine-wide startup services and resource use',
 other:'Expand the system partition without checking capacity',
 reason:'Shared startup components now explain the wider impact.',
 retry:'One user sees a broken desktop layout. Other users on the PC are fine. Where do you start?',
 safe:'Compare that user’s display and profile settings',alternatives:['Change the display driver for everyone','Change every account’s desktop settings'],
 rows:[
 'Choose a tool|Which Windows tool shows current CPU use by process?|Task Manager|Disk Management|Device Manager',
 'Understand volumes|Why can a nearly full system volume block an update even with free space on another volume?|The installer may need working space on the system volume|All volumes always share free space|A second volume disables updates',
 'Inspect storage|A known data volume lost its drive letter. Where can you inspect its status before making changes?|Disk Management|Task Scheduler|Startup apps',
 'Check permissions|A user can read a shared folder but cannot save there. What should you inspect first?|Effective share and file permissions|Monitor settings|Startup application order',
 'Separate causes|A workstation starts slowly before any user signs in. Which evidence is most relevant?|System startup events and service delays|One user’s browser favourites|A user’s sign-in wallpaper',
 'Interpret resource use|Opening several large files causes sustained paging and little available memory. Which resource warrants investigation?|Memory demand|Display refresh rate|Printer queue size',
 'Evaluate a shortcut|A colleague proposes disabling every startup item permanently. What is the strongest objection?|Required tools could stop and the cause would remain unclear|Startup items can never affect sign-in|All startup items are essential',
 'Validate access|After a permissions correction, which test gives the best evidence?|Use the intended account to verify approved actions and restrictions|Check that an administrator can write|Confirm the folder icon appears',
 'Plan a comparison|Investigate a newly added sign-in utility.|Record baseline sign-in time|Disable only the approved test item|Time another sign-in and compare|Disable every service at once',
 'Plan a storage change|Prepare an authorised volume expansion.|Confirm the target, recovery backup and adjacent free space|Extend the approved volume|Verify capacity and file access|Initialise the existing data disk']
},
{
 name:'Security',device:'Unexpected sign-in approval request',clue:'User response',before:'Denied',after:'Approved',
 first:'Report the denied request and check for other sign-ins',second:'Escalate possible account access for immediate session containment',
 other:'Treat the notification as proof the account is safe',
 reason:'Approval may have allowed an unauthorised session.',
 retry:'A colleague entered their password on a suspicious page. What should happen now?',
 safe:'Notify security immediately and follow the approved account recovery process',alternatives:['Wait for another unusual message','Only delete the email'],
 rows:[
 'Identify a factor|Which example is a possession factor?|A registered hardware security key|A memorised passphrase|A fingerprint',
 'Explain MFA|Why are a password and a PIN alone insufficient for two distinct factors?|Both rely on knowledge|Both rely on location|Both require a security key',
 'Verify a request|An email asks for an urgent payment change. Which channel should you use to confirm it?|An established contact from the approved directory|The number in the email|A reply to the message',
 'Limit access|A temporary worker needs read-only access for a week. Which grant best fits?|A time-limited read role for the required folder|A permanent department-wide write role|A shared administrator account',
 'Read the evidence|An unexpected approval was denied. Which conclusion is supported?|That request was refused, but other activity still needs review|Every session is safe|The password was definitely never exposed',
 'Recognise scope|Three staff members report the same suspicious attachment. What should the incident report include?|The related reports and delivery details|Only the first user’s display settings|An assumption that every computer is infected',
 'Assess identity|A message uses a manager’s real signature and an unfamiliar reply address. Which judgement is sound?|The signature can be copied, so verify independently|A signature proves origin|Replying establishes identity',
 'Validate recovery|Which evidence most strongly supports account recovery?|Security confirms session review and verified owner access|The suspicious message is gone|The user can still open email',
 'Plan a report|Handle a suspicious unopened attachment.|Avoid opening it and preserve the message|Report through the approved security channel|Record the incident reference and follow guidance|Forward the attachment to all colleagues',
 'Plan access removal|Handle an approved departure at the scheduled cutoff.|Confirm identity, scope and authorisation|Apply the approved account and session removal steps|Verify revoked access and log the result|Erase all audit records']
},
{
 name:'Software Troubleshooting',device:'Browser crashes on a specific page',clue:'Clean browser profile',before:'Page works',after:'Also crashes',
 first:'Compare extensions and settings in the original profile',second:'Investigate shared browser or site behaviour across profiles',
 other:'Erase the original profile before collecting evidence',
 reason:'The failure now occurs without the original profile settings.',
 retry:'A spreadsheet opens on other PCs but fails for every user on one PC. What should you inspect?',
 safe:'Compare that PC’s application version and logs',alternatives:['Delete the shared file','Reset one user’s password'],
 rows:[
 'Identify a tool|Which Windows tool groups application and system event logs?|Event Viewer|Disk Management|Character Map',
 'Explain Safe Mode|Why compare a normal boot with Safe Mode?|Safe Mode loads a reduced set of drivers and services|It permanently removes all third-party software|It guarantees the disk is healthy',
 'Protect work|One app stops responding while other apps work. What should you protect before forcing it closed?|Unsaved work and any available recovery copy|The desktop colour scheme|The order of pinned icons',
 'Narrow a fault|A crash began after installing an extension. Which reversible test is most informative?|Disable only that extension and repeat the same action|Change the browser and website together|Reset all applications at once',
 'Compare files|One document crashes the app on three machines. Other documents open. Which lead is strongest?|The document or its contents|One computer’s memory module|One user’s login script',
 'Interpret startup|A crash disappears in Safe Mode. What does this establish?|A difference in loaded components is worth isolating|A specific driver is conclusively at fault|The issue is permanently fixed',
 'Evaluate evidence|An app was updated and its cache cleared together. Can you credit the update alone?|No, the cache change is another explanation|Yes, updates always resolve crashes|Yes, cached data never affects software',
 'Validate repair|Which check best confirms a printing crash is fixed?|Repeat the original print job and verify output and stability|Launch the app once|Check that the printer icon appears',
 'Plan a rollback|Investigate a suspect driver update with authorisation.|Record the failing action and current driver version|Use the approved rollback procedure|Repeat the failing action and check logs|Remove all unrelated drivers',
 'Plan a repair|Repair an application that loses preferences.|Back up user data and record the symptom|Perform the approved application repair|Verify preferences survive a restart|Delete every user profile']
},
{
 name:'Operational Procedures',device:'Approved update fails validation',clue:'Rollback threshold',before:'Not reached',after:'Reached',
 first:'Pause rollout and follow the approved investigation window',second:'Invoke the approved rollback and notify the change owner',
 other:'Continue deployment despite failed checks',
 reason:'The agreed trigger now requires the recovery plan.',
 retry:'A maintenance window closes before validation finishes. No extension is authorised. What next?',
 safe:'Stop further changes and follow the documented exit procedure',alternatives:['Extend the window without approval','Mark the change successful'],
 rows:[
 'Identify recovery terminology|Which objective describes the acceptable data-loss window?|Recovery point objective (RPO)|Recovery time objective (RTO)|Maintenance window',
 'Explain restoration|Why test a restore after a successful backup?|A completion message alone cannot prove usable recovery|Successful backups always restore|Testing replaces the need for backups',
 'Document facts|A user reports a freeze at 09:15. Which entry separates evidence from inference?|User reported a freeze at 09:15, cause under investigation|Memory failure confirmed without testing|User error confirmed by the time of day',
 'Manage scope|A technician discovers an unrelated improvement during a change. What should happen?|Record it for separate review and approval|Add it silently to the current work|Skip validation to make time',
 'Measure data loss|A failure occurs at noon. The latest usable copy is from 10:00. The RPO is one hour. What follows?|The recovery point misses the target by one hour|The target is met exactly|The RTO must be two hours',
 'Measure downtime|Service stops at 08:00 and returns at 09:30. The RTO is two hours. What follows?|Service returned 30 minutes inside the target|Service exceeded the target by 30 minutes|The RPO was definitely met',
 'Evaluate handover|Which handover lets a second technician continue without repeating work?|Symptoms, completed tests, results, owner and next action|A list of untested guesses|Only the ticket number',
 'Assess completion|An installer reports success but users cannot sign in. Which decision is justified?|Keep the change open and follow the failure procedure|Close it based on the installer|Discard the failed user checks',
 'Plan a change|Order a controlled service update.|Confirm approval, backup and rollback triggers|Apply the agreed change in its window|Validate service and document the result|Declare success before validation',
 'Plan a drill|Order a recovery exercise.|Define recovery targets and an isolated test environment|Restore the selected backup in that environment|Measure recovery time and verify data against targets|Overwrite live data to test the backup']
}
]
