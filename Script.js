// Login form
  document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('تم إرسال بيانات الدخول بنجاح');
  });

  // Toggle password visibility
  document.getElementById('eyeBtn').addEventListener('click', function() {
    var input = document.getElementById('pwdInput');
    if (input.type === 'password') {
      input.type = 'text';
      this.textContent = '🙈';
    } else {
      input.type = 'password';
      this.textContent = '👁';
    }
  });

  // Spec tabs
  (function() {
    var tabs = document.querySelectorAll('.tab-btn');
    var panels = document.querySelectorAll('.spec-panel');
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        tabs.forEach(function(t) { t.classList.remove('active'); });
        panels.forEach(function(p) { p.classList.remove('active'); });
        tab.classList.add('active');
        document.querySelector('.spec-panel[data-panel="' + tab.dataset.tab + '"]').classList.add('active');
      });
    });
  })();

  // Pay badge highlight
  document.querySelectorAll('.pay-badge').forEach(function(badge) {
    badge.addEventListener('click', function() {
      document.querySelectorAll('.pay-badge').forEach(function(b) {
        b.style.background = '';
        b.style.borderColor = '';
      });
      this.style.background = 'rgba(141,198,63,.15)';
      this.style.borderColor = '#8dc63f';
    });
  });

  // Device more button (scroll to specs)
  document.querySelectorAll('.device-more').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.getElementById('specs').scrollIntoView({ behavior: 'smooth' });
    });
  });