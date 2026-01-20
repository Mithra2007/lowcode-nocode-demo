// script.js - final upgraded for professional look with buttons and card images

function generateApp() {
  const name = document.getElementById('appName').value;
  const idea = document.getElementById('appIdea').value.toLowerCase();
  const output = document.getElementById('generatedSite');

  if (!name || !idea) {
    alert('Please enter website name and idea');
    return;
  }

  let theme = {
    bgColor: '#f7f9fc',
    imgUrl: '',
    title: name,
    content: 'Welcome to your website.',
    cards: []
  };

  // Bakery
  if (idea.includes('bakery') || idea.includes('cake')) {
    theme = {
      bgColor: '#fff7ed',
      imgUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=60',
      title: name,
      content: 'Welcome to our bakery. We provide fresh cakes, pastries and baked items.',
      cards: [
        {title: 'Cakes', desc: 'Delicious and fresh cakes of all types.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAp_H2rap7eGXnD46LLmz7nRe3TX4yQH41Dw&s', btn:'Order Now'},
        {title: 'Pastries', desc: 'Sweet pastries baked daily.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8aXsj3VS8zdlIp6SKIehsLJraWh_p4sHNjw&s', btn:'Order Now'},
        {title: 'Drinks', desc: 'Fresh juices and beverages.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6HXvdfM_cFEoZrvsWqiF34xIscglvtQf7jQ&s', btn:'Order Now'}
      ]
    };
  }
  // Education
  else if (idea.includes('school') || idea.includes('education')) {
    theme = {
      bgColor: '#eef2ff',
      imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsrwjtij9Q7UxFNwWNvhm71GXCyQi3sIqKaQ&s',
      title: name,
      content: 'Welcome to our education platform. We help students learn and grow.',
      cards: [
        {title: 'Courses', desc: 'Various courses for students.', img:'https://usheredu.com/wp-content/uploads/2024/12/Types-of-courses-1024x1024.png', btn:'Enroll Now'},
        {title: 'Teachers', desc: 'Experienced teaching staff.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG5CtHdaYDM7xRdnbZ3AA-zHSQfBIMjqyUfQ&s', btn:'Meet Now'},
        {title: 'Events', desc: 'Workshops and events.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsxAQU_0lVy5fe4IWZJpGa0IDU4S83Gpenww&s', btn:'Join Now'}
      ]
    };
  }
  // Shop/Business
  else if (idea.includes('shop') || idea.includes('business')) {
    theme = {
      bgColor: '#ecfeff',
      imgUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=60',
      title: name,
      content: 'Welcome to our business website. Explore our products and services.',
      cards: [
        {title: 'Products', desc: 'Explore our wide range of products.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUbAI7XV_-qioBQbcVpTmBGqamNChZZXRg6w&s', btn:'Buy Now'},
        {title: 'Offers', desc: 'Special deals and discounts.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtHdh0co_KS3cAL_3KybYN6juNTUtTPE8hEA&s', btn:'Shop Now'},
        {title: 'Featured', desc: 'Top products featured here.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJu5fUeUN8aw3i7_3YdmE4SQ0dkYTomUk3rA&s', btn:'Buy Now'}
      ]
    };
  }
  // Travel
  else if (idea.includes('travel') || idea.includes('tourism')) {
    theme = {
      bgColor: '#d0f0fd',
      imgUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60',
      title: name,
      content: 'Discover amazing destinations and travel packages.',
      cards: [
        {title: 'Destinations', desc: 'Explore beautiful locations.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHMGdU7aRwZsG5jp-TEmm_LDnlirEhkix8BA&s', btn:'View Now'},
        {title: 'Packages', desc: 'Affordable travel packages.', img:'https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=400&q=60', btn:'Book Now'},
        {title: 'Offers', desc: 'Special travel deals.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCYPGABjLERVUPOWXPO2wea_8WGW-qC9Gzew&s', btn:'Check Now'}
      ]
    };
  }
  // Cosmetics/Beauty
  else if (idea.includes('cosmetic') || idea.includes('beauty') || idea.includes('skincare')) {
    theme = {
      bgColor: '#ffe4f0',
      imgUrl: 'https://t4.ftcdn.net/jpg/03/17/09/57/360_F_317095717_dcvkRa9F8lOHgvfTVEVwQEKuHMoBviQO.jpg',
      title: name,
      content: 'Explore our beauty and cosmetic products.',
      cards: [
        {title: 'Products', desc: 'Makeup, skincare and more.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlpZk6SO4b9fcYkt8u61ckhzCdRQ-I5bBP5g&s', btn:'Shop Now'},
        {title: 'Bestsellers', desc: 'Top-selling beauty products.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBmEBycYvCvtCu4LW3tjVOYDKJJvm87a3oyg&s', btn:'View Now'},
        {title: 'Tutorials', desc: 'Tips and tutorials for using products.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXwaFH80Q3w_E30q356pZTofpN9P2c8vXCEw&s', btn:'Learn Now'}
      ]
    };
  }
  // Event Planning
  else if (idea.includes('event') || idea.includes('party') || idea.includes('planning')) {
    theme = {
      bgColor: '#fff0e0',
      imgUrl: 'https://www.qceventplanning.com/blog/wp-content/uploads/2022/09/How-to-brand-your-event-planning-business-Feature-Image.jpg',
      title: name,
      content: 'Professional event planning services for every occasion.',
      cards: [
        {title: 'Services', desc: 'Complete event planning solutions.', img:'https://tiimg.tistatic.com/fp/1/007/461/event-management-services-438.jpg', btn:'Book Now'},
        {title: 'Packages', desc: 'Custom packages for your needs.', img:'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=400&q=60', btn:'View Now'},
        {title: 'Contact', desc: 'Get in touch for bookings.', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaqs9-TnfsJzOBrU3HBJrZsUrOiWxYXXvnow&s', btn:'Contact Now'}
      ]
    };
  }

  // Generate HTML with cards + images + buttons
  let cardsHTML = theme.cards.map(c => `<div class='card'><img src='${c.img}' style='width:100%; border-radius:8px; margin-bottom:8px;'><h5>${c.title}</h5><p>${c.desc}</p><button>${c.btn}</button></div>`).join('');

  output.innerHTML = `
    <div class='generated' style="background:${theme.bgColor}; background-image:url('${theme.imgUrl}');">
      <div class='generated-overlay'>
        <h2>${theme.title}</h2>
        <p>${theme.content}</p>
        <h4>About</h4>
        <p>${idea}</p>
        <div class='cards'>${cardsHTML}</div>
        <h4>Contact</h4>
        <p>Email: contact@${name.replace(/\s+/g,'').toLowerCase()}.com</p>
      </div>
    </div>
  `;
}
