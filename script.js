const products = [
  {id:1,name:"Laptop",price:50000,img:"https://picsum.photos/200?1"},
  {id:2,name:"Smartphone",price:20000,img:"https://picsum.photos/200?2"},
  {id:3,name:"Headphones",price:2000,img:"https://picsum.photos/200?3"},
  {id:4,name:"Keyboard",price:1500,img:"https://picsum.photos/200?4"},
  {id:5,name:"Mouse",price:800,img:"https://picsum.photos/200?5"},
  {id:6,name:"Tablet",price:18000,img:"https://picsum.photos/200?6"},
  {id:7,name:"Smartwatch",price:7000,img:"https://picsum.photos/200?7"},
  {id:8,name:"Speaker",price:2500,img:"https://picsum.photos/200?8"}
];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let user = JSON.parse(localStorage.getItem("user")) || null;
const authBox = document.getElementById("authBox");
const appBox = document.getElementById("appBox");
const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cart");
const message = document.getElementById("message");
if(user){
  showApp();
}
function registerUser(){
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  if(!email || !password){
    message.innerText = "All fields required";
    return;
  }
  localStorage.setItem("user", JSON.stringify({email,password}));
  message.innerText = "Registered Successfully!";
}
function loginUser(){
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const saved = JSON.parse(localStorage.getItem("user"));
  if(saved && saved.email === email && saved.password === password){
    localStorage.setItem("user", JSON.stringify(saved));
    showApp();
  } else {
    message.innerText = "Invalid Credentials";
  }
}
function logoutUser(){
  localStorage.removeItem("user");
  location.reload();
}
function showApp(){
  authBox.style.display = "none";
  appBox.style.display = "block";
  renderProducts(products);
  renderCart();
}
function renderProducts(list){
  productsDiv.innerHTML = list.map(p => `
    <div class="product">
      <img src="${p.img}">
      <h4>${p.name}</h4>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join("");
}
function addToCart(id){
  const item = products.find(p => p.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}
function renderCart(){
  cartDiv.innerHTML = cart.map((c,index) => `
    <p>${c.name} - ₹${c.price}
    <button onclick="removeItem(${index})">X</button></p>
  `).join("");
}
function removeItem(index){
  cart.splice(index,1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}
function filterProducts(){
  const value = document.getElementById("search").value.toLowerCase();
  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(value)
  );
  renderProducts(filtered);
}