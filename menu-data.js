// फक्त पाहण्यासाठी (View-Only) डिजिटल मेनू डेटा
// type: "veg" किंवा "nonveg"
// category: मेनूतील कॅटेगरीचे नाव

export const MENUS = {
  // १. दोन्ही (Veg + Non-Veg) असलेले फॅमिली रेस्टॉरंट
  shree: {
    name: "श्री फॅमिली रेस्टॉरंट",
    items: [
      // Soups
      { name: "Veg Manchow Soup", price: 110, type: "veg", category: "Soups" },
      { name: "Tomato Soup", price: 100, type: "veg", category: "Soups" },
      { name: "Hot & Sour Veg Soup", price: 110, type: "veg", category: "Soups" },
      { name: "Chicken Manchow Soup", price: 130, type: "nonveg", category: "Soups" },
      { name: "Chicken Clear Soup", price: 120, type: "nonveg", category: "Soups" },

      // Papad & Salad
      { name: "Roasted Papad", price: 25, type: "veg", category: "Papad & Salad" },
      { name: "Fry Papad", price: 30, type: "veg", category: "Papad & Salad" },
      { name: "Masala Papad", price: 50, type: "veg", category: "Papad & Salad" },
      { name: "Green Salad", price: 60, type: "veg", category: "Papad & Salad" },
      { name: "Boondi Raita", price: 70, type: "veg", category: "Papad & Salad" },

      // Starters
      { name: "Veg Manchurian Dry", price: 180, type: "veg", category: "Starters" },
      { name: "Paneer Chilli Dry", price: 220, type: "veg", category: "Starters" },
      { name: "Paneer Tikka", price: 240, type: "veg", category: "Starters" },
      { name: "Veg Crispy", price: 190, type: "veg", category: "Starters" },
      { name: "Hara Bhara Kabab", price: 190, type: "veg", category: "Starters" },
      { name: "Chicken Lollipop (6 pcs)", price: 250, type: "nonveg", category: "Starters" },
      { name: "Chicken Chilli Dry", price: 240, type: "nonveg", category: "Starters" },
      { name: "Chicken Crispy", price: 250, type: "nonveg", category: "Starters" },
      { name: "Chicken Tikka", price: 270, type: "nonveg", category: "Starters" },

      // Veg Main Course (भाज्या)
      { name: "Paneer Butter Masala", price: 230, type: "veg", category: "Veg Main Course" },
      { name: "Paneer Tikka Masala", price: 250, type: "veg", category: "Veg Main Course" },
      { name: "Paneer Kadai", price: 240, type: "veg", category: "Veg Main Course" },
      { name: "Palak Paneer", price: 220, type: "veg", category: "Veg Main Course" },
      { name: "Veg Kolhapuri", price: 210, type: "veg", category: "Veg Main Course" },
      { name: "Mix Veg", price: 190, type: "veg", category: "Veg Main Course" },
      { name: "Kaju Curry", price: 260, type: "veg", category: "Veg Main Course" },
      { name: "Kaju Masala", price: 270, type: "veg", category: "Veg Main Course" },
      { name: "Shev Bhaji", price: 170, type: "veg", category: "Veg Main Course" },
      { name: "Aloo Matar", price: 160, type: "veg", category: "Veg Main Course" },

      // Non-Veg Main Course
      { name: "Butter Chicken", price: 320, type: "nonveg", category: "Non-Veg Main Course" },
      { name: "Chicken Tikka Masala", price: 310, type: "nonveg", category: "Non-Veg Main Course" },
      { name: "Chicken Kolhapuri", price: 280, type: "nonveg", category: "Non-Veg Main Course" },
      { name: "Chicken Handi (Half)", price: 330, type: "nonveg", category: "Non-Veg Main Course" },
      { name: "Chicken Handi (Full)", price: 580, type: "nonveg", category: "Non-Veg Main Course" },
      { name: "Mutton Rogan Josh", price: 390, type: "nonveg", category: "Non-Veg Main Course" },
      { name: "Mutton Handi (Half)", price: 420, type: "nonveg", category: "Non-Veg Main Course" },
      { name: "Egg Curry", price: 180, type: "nonveg", category: "Non-Veg Main Course" },
      { name: "Egg Masala", price: 190, type: "nonveg", category: "Non-Veg Main Course" },

      // Dal
      { name: "Dal Fry", price: 140, type: "veg", category: "Dal" },
      { name: "Dal Tadka", price: 160, type: "veg", category: "Dal" },
      { name: "Dal Makhani", price: 190, type: "veg", category: "Dal" },

      // South Indian
      { name: "Sada Dosa", price: 70, type: "veg", category: "South Indian" },
      { name: "Masala Dosa", price: 90, type: "veg", category: "South Indian" },
      { name: "Mysore Masala Dosa", price: 110, type: "veg", category: "South Indian" },
      { name: "Idli Sambar", price: 60, type: "veg", category: "South Indian" },
      { name: "Medu Vada Sambar", price: 70, type: "veg", category: "South Indian" },
      { name: "Onion Uttappa", price: 95, type: "veg", category: "South Indian" },

      // Chinese
      { name: "Veg Fried Rice", price: 170, type: "veg", category: "Chinese" },
      { name: "Veg Schezwan Rice", price: 190, type: "veg", category: "Chinese" },
      { name: "Veg Hakka Noodles", price: 180, type: "veg", category: "Chinese" },
      { name: "Veg Schezwan Noodles", price: 190, type: "veg", category: "Chinese" },
      { name: "Chicken Fried Rice", price: 210, type: "nonveg", category: "Chinese" },
      { name: "Chicken Schezwan Rice", price: 220, type: "nonveg", category: "Chinese" },
      { name: "Chicken Hakka Noodles", price: 220, type: "nonveg", category: "Chinese" },

      // Rice & Biryani
      { name: "Steamed Rice", price: 110, type: "veg", category: "Rice & Biryani" },
      { name: "Jeera Rice", price: 130, type: "veg", category: "Rice & Biryani" },
      { name: "Dal Khichdi", price: 160, type: "veg", category: "Rice & Biryani" },
      { name: "Veg Pulav", price: 180, type: "veg", category: "Rice & Biryani" },
      { name: "Veg Biryani", price: 210, type: "veg", category: "Rice & Biryani" },
      { name: "Egg Biryani", price: 220, type: "nonveg", category: "Rice & Biryani" },
      { name: "Chicken Dum Biryani", price: 260, type: "nonveg", category: "Rice & Biryani" },
      { name: "Mutton Dum Biryani", price: 340, type: "nonveg", category: "Rice & Biryani" },

      // Roti & Breads
      { name: "Tandoori Roti", price: 25, type: "veg", category: "Roti & Breads" },
      { name: "Butter Tandoori Roti", price: 30, type: "veg", category: "Roti & Breads" },
      { name: "Wheat Chapati", price: 20, type: "veg", category: "Roti & Breads" },
      { name: "Jowar / Bajra Bhakri", price: 35, type: "veg", category: "Roti & Breads" },
      { name: "Plain Naan", price: 40, type: "veg", category: "Roti & Breads" },
      { name: "Butter Naan", price: 50, type: "veg", category: "Roti & Breads" },
      { name: "Garlic Naan", price: 65, type: "veg", category: "Roti & Breads" },
      { name: "Butter Kulcha", price: 55, type: "veg", category: "Roti & Breads" },

      // Beverages
      { name: "Mineral Water (1L)", price: 25, type: "veg", category: "Beverages" },
      { name: "Masala Taak", price: 40, type: "veg", category: "Beverages" },
      { name: "Fresh Lime Soda", price: 60, type: "veg", category: "Beverages" },
      { name: "Sweet Lassi", price: 70, type: "veg", category: "Beverages" },
      { name: "Cold Coffee", price: 90, type: "veg", category: "Beverages" },
      { name: "Hot Tea / Coffee", price: 35, type: "veg", category: "Beverages" },

      // Desserts
      { name: "Gulab Jamun (2 pcs)", price: 60, type: "veg", category: "Desserts" },
      { name: "Vanilla Ice Cream", price: 70, type: "veg", category: "Desserts" },
      { name: "Butterscotch Ice Cream", price: 85, type: "veg", category: "Desserts" },
      { name: "Fruit Salad with Ice Cream", price: 110, type: "veg", category: "Desserts" },
      { name: "Rasmalai (2 pcs)", price: 90, type: "veg", category: "Desserts" }
    ]
  },

  // २. फक्त शुद्ध शाकाहारी (Pure Veg) रेस्टॉरंट
  spicegarden: {
    name: "स्पाईस गार्डन रेस्टॉरंट",
    items: [
      { name: "Tomato Soup", price: 95, type: "veg", category: "Soups" },
      { name: "Veg Manchow Soup", price: 110, type: "veg", category: "Soups" },
      { name: "Roasted Papad", price: 25, type: "veg", category: "Papad & Salad" },
      { name: "Masala Papad", price: 50, type: "veg", category: "Papad & Salad" },
      { name: "Green Salad", price: 60, type: "veg", category: "Papad & Salad" },
      { name: "Hara Bhara Kabab", price: 190, type: "veg", category: "Starters" },
      { name: "Paneer Tikka", price: 240, type: "veg", category: "Starters" },
      { name: "Veg Manchurian Dry", price: 180, type: "veg", category: "Starters" },
      { name: "Paneer Kadai", price: 250, type: "veg", category: "Veg Main Course" },
      { name: "Paneer Butter Masala", price: 240, type: "veg", category: "Veg Main Course" },
      { name: "Veg Kolhapuri", price: 210, type: "veg", category: "Veg Main Course" },
      { name: "Kaju Masala", price: 260, type: "veg", category: "Veg Main Course" },
      { name: "Dal Fry", price: 145, type: "veg", category: "Dal" },
      { name: "Dal Tadka", price: 165, type: "veg", category: "Dal" },
      { name: "Masala Dosa", price: 90, type: "veg", category: "South Indian" },
      { name: "Idli Sambar", price: 60, type: "veg", category: "South Indian" },
      { name: "Veg Fried Rice", price: 170, type: "veg", category: "Chinese" },
      { name: "Jeera Rice", price: 130, type: "veg", category: "Rice & Biryani" },
      { name: "Veg Biryani", price: 210, type: "veg", category: "Rice & Biryani" },
      { name: "Butter Roti", price: 30, type: "veg", category: "Roti & Breads" },
      { name: "Butter Naan", price: 50, type: "veg", category: "Roti & Breads" },
      { name: "Masala Taak", price: 40, type: "veg", category: "Beverages" },
      { name: "Cold Coffee", price: 90, type: "veg", category: "Beverages" },
      { name: "Gulab Jamun (2 pcs)", price: 60, type: "veg", category: "Desserts" }
    ]
  }
};
