let foodData = [
   // 🍕 Pizza
  {id:1, name:"Margherita Pizza", price:199, category:"pizza", img:"https://cookingitalians.com/wp-content/uploads/2024/11/Margherita-Pizza.jpg"},
  {id:2, name:"Cheese Burst Pizza", price:299, category:"pizza", img:"https://i.pinimg.com/736x/eb/ee/e8/ebeee82a42e0428d299f86ab74faf77a--dominos-pizza-paneer-cheese.jpg"},
  {id:3, name:"Farmhouse Pizza", price:349, category:"pizza", img:"https://images.unsplash.com/photo-1594007654729-407eedc4be65"},
  {id:4, name:"Pepperoni Pizza", price:399, category:"pizza", img:"https://recipes.net/wp-content/uploads/2023/05/papa-johns-pepperoni-pizza-recipe_73a08afc185dba371d10414961f2cb0c.jpeg"},
  {id:5, name:"Paneer Tikka Pizza", price:329, category:"pizza", img:"https://images.unsplash.com/photo-1593560708920-61dd98c46a4e"},

  // 🍔 Burger
  {id:6, name:"Veg Burger", price:120, category:"burger", img:"https://images.unsplash.com/photo-1550547660-d9450f859349"},
  {id:7, name:"Cheese Burger", price:150, category:"burger", img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd"},
  {id:8, name:"Chicken Burger", price:180, category:"burger", img:"https://www.kitchensanctuary.com/wp-content/uploads/2019/08/Crispy-Chicken-Burger-square-FS-4518.jpg"},
  {id:9, name:"Double Patty Burger", price:220, category:"burger", img:"https://img.freepik.com/premium-photo/double-patty-burger-white-background_667546-404.jpg?w=2000"},
  {id:10, name:"Paneer Burger", price:160, category:"burger", img:"https://images.unsplash.com/photo-1600891964599-f61ba0e24092"},

  // 🥤 Drinks
  {id:11, name:"Coca Cola", price:50, category:"drinks", img:"https://images.unsplash.com/photo-1581636625402-29b2a704ef13"},
  {id:12, name:"Pepsi", price:50, category:"drinks", img:"https://carrefourbrfood.vtexassets.com/arquivos/ids/171081867/667476af3148090012d28b99_1.jpg?v=638606498399730000"},
  {id:13, name:"Cold Coffee", price:120, category:"drinks", img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93"},
  {id:14, name:"Mango Shake", price:140, category:"drinks", img:"https://images.unsplash.com/photo-1625943553852-781c6dd46faa"},
  {id:15, name:"Orange Juice", price:90, category:"drinks", img:"https://images.unsplash.com/photo-1600271886742-f049cd451bba"},

  // 🍟 Snacks
  {id:16, name:"French Fries", price:100, category:"snacks", img:"https://images.unsplash.com/photo-1541592106381-b31e9677c0e5"},
  {id:17, name:"Peri Peri Fries", price:130, category:"snacks", img:"https://images.unsplash.com/photo-1576107232684-1279f390859f"},
  {id:18, name:"Garlic Bread", price:150, category:"snacks", img:"https://images.unsplash.com/photo-1608198093002-ad4e005484ec"},
  {id:19, name:"Cheese Garlic Bread", price:180, category:"snacks", img:"https://therecipecritic.com/wp-content/uploads/2020/02/cheesy_garlic_bread.jpg"},
  {id:20, name:"Nachos", price:170, category:"snacks", img:"https://images.unsplash.com/photo-1513456852971-30c0b8199d4d"},

  // 🍰 Desserts
  {id:21, name:"Chocolate Cake", price:200, category:"dessert", img:"https://images.unsplash.com/photo-1605478371310-a9f1e96b4ff4"},
  {id:22, name:"Ice Cream", price:100, category:"dessert", img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb"},
  {id:23, name:"Brownie", price:150, category:"dessert", img:"https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b"},
  {id:24, name:"Donut", price:80, category:"dessert", img:"https://images.unsplash.com/photo-1551024601-bec78aea704b"},
  {id:25, name:"Cupcake", price:90, category:"dessert", img:"https://images.unsplash.com/photo-1587668178277-295251f900ce"}
];

let cart = [];
let filteredData = foodData;

// Display Menu
function displayMenu(data) {
  const menu = document.getElementById("menu");
  menu.innerHTML = "";

  data.forEach(item => {
    menu.innerHTML += `
      <div class="card">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart(${item.id})">Add to Cart</button>
      </div>
    `;
  });
}

// Search
function searchFood() {
  let value = document.getElementById("search").value.toLowerCase();
  let filtered = filteredData.filter(item => item.name.toLowerCase().includes(value));
  displayMenu(filtered);
}

// Filter
function filterCategory(cat) {
  if (cat === "all") filteredData = foodData;
  else filteredData = foodData.filter(item => item.category === cat);

  displayMenu(filteredData);
}

// Add to Cart
function addToCart(id) {
  let item = cart.find(i => i.id === id);

  if (item) item.qty++;
  else {
    let food = foodData.find(f => f.id === id);
    cart.push({...food, qty:1});
  }

  updateCart();
}

// Update Cart
function updateCart() {
  let cartDiv = document.getElementById("cartItems");
  let totalDiv = document.getElementById("total");

  cartDiv.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Cart is empty</p>";
    totalDiv.innerText = "Total: ₹0";
    return;
  }

  cart.forEach(item => {
    let itemTotal = item.price * item.qty;
    total += itemTotal;

    cartDiv.innerHTML += `
      <div class="cart-item">
        <p>${item.name}</p>
        <p>₹${item.price} × ${item.qty} = ₹${itemTotal}</p>
        <button onclick="changeQty(${item.id}, -1)">-</button>
        <button onclick="changeQty(${item.id}, 1)">+</button>
        <button onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;
  });

  totalDiv.innerText = "Total: ₹" + total;
}

// Change Qty
function changeQty(id, val) {
  let item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += val;

  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  updateCart();
}

// Remove Item
function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Toggle Cart
function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("active");
}

// Place Order
function placeOrder() {
  if (cart.length === 0) return alert("Cart Empty!");

  alert("Order Placed Successfully 🎉");
  cart = [];
  updateCart();
}

// Init
displayMenu(foodData);

// Cart
function addToCart(id) {
  let item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else {
    let food = foodData.find(f => f.id === id);
    cart.push({...food, qty:1});
  }
  updateCart();
}

// Update Cart UI
function updateCart() {
  let cartDiv = document.getElementById("cartItems");
  let totalDiv = document.getElementById("total");

  cartDiv.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;

    cartDiv.innerHTML += `
      <div class="cart-item">
        <p>${item.name} x ${item.qty}</p>
        <button onclick="changeQty(${item.id}, -1)">-</button>
        <button onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    `;
  });

  totalDiv.innerText = "Total: ₹" + total;
}

// Change Qty
function changeQty(id, val) {
  let item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += val;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);

  updateCart();
}

// Toggle Cart
function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("active");
}

// Place Order
function placeOrder() {
  if (cart.length === 0) return alert("Cart Empty!");
  alert("Order Placed Successfully 🎉");
  cart = [];
  updateCart();
}

// Init
displayMenu(foodData);