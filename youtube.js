
document.querySelector('.menu-btn').addEventListener('click', function() {
  
  const spans = document.querySelectorAll('.sidebar span');
  spans.forEach(span => {
  
    if (span.style.display === 'none') {
      span.style.display = 'inline';
    } else {
      span.style.display = 'none';
    }
  });
});

