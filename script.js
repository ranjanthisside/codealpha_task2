// Sidebar toggle script
const openSidebarBtn = document.getElementById('openSidebar');
const closeSidebarBtn = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebar');
openSidebarBtn.addEventListener('click', () => {
    sidebar.classList.add('open');
});
closeSidebarBtn.addEventListener('click', () => {
    sidebar.classList.remove('open');
});
// Optional: Close sidebar when clicking outside
window.addEventListener('click', (e) => {
    if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target !== openSidebarBtn) {
        sidebar.classList.remove('open');
    }
});


// Basic calculator script

(function(){
  const display = document.getElementById('display');
  const buttons = document.querySelectorAll('.buttons button');
  let current = '0';

  function render(){
    display.textContent = current || '0';
  }

  function setCurrent(val){
    current = String(val);
    render();
  }

  function pushToken(token){
    // replace leading zero when appropriate
    if(current === '0' && token.match(/[0-9.]/)) current = token;
    else current += token;
    render();
  }

  function backspace(){
    if(current.length <= 1) { current = '0'; }
    else current = current.slice(0, -1);
    render();
  }

  function clearAll(){ current = '0'; render(); }

  function sanitizeExpr(expr){
    // Convert UI operators to JS equivalents
    expr = expr.replace(/×/g, '*').replace(/÷/g, '/');
    // Handle percent: convert number% to (number/100)
    expr = expr.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
    // Trim trailing operators
    expr = expr.replace(/[+\-*/.\s]+$/,'');
    return expr;
  }

  function formatResult(n){
    if(typeof n !== 'number' || !isFinite(n)) return String(n);
    // Show integer without decimals, otherwise limit to 10 significant digits
    if(Math.abs(Math.round(n) - n) < 1e-12) return String(Math.round(n));
    return Number(n.toPrecision(12)).toString();
  }

  function evaluate(){
    let expr = current;
    try{
      expr = sanitizeExpr(expr);
      if(!expr) return setCurrent('0');
      // Basic safety: allow only digits, operators, parentheses, decimal point
      if(/[^0-9+\-*/().%\s]/.test(expr)) return setCurrent('Error');
      const result = Function('return (' + expr + ')')();
      setCurrent(formatResult(result));
    }catch(e){
      setCurrent('Error');
    }
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      if(action === 'clear') return clearAll();
      if(action === 'backspace') return backspace();
      if(action === '=') return evaluate();
      // numbers and operators
      pushToken(action);
    });
  });

  // Keyboard support
  document.addEventListener('keydown', (e) => {
    const key = e.key;
    if(key === 'Enter') { e.preventDefault(); return evaluate(); }
    if(key === 'Backspace') { e.preventDefault(); return backspace(); }
    if(key === 'Escape' || key ==='c' || key === 'C' ) { e.preventDefault(); return clearAll(); }
    if(key === '+' || key === '-' || key === '*' || key === '/' || key === '.' ) { pushToken(key); return; }
    if(/^[0-9]$/.test(key)) { pushToken(key); return; }
    if(key === '%') { pushToken('%'); return; }
  });

  // initial render
  render();
})();
