export const RECIPES = [
  {
    id: "1", name: "Butter Chicken", state: "Punjab", category: "Main Course",
    author: "Chef Ravi", time: "45 mins", servings: 4, difficulty: "Medium", date: "Jan 12, 2024",
    rating: 4.8, reviews: 12400,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&h=400&fit=crop",
    ingredients: "Chicken, Butter, Tomato Puree, Cream, Onion, Garlic, Ginger, Garam Masala, Kashmiri Chilli, Salt",
    description: "A rich and creamy North Indian curry with tender chicken in a velvety tomato-butter sauce.",
    steps: "Marinate chicken with yogurt and spices for 2 hours. Grill or pan-fry the chicken until cooked. In a pan, melt butter and sauté onions until golden. Add garlic and ginger paste and cook for 2 minutes. Add tomato puree and cook until oil separates. Add cream and garam masala and stir well. Add the cooked chicken and simmer for 10 minutes. Serve hot with naan or rice."
  },
  {
    id: "2", name: "Biryani", state: "Hyderabad", category: "Main Course",
    author: "Chef Salma", time: "90 mins", servings: 6, difficulty: "Hard", date: "Feb 3, 2024",
    rating: 4.9, reviews: 18700,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&h=400&fit=crop",
    ingredients: "Basmati Rice, Chicken, Onion, Yogurt, Saffron, Ghee, Mint, Coriander, Whole Spices, Salt",
    description: "Aromatic layered rice dish slow-cooked with marinated chicken, saffron and fragrant whole spices.",
    steps: "Wash and soak basmati rice for 30 minutes. Marinate chicken with yogurt and spices for 1 hour. Fry onions until golden brown and set aside. Cook marinated chicken until half done. Parboil rice with whole spices until 70% cooked. Layer rice over chicken in a heavy pot. Add saffron milk, fried onions, mint and ghee on top. Seal the pot and cook on low flame for 25 minutes. Mix gently and serve with raita."
  },
  {
    id: "3", name: "Masala Dosa", state: "Karnataka", category: "Breakfast",
    author: "Chef Priya", time: "30 mins", servings: 3, difficulty: "Medium", date: "Mar 7, 2024",
    rating: 4.7, reviews: 9800,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&h=400&fit=crop",
    ingredients: "Rice, Urad Dal, Potato, Onion, Mustard Seeds, Curry Leaves, Turmeric, Green Chilli, Oil, Salt",
    description: "Crispy golden crepe filled with spiced potato masala, served with coconut chutney and sambar.",
    steps: "Soak rice and urad dal separately for 6 hours. Grind together and ferment overnight. Boil and mash potatoes. Sauté onions with mustard seeds, curry leaves and green chilli. Add mashed potatoes with turmeric and salt to make filling. Heat a flat pan and pour a ladle of batter in a circular motion. Drizzle oil on edges and cook until crispy. Place potato filling in the centre and fold the dosa. Serve with coconut chutney and sambar."
  },
  {
    id: "4", name: "Paneer Tikka", state: "Delhi", category: "Appetizers",
    author: "Chef Arjun", time: "40 mins", servings: 4, difficulty: "Easy", date: "Mar 15, 2024",
    rating: 4.6, reviews: 7600,
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&h=400&fit=crop",
    ingredients: "Paneer, Yogurt, Bell Peppers, Onion, Tomato, Lemon Juice, Tandoori Masala, Cumin, Chilli Powder, Oil",
    description: "Smoky grilled cottage cheese cubes marinated in spiced yogurt with colourful peppers and onions.",
    steps: "Cut paneer and vegetables into cubes. Mix yogurt with tandoori masala, chilli powder, cumin and lemon juice. Marinate paneer and vegetables in the mixture for 1 hour. Thread onto skewers alternating paneer and vegetables. Grill or bake at 200°C for 15 minutes. Brush with oil and grill for another 5 minutes until charred. Serve hot with mint chutney and sliced onions."
  },
  {
    id: "5", name: "Chole Bhature", state: "Punjab", category: "Main Course",
    author: "Chef Gurpreet", time: "60 mins", servings: 4, difficulty: "Medium", date: "Apr 2, 2024",
    rating: 4.7, reviews: 8900,
    image: "https://images.unsplash.com/photo-1626132647523-66c3f4942c3e?w=600&h=400&fit=crop",
    ingredients: "Chickpeas, Flour, Onion, Tomato, Ginger, Garlic, Chole Masala, Yogurt, Baking Soda, Oil",
    description: "Spicy tangy chickpea curry served with fluffy deep-fried bread — a beloved Punjabi street food classic.",
    steps: "Soak chickpeas overnight and pressure cook until soft. Sauté onions until golden, add ginger garlic paste. Add tomatoes and cook until mushy. Add chole masala and cooked chickpeas with water. Simmer for 20 minutes until thick gravy forms. For bhature, mix flour with yogurt, baking soda and salt. Knead into soft dough and rest for 2 hours. Roll into oval shapes and deep fry until puffed and golden. Serve chole with hot bhature and sliced onions."
  },
  {
    id: "6", name: "Palak Paneer", state: "North India", category: "Main Course",
    author: "Chef Meena", time: "35 mins", servings: 4, difficulty: "Easy", date: "Apr 18, 2024",
    rating: 4.5, reviews: 6700,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&h=400&fit=crop",
    ingredients: "Spinach, Paneer, Onion, Tomato, Garlic, Ginger, Cream, Cumin, Garam Masala, Butter",
    description: "Velvety spinach gravy with soft paneer cubes — a nutritious and flavourful vegetarian favourite.",
    steps: "Blanch spinach in boiling water for 2 minutes then transfer to ice water. Blend spinach into a smooth puree. Fry paneer cubes until golden and set aside. Sauté onions in butter until soft. Add garlic, ginger and tomatoes and cook well. Add spinach puree and mix thoroughly. Season with cumin, garam masala and salt. Add fried paneer and simmer for 5 minutes. Finish with a swirl of cream and serve with roti."
  },
  {
    id: "7", name: "Samosa", state: "Uttar Pradesh", category: "Appetizers",
    author: "Chef Ramesh", time: "50 mins", servings: 6, difficulty: "Medium", date: "May 5, 2024",
    rating: 4.8, reviews: 15200,
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=600&h=400&fit=crop",
    ingredients: "Flour, Potato, Peas, Cumin Seeds, Coriander, Garam Masala, Green Chilli, Ginger, Oil, Salt",
    description: "Crispy golden pastry triangles stuffed with spiced potato and peas — India's most loved snack.",
    steps: "Make a stiff dough with flour, oil and water. Rest for 30 minutes. Boil and mash potatoes with peas. Sauté cumin seeds, add ginger and green chilli. Mix in mashed potatoes, peas, coriander and garam masala. Divide dough into balls and roll into ovals. Cut in half and form a cone shape. Fill with potato mixture and seal edges with water. Deep fry on medium heat until golden and crispy. Serve with mint chutney and tamarind sauce."
  },
  {
    id: "8", name: "Dal Makhani", state: "Punjab", category: "Main Course",
    author: "Chef Harpreet", time: "120 mins", servings: 5, difficulty: "Medium", date: "May 20, 2024",
    rating: 4.7, reviews: 9100,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=400&fit=crop",
    ingredients: "Black Lentils, Kidney Beans, Butter, Cream, Tomato, Onion, Garlic, Ginger, Cumin, Garam Masala",
    description: "Slow-cooked black lentils in a rich buttery tomato gravy — the crown jewel of Punjabi cuisine.",
    steps: "Soak black lentils and kidney beans overnight. Pressure cook with salt until completely soft. Sauté onions in butter until golden brown. Add garlic and ginger paste and cook for 2 minutes. Add tomatoes and cook until oil separates. Add cooked lentils and beans and mix well. Simmer on low heat for 30 minutes stirring occasionally. Add cream and garam masala and stir. Cook for another 10 minutes until thick and creamy. Serve with butter naan or steamed rice."
  },
  {
    id: "9", name: "Gulab Jamun", state: "Rajasthan", category: "Desserts",
    author: "Chef Sunita", time: "40 mins", servings: 8, difficulty: "Medium", date: "Jun 1, 2024",
    rating: 4.8, reviews: 11300,
    image: "https://images.unsplash.com/photo-1666189143370-b5e1e4f3c5e5?w=600&h=400&fit=crop",
    ingredients: "Milk Powder, Flour, Ghee, Baking Soda, Milk, Sugar, Water, Cardamom, Rose Water, Saffron",
    description: "Soft melt-in-mouth milk dumplings soaked in fragrant rose and cardamom sugar syrup.",
    steps: "Mix milk powder, flour, baking soda and ghee together. Add milk gradually to form a soft dough. Rest for 10 minutes. Make sugar syrup by boiling sugar and water with cardamom and rose water. Roll dough into smooth balls without cracks. Deep fry on low heat until dark golden brown. Immediately drop fried balls into warm sugar syrup. Soak for at least 2 hours before serving. Serve warm garnished with pistachios."
  },
  {
    id: "10", name: "Pav Bhaji", state: "Maharashtra", category: "Main Course",
    author: "Chef Suresh", time: "40 mins", servings: 4, difficulty: "Easy", date: "Jun 14, 2024",
    rating: 4.7, reviews: 10500,
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600&h=400&fit=crop",
    ingredients: "Potato, Cauliflower, Peas, Capsicum, Tomato, Onion, Butter, Pav Bhaji Masala, Lemon, Pav Bread",
    description: "Mumbai's iconic street food — a spicy mashed vegetable curry served with buttery toasted bread rolls.",
    steps: "Boil potatoes, cauliflower and peas until soft. Mash all vegetables together. Sauté onions and capsicum in butter until soft. Add tomatoes and cook until mushy. Add mashed vegetables and pav bhaji masala. Mix and mash everything together on high heat. Add water if needed and cook for 10 minutes. Finish with a generous knob of butter and lemon juice. Toast pav buns with butter on a hot griddle. Serve bhaji topped with chopped onions and lemon wedges alongside toasted pav."
  },
  {
    id: "11", name: "Aloo Paratha", state: "Punjab", category: "Breakfast",
    author: "Chef Kavita", time: "30 mins", servings: 3, difficulty: "Easy", date: "Jul 3, 2024",
    rating: 4.6, reviews: 8200,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=400&fit=crop",
    ingredients: "Wheat Flour, Potato, Onion, Green Chilli, Coriander, Cumin, Amchur, Butter, Salt, Oil",
    description: "Flaky whole wheat flatbread stuffed with spiced mashed potato — the ultimate Punjabi breakfast.",
    steps: "Knead wheat flour with water into a soft dough and rest for 20 minutes. Boil and mash potatoes. Mix mashed potatoes with chopped onion, green chilli, coriander, cumin and amchur. Divide dough into balls and flatten each. Place potato filling in centre and seal the edges. Roll gently into a flat circle. Cook on a hot tawa with butter until golden spots appear on both sides. Serve hot with yogurt, pickle and butter."
  },
  {
    id: "12", name: "Rasmalai", state: "West Bengal", category: "Desserts",
    author: "Chef Ananya", time: "60 mins", servings: 6, difficulty: "Hard", date: "Jul 22, 2024",
    rating: 4.7, reviews: 7400,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=400&fit=crop",
    ingredients: "Milk, Sugar, Cardamom, Saffron, Pistachios, Rose Water, Lemon Juice, Flour",
    description: "Delicate soft chenna discs soaked in chilled saffron-infused sweetened milk — a royal Bengali dessert.",
    steps: "Boil full fat milk and add lemon juice to curdle it. Strain through muslin cloth and wash the chenna. Knead chenna until smooth and form small flat discs. Boil sugar syrup and cook chenna discs until they double in size. Prepare rabri by reducing milk with sugar, cardamom and saffron. Remove chenna discs from syrup and soak in chilled rabri. Refrigerate for 2 hours. Serve chilled garnished with pistachios and rose petals."
  },
  {
    id: "13", name: "Mango Lassi", state: "Punjab", category: "Beverages",
    author: "Chef Deepa", time: "10 mins", servings: 2, difficulty: "Easy", date: "Aug 5, 2024",
    rating: 4.6, reviews: 5900,
    image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=600&h=400&fit=crop",
    ingredients: "Mango Pulp, Yogurt, Milk, Sugar, Cardamom, Ice, Saffron, Pistachios",
    description: "Thick creamy blended drink made with ripe mango pulp and chilled yogurt — perfect for summer.",
    steps: "Peel and chop ripe mangoes and blend into smooth pulp. Add chilled yogurt and milk to the blender. Add sugar and a pinch of cardamom. Blend everything together until smooth and frothy. Taste and adjust sweetness. Pour into tall glasses over ice. Garnish with a pinch of saffron and crushed pistachios. Serve immediately chilled."
  },
  {
    id: "14", name: "Caesar Salad", state: "International", category: "Salads",
    author: "Chef Marco", time: "15 mins", servings: 2, difficulty: "Easy", date: "Aug 19, 2024",
    rating: 4.4, reviews: 4300,
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&h=400&fit=crop",
    ingredients: "Romaine Lettuce, Parmesan, Croutons, Caesar Dressing, Lemon, Garlic, Olive Oil, Black Pepper",
    description: "Classic crisp romaine lettuce tossed in creamy Caesar dressing with crunchy croutons and parmesan.",
    steps: "Wash and dry romaine lettuce leaves thoroughly. Tear into bite-sized pieces and place in a large bowl. Make dressing by whisking garlic, lemon juice, olive oil and caesar dressing together. Toss lettuce with dressing until well coated. Add croutons and shaved parmesan cheese. Season with freshly cracked black pepper. Toss gently once more and serve immediately on chilled plates."
  },
  {
    id: "15", name: "Idli Sambar", state: "Tamil Nadu", category: "Breakfast",
    author: "Chef Lakshmi", time: "40 mins", servings: 4, difficulty: "Medium", date: "Sep 2, 2024",
    rating: 4.7, reviews: 9600,
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=600&h=400&fit=crop",
    ingredients: "Urad Dal, Rice, Toor Dal, Tamarind, Tomato, Onion, Drumstick, Mustard Seeds, Curry Leaves, Sambar Powder",
    description: "Soft steamed rice cakes served with tangy lentil vegetable stew — South India's beloved breakfast.",
    steps: "Soak urad dal and rice separately for 6 hours. Grind urad dal until fluffy and rice into coarse batter. Mix together and ferment overnight. Add salt and pour into greased idli moulds. Steam for 12 minutes until a toothpick comes out clean. For sambar, cook toor dal until soft. Sauté onions, tomatoes and drumstick. Add tamarind water, sambar powder and cooked dal. Simmer for 15 minutes. Temper with mustard seeds and curry leaves. Serve hot idlis with sambar and coconut chutney."
  },
  {
    id: "16", name: "Kheer", state: "North India", category: "Desserts",
    author: "Chef Radha", time: "45 mins", servings: 6, difficulty: "Easy", date: "Sep 20, 2024",
    rating: 4.5, reviews: 5100,
    image: "https://images.unsplash.com/photo-1571197119738-a8b3e8e0e0e0?w=600&h=400&fit=crop",
    ingredients: "Milk, Basmati Rice, Sugar, Cardamom, Saffron, Almonds, Pistachios, Rose Water, Raisins",
    description: "Creamy slow-cooked rice pudding infused with cardamom, saffron and garnished with dry fruits.",
    steps: "Wash basmati rice and soak for 20 minutes. Boil full fat milk in a heavy pan. Add soaked rice and cook on low heat stirring frequently. Cook until rice is completely soft and milk thickens. Add sugar and stir until dissolved. Add cardamom powder, saffron soaked in warm milk and rose water. Cook for another 5 minutes. Remove from heat and add chopped almonds, pistachios and raisins. Serve warm or chilled."
  }
];

export const CATEGORIES = [
  { name: "Appetizers", icon: "🥗", count: RECIPES.filter(r => r.category === "Appetizers").length },
  { name: "Main Course", icon: "🍛", count: RECIPES.filter(r => r.category === "Main Course").length },
  { name: "Desserts",    icon: "🍮", count: RECIPES.filter(r => r.category === "Desserts").length },
  { name: "Salads",      icon: "🥙", count: RECIPES.filter(r => r.category === "Salads").length },
  { name: "Beverages",   icon: "🥤", count: RECIPES.filter(r => r.category === "Beverages").length },
  { name: "Breakfast",   icon: "🍳", count: RECIPES.filter(r => r.category === "Breakfast").length },
];
