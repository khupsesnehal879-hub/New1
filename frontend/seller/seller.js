const seller_id = 1;

// LOAD DASHBOARD
async function loadDashboard() {
    const res = await fetch(`http://localhost:5000/api/seller/dashboard/${seller_id}`);
    const data = await res.json();

    document.getElementById("members").innerText = data.total_members;
    document.getElementById("products").innerText = data.total_products;
    document.getElementById("profit").innerText = "₹" + (data.total_profit || 0);
}

// LOAD MEMBERS
async function loadMembers() {
    const res = await fetch(`http://localhost:5000/api/seller/member-report/${seller_id}`);
    const data = await res.json();

    let html = "";

    data.forEach(member => {
        html += `
            <tr>
                <td>${member.name}</td>
                <td>${member.total_products || 0}</td>
                <td>₹${member.total_profit || 0}</td>
            </tr>
        `;
    });

    document.getElementById("reportTable").innerHTML = html;
}

// ADD MEMBER
document.getElementById("memberForm").onsubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/seller/add-member", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            seller_id: seller_id,
            name: document.getElementById("mname").value,
            phone: document.getElementById("mphone").value
        })
    });

    const data = await res.text();
    alert(data);

    loadDashboard();
    loadMembers();
};

// ADD PRODUCT
document.getElementById("productForm").onsubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/seller/add-product", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            seller_id: seller_id,
            name: document.getElementById("name").value,
            description: document.getElementById("description").value,
            price: document.getElementById("price").value,
            cost_price: document.getElementById("cost_price").value,
            stock: document.getElementById("stock").value,
            member_id: document.getElementById("member_id").value
        })
    });

    const data = await res.text();
    alert(data);

    loadDashboard();
    loadMembers();
};

// PAGE LOAD
loadDashboard();
loadMembers();