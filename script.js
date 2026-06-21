document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const order = {
    name: document.getElementById("name").value,
    school: document.getElementById("school").value,
    event: document.getElementById("event").value,
    package: document.getElementById("budget").value,
    notes: document.getElementById("notes").value
  };

  fetch("https://script.google.com/macros/s/AKfycbxKm7WpTWwpf3Xr8M7mwXvjAPVBYxnJH6Uds_KOW68hqPBekkIcCA_vAqiHHfhOrBaX/exec", {
    method: "POST",
    body: JSON.stringify(order)
  })
  .then(res => res.text())
  .then(data => {
    document.getElementById("msg").innerText = "Order sent successfully! 💐";
    document.getElementById("orderForm").reset();
    document.getElementById("priceDisplay").innerText = "";
  })
  .catch(err => {
    document.getElementById("msg").innerText = "Error sending order.";
  });
});