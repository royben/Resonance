const $ = selector => document.querySelector(selector);
const dialog = $('dialog'), input = $('input'), results = $('#results');
let index;
function render() {
    const words = input.value.trim().toLowerCase().split(/\s+/);
    const matches = index.filter(p => words.every(w =>
        [p.title,p.description,p.keywords,p.href].join(' ').toLowerCase().includes(w)));
    // A guide title or API name is a better match than a passing mention.
    const score = p => words.reduce((sum, word) => sum +
        (p.title.toLowerCase().includes(word) ? 5 : 0) +
        (p.href.includes(word) ? 3 : 0) +
        (p.keywords.toLowerCase().includes(word) ? 1 : 0), 0);
    matches.sort((a, b) => score(b) - score(a));
    results.replaceChildren();
    if (!matches.length) results.textContent = 'No matches. Try TCP, RPC or Bluetooth.';
    for (const p of matches) {
        const link = document.createElement('a'), summary = document.createElement('small');
        link.href = p.href;
        link.textContent = p.title;
        summary.textContent = p.description;
        link.append(summary);
        results.append(link);
    }
}
$('#find').onclick = async () => {
    dialog.showModal();
    input.focus();
    input.select();
    try {
        index ??= await (await fetch('/Resonance/search.json')).json();
        render();
    } catch {
        results.textContent = 'Search unavailable. Use the navigation links to browse the guides.';
    }
};
$('#close').onclick = () => dialog.close();
input.oninput = () => { if (index) render(); };
input.onkeydown = e => {
    if (e.key === 'Enter') results.querySelector('a')?.click();
    if (e.key === 'ArrowDown') results.querySelector('a')?.focus();
};
$('#menu').onclick = () => {
    const open = $('#nav').classList.toggle('open');
    $('#menu').setAttribute('aria-expanded', String(open));
    $('#menu').textContent = open ? 'Close' : 'Menu';
};
document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        $('#find').click();
    }
    if (e.key === 'Escape' && !dialog.open && $('#nav').classList.contains('open')) $('#menu').click();
});
document.querySelectorAll('.copy').forEach(button => {
    button.onclick = async () => {
        const code = button.closest('.code').querySelector('code');
        try {
            await navigator.clipboard.writeText(code.textContent);
            button.textContent = 'Copied';
        } catch {
            window.getSelection().selectAllChildren(code);
            button.textContent = 'Selected';
        }
        setTimeout(() => button.textContent = 'Copy', 1800);
    };
});
