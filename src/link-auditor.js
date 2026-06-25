(async function () {
  const links = document.querySelectorAll('a');
  const currentOrigin = window.location.origin;

  const counts = { valid: 0, broken: 0, redirected: 0, external: 0 };
  const details = { broken: [], redirected: [] };

  for (let link of links) {
    const href = link.href;
    const text = link.innerText.trim().substring(0, 50) || '(no text)';

    if (!href || href.startsWith('javascript:') || href.startsWith('mailto:')) continue;

    if (href.startsWith(currentOrigin)) {
      try {
        const response = await fetch(href, { method: 'HEAD' });

        if (response.redirected) {
          counts.redirected++;
          details.redirected.push({ text, url: href, dest: response.url });
          link.style.backgroundColor = '#fed7aa';
          link.style.outline = '2px solid #ea580c';
          link.title = 'Redirected to: ' + response.url;
        } else if (response.ok) {
          counts.valid++;
          link.style.backgroundColor = '#a7f3d0';
          link.style.outline = '2px solid #059669';
          link.title = 'OK';
        } else {
          counts.broken++;
          details.broken.push({ text, url: href, status: response.status });
          link.style.backgroundColor = '#fecaca';
          link.style.outline = '2px solid #dc2626';
          link.title = 'Status: ' + response.status;
        }
      } catch (error) {
        counts.broken++;
        details.broken.push({ text, url: href, status: 'Network Error' });
        link.style.backgroundColor = '#fecaca';
        link.style.outline = '2px solid #dc2626';
        link.title = 'Network Error';
      }
    } else {
      counts.external++;
      link.style.backgroundColor = '#fef08a';
      link.style.outline = '2px dashed #ca8a04';
      link.title = 'External Link (Skipped)';
    }

    link.style.color = 'black';
  }

  // Build summary panel
  const panel = document.createElement('div');
  panel.style.cssText = [
    'position:fixed',
    'top:20px',
    'right:20px',
    'width:350px',
    'max-height:80vh',
    'overflow-y:auto',
    'background:#fff',
    'color:#000',
    'border:2px solid #333',
    'box-shadow:0 4px 8px rgba(0,0,0,0.2)',
    'z-index:999999',
    'padding:15px',
    'font-family:sans-serif',
    'font-size:14px',
    'border-radius:8px',
  ].join(';');

  let html = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;border-bottom:1px solid #ccc;padding-bottom:5px;">
      <h2 style="margin:0;font-size:16px;">Link Audit Summary</h2>
      <button onclick="this.parentElement.parentElement.remove()" style="cursor:pointer;background:#ef4444;color:#fff;border:none;border-radius:4px;padding:4px 8px;">Close</button>
    </div>
    <b>Counts:</b><br/>
    ✅ Valid: ${counts.valid}<br/>
    ⚠️ Redirected: ${counts.redirected}<br/>
    ❌ Broken: ${counts.broken}<br/>
    ⏭️ External: ${counts.external}<br/>
    <hr style="margin:10px 0;"/>
  `;

  if (details.broken.length > 0) {
    html += '<b style="color:#dc2626">Broken Links:</b><ul style="margin:5px 0;padding-left:20px;">';
    details.broken.forEach((item) => {
      html += `<li style="margin-bottom:5px;"><b>${item.text}</b><br/><a href="${item.url}" style="color:blue;font-size:12px;" target="_blank">${item.url}</a> (${item.status})</li>`;
    });
    html += '</ul>';
  }

  if (details.redirected.length > 0) {
    html += '<b style="color:#ea580c">Redirected Links:</b><ul style="margin:5px 0;padding-left:20px;">';
    details.redirected.forEach((item) => {
      html += `<li style="margin-bottom:5px;"><b>${item.text}</b><br/><a href="${item.url}" style="color:blue;font-size:12px;" target="_blank">${item.url}</a><br/>➡️ <span style="font-size:12px;color:#555;">${item.dest}</span></li>`;
    });
    html += '</ul>';
  }

  panel.innerHTML = html;
  document.body.appendChild(panel);
})();
