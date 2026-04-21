let inventory = [];

function addItem() {
    const nameInput = document.getElementById('itemName');
    const qtyInput = document.getElementById('itemQty');

    const name = nameInput.value.trim();
    const qty = parseInt(qtyInput.value);

    if (name && !isNaN(qty)) {
        inventory.push({ name: name, qty: qty });

        nameInput.value = '';
        qtyInput.value = '';

        renderInventory();
    } else {
        alert("Please enter a valid name and quantity.");
    }
}

function deleteItem(index) {
    inventory.splice(index, 1);
    renderInventory();
}

function renderInventory() {
    const list = document.getElementById('inventoryList');
    list.innerHTML = '';

    inventory.forEach((item, index) => {
        const row = `
            <tr>
                <td>${item.name}</td>
                <td>${item.qty}</td>
                <td><button onclick="deleteItem(${index})">Remove</button></td>
            </tr>
        `;
        list.innerHTML += row;
    });
}