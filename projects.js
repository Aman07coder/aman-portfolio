/* The interactive demos intentionally keep all sample state in memory.
   Production applications remain separate and are linked in the portfolio. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const money = n => new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:2,minimumFractionDigits:0}).format(n);
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const randomCode = (length = 7) => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-';
    const values = new Uint8Array(length);
    crypto.getRandomValues(values);
    return Array.from(values, n => chars[n % chars.length]).join('');
  };
  async function copy(text, feedback) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const field = el('textarea');
        field.value = text;
        field.style.cssText = 'position:fixed;left:0;top:0;opacity:0;pointer-events:none';
        document.body.append(field);
        field.select();
        const ok = document.execCommand('copy');
        field.remove();
        if (!ok) throw new Error('Clipboard unavailable');
      }
      feedback('Copied to clipboard.');
    } catch {
      feedback('Clipboard unavailable. Select the value to copy manually.');
    }
  }

  // CodeXShare: simulate JOIN/JOINED, whole-document broadcast,
  // disconnect and late-join synchronization used by the actual Socket.IO app.
  const first = $('demo-editor-one'), second = $('demo-editor-two');
  const initialCode = '#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello, team!";\n  return 0;\n}';
  let connected = true;
  const codeEvent = text => $('code-event').querySelector('strong').textContent = text;
  function updatePresence() {
    const peer = $('peer-presence');
    peer.classList.toggle('offline', !connected);
    peer.replaceChildren(el('i', null, 'status-light'), document.createTextNode(connected ? 'Bob' : 'Bob · offline'));
    second.disabled = !connected;
    $('peer-toggle').textContent = connected ? 'Disconnect Bob' : 'Reconnect Bob';
  }
  function resetRoom() {
    $('demo-room').textContent = crypto.randomUUID ? crypto.randomUUID().slice(0, 8) : randomCode(8);
    connected = true;
    first.value = second.value = initialCode;
    updatePresence();
    codeEvent('join → joined → sync-code');
  }
  first.addEventListener('input', () => {
    if (connected) {
      second.value = first.value;
      codeEvent('code-change · Alice → Bob');
    } else codeEvent('Alice editing · Bob disconnected');
  });
  second.addEventListener('input', () => {
    if (!connected) return;
    first.value = second.value;
    codeEvent('code-change · Bob → Alice');
  });
  $('peer-toggle').addEventListener('click', () => {
    connected = !connected;
    if (connected) second.value = first.value;
    updatePresence();
    codeEvent(connected ? 'join → joined → sync-code · Bob restored' : 'disconnected · Bob left the room');
  });
  $('new-room').addEventListener('click', resetRoom);
  $('copy-room').addEventListener('click', () => copy($('demo-room').textContent, codeEvent));
  resetRoom();

  // FinanceApp: replicate budget/expense relationship and aggregate totals.
  let budgets, expenses, expenseId, budgetId;
  const category = $('fin-category');
  const finMessage = s => $('fin-message').textContent = s;
  const amountInCents = input => {
    const value = Number(input);
    return Number.isFinite(value) && value > 0 && value <= 1000000 ? Math.round(value * 100) : 0;
  };
  function resetFinance() {
    budgets = [{id:1,name:'Food',limit:400000},{id:2,name:'Travel',limit:300000},{id:3,name:'Study',limit:300000}];
    expenses = [{id:1,budgetId:1,name:'Groceries',amount:180000},{id:2,budgetId:2,name:'Train tickets',amount:100000},{id:3,budgetId:3,name:'Books',amount:70000}];
    budgetId = 4;
    expenseId = 4;
    renderFinance();
    finMessage('Sample data only. Add or remove expenses to update the chart instantly.');
  }
  function renderFinance() {
    const selected = Number(category.value);
    category.replaceChildren(...budgets.map(b => {
      const option = el('option', b.name);
      option.value = b.id;
      return option;
    }));
    if (budgets.some(b => b.id === selected)) category.value = selected;
    const totals = new Map(budgets.map(b => [b.id, 0]));
    expenses.forEach(x => totals.set(x.budgetId, (totals.get(x.budgetId) || 0) + x.amount));
    const total = budgets.reduce((n,b) => n + b.limit, 0);
    const spent = expenses.reduce((n,x) => n + x.amount, 0);
    $('fin-budget').textContent = money(total / 100);
    $('fin-spent').textContent = money(spent / 100);
    $('fin-left').textContent = money((total - spent) / 100);
    $('fin-left').parentElement.classList.toggle('negative', spent > total);
    $('fin-chart').replaceChildren(...budgets.map(b => {
      const used = totals.get(b.id) || 0;
      const row = el('div', null, 'fin-chart-row');
      const label = el('span', b.name);
      const track = el('div', null, 'fin-track');
      const fill = el('div', null, 'fin-fill');
      fill.style.width = Math.min(100, used / b.limit * 100) + '%';
      fill.classList.toggle('over', used > b.limit);
      track.append(fill);
      row.append(label,track,el('span',money(used/100)+' / '+money(b.limit/100)));
      return row;
    }));
    const list = expenses.slice().reverse().map(x => {
      const row = el('li');
      const remove = el('button','×');
      remove.type = 'button';
      remove.setAttribute('aria-label','Remove '+x.name);
      remove.addEventListener('click', () => {
        expenses = expenses.filter(item => item.id !== x.id);
        renderFinance();
        finMessage('Expense removed. Totals updated.');
      });
      row.append(el('span',x.name+' · '+budgets.find(b => b.id===x.budgetId).name),el('span',money(x.amount/100)),remove);
      return row;
    });
    $('fin-list').replaceChildren(...(list.length ? list : [el('li','No expenses yet.')]));
  }
  $('expense-demo-form').addEventListener('submit', event => {
    event.preventDefault();
    const name = $('fin-name').value.trim();
    const amount = amountInCents($('fin-amount').value);
    const id = Number(category.value);
    if (!name || !amount || !budgets.some(b => b.id===id)) return finMessage('Enter a valid expense and amount.');
    if (expenses.length >= 100) return finMessage('Demo limit reached. Remove an expense or reset.');
    expenses.push({id:expenseId++,budgetId:id,name,amount});
    $('fin-name').value = '';
    renderFinance();
    const selected = budgets.find(b => b.id === id);
    const used = expenses.filter(x => x.budgetId === id).reduce((n,x) => n + x.amount, 0);
    finMessage(used > selected.limit ? 'Expense added. '+selected.name+' is over budget.' : 'Expense added. Dashboard updated.');
  });
  $('budget-demo-form').addEventListener('submit', event => {
    event.preventDefault();
    const name = $('budget-name').value.trim();
    const limit = amountInCents($('budget-limit').value);
    if (!name || !limit) return finMessage('Enter a valid budget name and limit.');
    if (budgets.some(b => b.name.toLowerCase() === name.toLowerCase())) return finMessage('A budget with that name already exists.');
    if (budgets.length >= 8) return finMessage('Demo limit: eight budgets. Reset to start again.');
    const id = budgetId++;
    budgets.push({id,name,limit});
    $('budget-demo-form').reset();
    renderFinance();
    category.value = id;
    finMessage('Budget created. You can now add expenses to it.');
  });
  $('fin-reset').addEventListener('click', () => {
    $('expense-demo-form').reset();
    $('budget-demo-form').reset();
    resetFinance();
  });
  resetFinance();

  // URL Shortener: server-style input validation, unique aliases, expiry,
  // and a bounded click history, simulated in the current page only.
  const reserved = new Set(['api','login','register','admin','health']);
  let links, active;
  const urlMessage = s => $('url-message').textContent = s;
  function isExpired(link) { return link.expiresAt !== null && link.expiresAt <= Date.now(); }
  function renderLink() {
    $('url-result').textContent = 'demo.local/'+active.code;
    $('url-destination').textContent = active.destination;
    $('url-clicks').textContent = String(active.count);
    const expired = isExpired(active);
    $('url-status').textContent = expired ? 'Expired' : active.expiresAt ? 'Expires '+new Date(active.expiresAt).toLocaleDateString('en-IN',{day:'numeric',month:'short'}) : 'Active';
    $('url-click').disabled = expired;
    const maximum = Math.max(1, active.count);
    const bars = Array.from({length:12}, (_,i) => {
      const bar = el('i');
      const eventCount = active.events.filter((_,index) => index%12===i).length;
      bar.style.setProperty('--height', Math.max(5, Math.min(100,eventCount / Math.max(1,Math.ceil(maximum/12))*100))+'%');
      return bar;
    });
    $('url-chart').replaceChildren(...bars);
    const rows = active.events.slice(-5).reverse().map(event => {
      const row = el('li');
      const time = el('time',new Date(event).toLocaleTimeString('en-IN'));
      time.dateTime = new Date(event).toISOString();
      row.append(el('span','302 · simulated redirect'),time);
      return row;
    });
    $('url-events').replaceChildren(...(rows.length ? rows : [el('li','No click events yet.')]));
  }
  function resetLinks() {
    active = {code:'portfolio',destination:'https://github.com/Aman07coder',expiresAt:null,count:0,events:[]};
    links = new Map([[active.code,active]]);
    $('url-demo-form').reset();
    renderLink();
    urlMessage('Demo links are not public redirects. Click simulation records a local event.');
  }
  $('url-demo-form').addEventListener('submit', event => {
    event.preventDefault();
    const destination = $('url-long').value.trim();
    let parsed;
    try { parsed = new URL(destination); } catch { return urlMessage('INVALID_URL · Enter a valid http or https URL.'); }
    if (!['http:','https:'].includes(parsed.protocol) || destination.length > 2048) return urlMessage('INVALID_URL · Only http and https destinations are allowed.');
    const alias = $('url-alias').value.trim().toLowerCase();
    if (alias && !/^[a-z0-9_-]{3,32}$/.test(alias)) return urlMessage('INVALID_ALIAS · Use 3–32 letters, digits, hyphens or underscores.');
    if (reserved.has(alias)) return urlMessage('RESERVED_ALIAS · Choose another alias.');
    if (links.has(alias)) return urlMessage('ALIAS_IN_USE · Choose another alias.');
    let code = alias;
    if (!code) {
      do { code = randomCode(); } while (links.has(code));
    }
    if (links.size >= 100) return urlMessage('Demo link limit reached. Reset to continue.');
    const days = Number($('url-expiry').value);
    active = {code,destination:parsed.href,expiresAt:days ? Date.now()+days*86400000 : null,count:0,events:[]};
    links.set(code,active);
    renderLink();
    urlMessage('201 Created · Local demo link generated. No public redirect was registered.');
  });
  $('url-click').addEventListener('click', () => {
    if (isExpired(active)) { renderLink(); return urlMessage('410 URL_EXPIRED · This link is expired.'); }
    active.count++;
    active.events.push(Date.now());
    if (active.events.length > 1000) active.events.shift();
    renderLink();
    urlMessage('302 simulated · Click count updated. No external site was opened.');
  });
  $('url-copy').addEventListener('click', () => copy('demo.local/'+active.code,urlMessage));
  $('url-reset').addEventListener('click',resetLinks);
  resetLinks();
})();
