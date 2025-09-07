// Example: Click to show alert
document.querySelectorAll(".product-card").forEach(card => {
  card.addEventListener("click", () => {
    const productName = card.querySelector("h2").textContent;
    alert(You clicked on ${productName});
  });
});


document.querySelectorAll(".icons button").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    alert(Button clicked: ${btn.innerHTML});
  });
});



document.getElementById("subscribeForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you for subscribing!");
    this.reset();
});



// Example: Social icon click event
document.querySelectorAll('.social-icons a').forEach(icon => {
  icon.addEventListener('click', e => {
    e.preventDefault();
    alert('Redirecting to social media...');
  });
});



document.getElementById('viewDetails').addEventListener('click', function() {
    alert('You clicked VIEW DETAILS!');
    // Add your logic here to handle the button click
});



document.querySelectorAll('.stat-number').forEach((element) => {
    let target = element.textContent.replace(/[^\d]/g,'');
    let isK = element.textContent.includes('k');
    if (isK) target = parseInt(target) * 1000;

    let count = 0;
    let increment = Math.ceil(target / 100);
    let interval = setInterval(() => {
        count += increment;
        if (count >= target) {
            element.textContent = element.textContent;
            clearInterval(interval);
        } else {
            element.textContent = isK ? Math.floor(count/1000)+'k' : count + '+';
        }
    }, 30);
});



// Optional: You can add a fade-in animation as members load
window.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.member').forEach((el, i) => {
        el.style.opacity = '0';
        setTimeout(() => {
            el.style.transition = 'opacity 0.6s';
            el.style.opacity = '1';
        }, 300 * i);
    });
});


// Size selection
const sizeButtons = document.querySelectorAll('.size-btn');
sizeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        sizeButtons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        // Optional: Update price based on size
        const priceMap = {
            "75ML": "85.00",
            "150ML": "135.00",
            "200ML": "175.00"
        };
        document.getElementById('price').textContent = priceMap[btn.getAttribute('data-size')];
    });
});

// Quantity adjust
const qtySpan = document.getElementById('qty');
document.getElementById('decrease').onclick = () => {
    let value = parseInt(qtySpan.textContent, 10);
    if(value > 1) qtySpan.textContent = value - 1;
};
document.getElementById('increase').onclick = () => {
    let value = parseInt(qtySpan.textContent, 10);
    qtySpan.textContent = value + 1;
};

const descTab = document.getElementById('descTab');
const revTab = document.getElementById('revTab');
const descContent = document.getElementById('descContent');
const revContent = document.getElementById('revContent');
const underline = document.querySelector('.tab-underline');

descTab.onclick = () => {
  descTab.classList.add('active');
  revTab.classList.remove('active');
  descContent.style.display = 'block';
  revContent.style.display = 'none';
  underline.style.marginLeft = '0px';
};

revTab.onclick = () => {
  descTab.classList.remove('active');
  revTab.classList.add('active');
  descContent.style.display = 'none';
  revContent.style.display = 'block';
  underline.style.marginLeft = '160px'; // Tab width matches .tab-underline width
};

// Optional: adjust margin for underline on window resize/smaller screens
window.addEventListener('resize', () => {
  if(window.innerWidth <= 600) {
    underline.style.marginLeft = revTab.classList.contains('active') ? '110px' : '0px';
  } else {
    underline.style.marginLeft = revTab.classList.contains('active') ? '160px' : '0px';
  }
});

// Sample interaction: show alert on Add to Cart button click
document.querySelectorAll('.actions button[title="Add to Cart"]').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Added to cart!');
    });
});



