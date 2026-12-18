const cases = {
  usb: {
    symptom: 'A USB drive works at the rear of the PC, but the same drive does not appear when plugged into the front.',
    routes: [
      ['Working route', 'USB drive', 'Rear USB port', 'Motherboard controller'],
      ['Investigate', 'USB drive', 'Front USB port', 'Case cable and board header', 'Motherboard controller'],
    ],
    options: [
      ['Inspect the front cable and matching header', 'This check isolates the connection the working rear port does not use. Shut down, unplug power and use ESD protection before inspecting. Retest with the same drive after reassembly.', true],
      ['Replace the tested USB drive', 'The same drive worked at the rear. Replacing it does not test the connection unique to the front port.', false],
      ['Replace the motherboard first', 'The working rear port gives you a narrower starting point. First rule out the front-panel path.', false],
    ],
    evidence: 'Handoff example: Same drive works at rear, fails at front. Inspect front-panel cable/header and retest the front port with the same drive.',
  },
  sata: {
    symptom: 'An existing SATA drive is visible. A newly fitted 2.5-inch SATA drive does not appear in firmware.',
    routes: [
      ['Data route', 'New drive', 'SATA data cable', 'Motherboard SATA port'],
      ['Power route', 'Power supply', 'SATA power cable', 'New drive'],
    ],
    options: [
      ['Check both the data and power connections', 'The drive needs both routes. Shut down, unplug power and use ESD protection. Check the data and power connections, then retest whether firmware detects the drive.', true],
      ['Reinstall the operating system', 'The missing drive is not visible to firmware yet. An operating-system reinstall would not prove the drive has power or a data connection.', false],
      ['Assume the data cable supplies power', 'The two routes have different jobs. In this SATA setup, the data cable is not the power connection.', false],
    ],
    evidence: 'Handoff example: Existing SATA drive visible; new drive absent in firmware. Check its separate data and power paths and verify detection in firmware.',
  },
};
const root = document.getElementById('trace-interactive');
const symptom = document.getElementById('ticket-symptom');
const routes = document.getElementById('trace-routes');
const options = document.getElementById('trace-options');
const feedback = document.getElementById('trace-feedback');
const handoff = document.getElementById('trace-handoff');
const reset = document.getElementById('trace-reset');
const selections = new Map();
let selected = 'usb';

function showResult(active) {
  for (const [index, button] of [...options.children].entries()) {
    button.setAttribute('aria-pressed', String(index === active));
  }
  const option = cases[selected].options[active];
  feedback.textContent = option ? (option[2] ? 'Useful first check. ' : 'Try a narrower check. ') + option[1] : 'Choose a check to see its likely result.';
  feedback.dataset.result = option ? (option[2] ? 'correct' : 'retry') : 'idle';
  handoff.textContent = option?.[2] ? cases[selected].evidence : '';
  handoff.hidden = !option?.[2];
  reset.hidden = !option;
}

function render() {
  const ticket = cases[selected];
  symptom.textContent = ticket.symptom;
  routes.replaceChildren(...ticket.routes.map(([title, ...stops]) => {
    const group = document.createElement('div');
    const heading = document.createElement('h3');
    heading.textContent = title;
    const list = document.createElement('ol');
    list.append(...stops.map(label => {
      const item = document.createElement('li');
      item.textContent = label;
      return item;
    }));
    group.append(heading, list);
    return group;
  }));
  options.replaceChildren(...ticket.options.map(([label], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      selections.set(selected, index);
      showResult(index);
    });
    return button;
  }));
  showResult(selections.get(selected));
}
for (const input of root.querySelectorAll('input[name="ticket"]')) {
  input.addEventListener('change', () => { selected = input.value; render(); });
}
reset.addEventListener('click', () => {
  selections.delete(selected);
  showResult();
  options.firstElementChild.focus();
});
render();
root.hidden = false;
