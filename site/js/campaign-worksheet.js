// Keep campaign figures on this page. CSV output contains fixed labels and numbers only.
(() => {
  const form = document.querySelector('[data-worksheet]');
  if (!form) return;
  const fields = [...form.querySelectorAll('input')];
  const results = form.querySelector('output');
  const download = form.querySelector('a');
  const format = new Intl.NumberFormat('en-IN', {maximumFractionDigits: 2});
  function update() {
    const [a,b,c,d] = fields.map(field => field.valueAsNumber);
    const mode = form.dataset.worksheet;
    download.hidden = true;
    download.removeAttribute('href');
    if (fields.some(field => !field.validity.valid)) {
      results.textContent = 'Check the highlighted fields and enter numbers within the allowed range.';
      return;
    }
    const rows = [];
    function add(label, value, unit = 'INR') {
      rows.push([label, value == null ? null : Number(value.toFixed(2)), unit]);
    }
    if (mode === 'budget') {
      const leads = a * b;
      add('Required leads', leads, '');
      add('Media budget', leads * c);
      add('Total including other costs', leads * c + d);
    } else {
      if (c > b || d > c) {
        results.textContent = 'Each stage must have the same or fewer people than the previous stage.';
        return;
      }
      add('Cost per lead', a / b);
      if (mode === 'visits') {
        add('Lead to visit', 100 * d / b, '%');
        add('Show-up rate', c ? 100 * d / c : null, '%');
      } else {
        add('Cost per qualified lead', c ? a / c : null);
        add('Qualification rate', 100 * c / b, '%');
      }
      add('Cost per first visit', d ? a / d : null);
    }
    results.replaceChildren();
    for (const [label,value,unit] of rows) {
      const line = document.createElement('span');
      const number = document.createElement('strong');
      number.textContent = value == null ? 'N/A' : (unit === 'INR' ? '₹' : '') + format.format(value) + (unit === '%' ? '%' : '');
      line.append(label,number);
      results.append(line);
    }
    const csv = [['Metric','Value','Unit'], ...fields.map(field => [field.labels[0].textContent.trim(),field.valueAsNumber,'']), ...rows];
    download.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv.map(row => row.join(',')).join('\r\n'));
    download.hidden = false;
  }
  form.addEventListener('input',update);
  form.addEventListener('reset',() => queueMicrotask(update));
  update();
  form.hidden = false;
})();
