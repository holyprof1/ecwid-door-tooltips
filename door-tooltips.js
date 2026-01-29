/**
 * ECWID DOOR TOOLTIPS
 * 
 * HOW TO EDIT IMAGE URLS:
 * 1. Find the section below that says "EDIT IMAGE URLS HERE"
 * 2. Replace the URL between the quotes '...' for each option
 * 3. Save this file
 * 4. Commit changes to GitHub
 * 5. Wait 1-2 minutes for changes to take effect
 */

(function() {
  'use strict';
  
  console.log('🔧 Door Tooltips Script Loading...');
  
  // ========================================
  // EDIT IMAGE URLS HERE
  // Replace the URLs below with your own images
  // ========================================
  var imageUrls = {
    'Door Core Type': 'https://d2j6dbq0eux0bg.cloudfront.net/images-tmp/29184173/5555334530.webp',
    'Door Height': 'https://d2j6dbq0eux0bg.cloudfront.net/images-tmp/29184173/5555334530.webp',
    'Door Width': 'https://d2j6dbq0eux0bg.cloudfront.net/images-tmp/29184173/5555334530.webp',
    'Wall Depth': 'https://d2j6dbq0eux0bg.cloudfront.net/images-tmp/29184173/5555334530.webp',
    'Hinge Type': 'https://d2j6dbq0eux0bg.cloudfront.net/images-tmp/29184173/5555334530.webp',
    'Hinge Finish': 'https://d2j6dbq0eux0bg.cloudfront.net/images-tmp/29184173/5555334530.webp',
    'Handing': 'https://d2j6dbq0eux0bg.cloudfront.net/images-tmp/29184173/5555334530.webp'
  };
  // ========================================
  
  function addTooltipIcons() {
    var labels = document.querySelectorAll('.details-product-option__title');
    
    if (labels.length === 0) {
      console.log('⏳ Labels not ready yet...');
      return false;
    }
    
    console.log('✅ Found ' + labels.length + ' option labels');
    
    for (var i = 0; i < labels.length; i++) {
      var label = labels[i];
      
      // Skip if already has icon
      if (label.querySelector('.door-info-icon')) continue;
      
      var labelText = label.textContent.trim();
      var imageUrl = null;
      
      // Find matching image URL
      for (var optionName in imageUrls) {
        if (labelText.indexOf(optionName) !== -1) {
          imageUrl = imageUrls[optionName];
          break;
        }
      }
      
      if (imageUrl) {
        console.log('➕ Adding icon to: ' + labelText);
        
        // Create ? icon
        var icon = document.createElement('span');
        icon.className = 'door-info-icon';
        icon.innerHTML = '?';
        icon.title = 'Click for more info';
        
        // Create popup
        var popup = document.createElement('div');
        popup.className = 'door-info-popup';
        
        var closeBtn = document.createElement('span');
        closeBtn.className = 'popup-close-btn';
        closeBtn.innerHTML = '×';
        
        var img = document.createElement('img');
        img.src = imageUrl;
        img.alt = 'Product guide';
        
        popup.appendChild(closeBtn);
        popup.appendChild(img);
        document.body.appendChild(popup);
        
        // Event handlers using closure
        (function(icon, popup) {
          
          // Desktop: hover to show
          icon.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) {
              var allPopups = document.querySelectorAll('.door-info-popup');
              for (var j = 0; j < allPopups.length; j++) {
                if (allPopups[j] !== popup) {
                  allPopups[j].classList.remove('active');
                }
              }
              popup.classList.add('active');
              var rect = icon.getBoundingClientRect();
              popup.style.left = (rect.right + 15) + 'px';
              popup.style.top = (rect.top - 50) + 'px';
            }
          });
          
          icon.addEventListener('mouseleave', function() {
            if (window.innerWidth > 768) {
              setTimeout(function() {
                var isHovering = popup.matches(':hover');
                if (!isHovering) {
                  popup.classList.remove('active');
                }
              }, 200);
            }
          });
          
          popup.addEventListener('mouseleave', function() {
            if (window.innerWidth > 768) {
              popup.classList.remove('active');
            }
          });
          
          // Mobile & Desktop: click to toggle
          icon.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            var allPopups = document.querySelectorAll('.door-info-popup');
            for (var j = 0; j < allPopups.length; j++) {
              if (allPopups[j] !== popup) {
                allPopups[j].classList.remove('active');
              }
            }
            
            var isActive = popup.classList.contains('active');
            if (isActive) {
              popup.classList.remove('active');
            } else {
              popup.classList.add('active');
              var rect = icon.getBoundingClientRect();
              if (window.innerWidth > 768) {
                popup.style.left = (rect.right + 15) + 'px';
                popup.style.top = (rect.top - 50) + 'px';
              } else {
                popup.style.left = '5vw';
                popup.style.top = '10%';
              }
            }
          });
          
          // Close button
          closeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            popup.classList.remove('active');
          });
          
        })(icon, popup);
        
        // Add icon to label
        label.appendChild(icon);
      }
    }
    
    console.log('✅ All icons added successfully!');
    return true;
  }
  
  // Close all popups when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.classList.contains('door-info-icon') && 
        !e.target.classList.contains('popup-close-btn') &&
        !e.target.closest('.door-info-popup')) {
      var allPopups = document.querySelectorAll('.door-info-popup');
      for (var i = 0; i < allPopups.length; i++) {
        allPopups[i].classList.remove('active');
      }
    }
  });
  
  // Try adding icons multiple times until successful
  var attempts = 0;
  var maxAttempts = 20;
  
  function tryAddIcons() {
    console.log('🔄 Attempt ' + (attempts + 1) + ' of ' + maxAttempts);
    
    if (addTooltipIcons()) {
      console.log('🎉 Door Tooltips installed successfully!');
      return;
    }
    
    attempts++;
    if (attempts < maxAttempts) {
      setTimeout(tryAddIcons, 500);
    } else {
      console.log('❌ Could not find product options after ' + maxAttempts + ' attempts');
    }
  }
  
  // Start trying after a delay
  setTimeout(tryAddIcons, 2000);
  
})();
