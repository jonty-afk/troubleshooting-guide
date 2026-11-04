// Each guide is a set of nodes. A "question" node has yes/no branches.
// A "result" node ends the flow: fixed = true means solved, false means escalate.
export const guides = [
  {
    id: 'wifi',
    title: 'Wi-Fi is down',
    summary: 'No internet on a laptop or phone.',
    start: 'other-devices',
    nodes: {
      'other-devices': { q: 'Do other devices on the same Wi-Fi have internet?', yes: 'device-wifi', no: 'router-lights' },
      'device-wifi': { q: 'Is Wi-Fi switched on for this device, and is it connected to the right network?', yes: 'forget-network', no: 'enable-wifi' },
      'enable-wifi': { result: true, text: 'Turn Wi-Fi on (check the airplane mode toggle and any keyboard Wi-Fi key), pick the correct network and enter the password.' },
      'forget-network': { q: 'Forget the network, reconnect and re-enter the password. Does it work now?', yes: 'done', no: 'restart-device' },
      'restart-device': { q: 'Restart the device. Does the internet work after it starts?', yes: 'done', no: 'escalate-device' },
      'router-lights': { q: 'Are the lights on the router/modem on and normal (no red or off lights)?', yes: 'restart-router', no: 'power-router' },
      'power-router': { result: true, text: 'Check the router power cable and wall socket. Plug it in firmly, wait 3 minutes for it to start, then test again.' },
      'restart-router': { q: 'Unplug the router for 30 seconds, plug it in, and wait 3 minutes. Does the internet work?', yes: 'done', no: 'isp' },
      'isp': { result: false, text: 'The problem is likely outside the building. Check your provider outage page or call the provider with the router model and light status.' },
      'escalate-device': { result: false, text: 'Other devices work but this one does not. Escalate: note the OS version, the exact error message, and what has been tried.' },
      'done': { result: true, text: 'Fixed. If it happens again, note the time and which device, as it may point to a router fault.' }
    }
  },
  {
    id: 'printer',
    title: 'Printer offline',
    summary: 'Printer shows offline or jobs will not print.',
    start: 'power',
    nodes: {
      'power': { q: 'Is the printer powered on with no error light or message on its display?', yes: 'network', no: 'fix-power' },
      'fix-power': { result: false, text: 'Check power, paper jams, ink or toner and any error message on the display. Clear the fault, then start this guide again.' },
      'network': { q: 'Is the printer connected to the network (Wi-Fi light steady, or cable plugged in)?', yes: 'queue', no: 'reconnect' },
      'reconnect': { result: true, text: 'Reconnect the printer to Wi-Fi from its display menu, or check the network cable. Then print a test page.' },
      'queue': { q: 'Open the print queue and cancel stuck jobs. Does a new test page print?', yes: 'done', no: 'default' },
      'default': { q: 'Remove the printer from the computer and add it again. Does a test page print?', yes: 'done', no: 'escalate' },
      'escalate': { result: false, text: 'Escalate with the printer model, its IP address, the computer OS and the error shown. A driver update or static IP may be needed.' },
      'done': { result: true, text: 'Fixed. Consider giving the printer a fixed IP address so it does not drop off after a router restart.' }
    }
  },
  {
    id: 'password',
    title: 'Forgotten password',
    summary: 'A user cannot sign in to their account.',
    start: 'reset-option',
    nodes: {
      'reset-option': { q: 'Does the sign-in page have a "Forgot password" link?', yes: 'email-access', no: 'admin' },
      'email-access': { q: 'Can the user open the recovery email or phone for the account?', yes: 'reset-works', no: 'verify' },
      'reset-works': { q: 'After using the reset link, can the user sign in with the new password?', yes: 'done', no: 'caps' },
      'caps': { q: 'Check Caps Lock, keyboard language and saved passwords in the browser. Can the user sign in now?', yes: 'done', no: 'locked' },
      'locked': { result: false, text: 'The account may be locked after too many attempts. Escalate to the account admin to unlock it.' },
      'verify': { result: false, text: 'Verify the person\'s identity using your company process (for example employee ID and manager confirmation) before an admin resets the account. Never reset based on a request alone.' },
      'admin': { result: false, text: 'Ask the system admin to reset the password after verifying the user\'s identity.' },
      'done': { result: true, text: 'Fixed. Suggest a password manager and turning on two-step verification.' }
    }
  },
  {
    id: 'slow-mac',
    title: 'Slow Mac',
    summary: 'A Mac is slow, hot or freezing.',
    start: 'restart',
    nodes: {
      'restart': { q: 'When did the Mac last restart? Restart it now. Is it faster?', yes: 'done', no: 'activity' },
      'activity': { q: 'Open Activity Monitor and sort by CPU. Is one app using most of the CPU or memory?', yes: 'quit-app', no: 'storage' },
      'quit-app': { q: 'Quit or force quit that app and update it. Is the Mac faster?', yes: 'done', no: 'storage' },
      'storage': { q: 'Check Apple menu > About This Mac > Storage. Is the disk more than 90% full?', yes: 'free-space', no: 'login' },
      'free-space': { result: true, text: 'Empty the Trash, delete large old downloads and move photos or videos to external storage. Aim to keep at least 15% free.' },
      'login': { q: 'Check System Settings > General > Login Items. Remove apps that do not need to start at login, then restart. Faster?', yes: 'done', no: 'escalate' },
      'escalate': { result: false, text: 'Run Apple Diagnostics (hold D at start-up on older Macs) and check for macOS updates. If it is still slow, escalate with the model, year and macOS version.' },
      'done': { result: true, text: 'Fixed. Restart weekly and keep macOS and apps up to date.' }
    }
  }
];
