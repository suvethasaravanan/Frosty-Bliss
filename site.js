(() => {
  const CART_KEY = "frostyBlissCart";
  const readCart = () => {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); }
    catch { return []; }
  };
  const saveCart = (cart) => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
  };
  const updateCartCount = () => {
    const count = readCart().reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
  };
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      navToggle.textContent = open ? "×" : "☰";
    });
  }

  document.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => {
      const cart = readCart();
      const name = button.dataset.add;
      const price = Number(button.dataset.price);
      const existing = cart.find(item => item.name === name);
      if (existing) existing.qty += 1;
      else cart.push({ name, price, qty: 1 });
      saveCart(cart);
      const old = button.innerHTML;
      button.innerHTML = "Added to bag ✓";
      window.setTimeout(() => button.innerHTML = old, 1000);
    });
  });

  const cartContainer = document.querySelector("#cart-items");
  if (cartContainer) {
    const renderCart = () => {
      const cart = readCart();
      if (!cart.length) {
        cartContainer.innerHTML = '<div class="empty-cart">Your bag is waiting for a little bliss. <br><br><a class="text-link" href="menu.html">Explore the menu ↗</a></div>';
      } else {
        cartContainer.innerHTML = cart.map((item, index) =>
          `<article class="cart-row"><div><h2>${escapeHTML(item.name)}</h2><p>₹${item.price} × ${item.qty}</p></div><div><strong>₹${item.price * item.qty}</strong><br><button class="remove-item" data-remove="${index}">Remove</button></div></article>`
        ).join("");
      }
      const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      document.querySelector("#cart-subtotal").textContent = `₹${total}`;
      updateCartCount();
      cartContainer.querySelectorAll("[data-remove]").forEach(button => {
        button.addEventListener("click", () => {
          const next = readCart();
          next.splice(Number(button.dataset.remove), 1);
          saveCart(next);
          renderCart();
        });
      });
    };
    renderCart();
  }

  const form = document.querySelector("#contact-form");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent("Frosty Bliss website enquiry");
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
    const status = document.querySelector("#form-status");
    status.textContent = "Opening your email app. Connect a form backend for direct website submissions.";
    window.location.href = `mailto:hello@frostybliss.example?subject=${subject}&body=${body}`;
  });

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[char]);
  }
  updateCartCount();
})();