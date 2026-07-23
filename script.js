// Attach click event handlers to elements with the "linkable" class
document.querySelectorAll('.card').forEach(function(element) {
    element.addEventListener('click', function() {
      // Get the URL from the data-url attribute
      var url = element.getAttribute('title');
      
      // Navigate to the URL
      window.location.href = url;
    });
  });
  