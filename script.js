// Live array holding items data architecture
var globalAuctionItems = [
    { id: 101, title: "iPhone 15 Pro Max", category: "Electronics & Gadgets", currentBid: 78500, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=80", type: "system", desc: "Original Indian unit with bill box. Battery health 100%. No scratches or physical defects." },
    { id: 102, title: "Premium Teakwood Sofa", category: "Home Furniture", currentBid: 34200, img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&auto=format&fit=crop&q=80", type: "system", desc: "Handcrafted pure teakwood 5-seater sofa set with premium cushioning upholstery." },
    { id: 103, title: "Royal Enfield Bullet Classic", category: "Luxury Wheels", currentBid: 145000, img: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=400&auto=format&fit=crop&q=80", type: "system", desc: "2022 model, single-owner driven, custom chrome finish accessories installed with valid insurance." }
];

var currentlySelectedProductId = null;

// --- DARK MODE FUNCTIONALITY ---
function toggleDarkLightMode() {
    var bodyElement = document.body;
    if (bodyElement.classList.contains('dark-theme')) {
        bodyElement.classList.remove('dark-theme');
    } else {
        bodyElement.classList.add('dark-theme');
    }
}

// --- CLIENT ROUTER SYSTEM ---
function navigateTo(targetViewId) {
    var sections = document.querySelectorAll('.view-section');
    for (var i = 0; i < sections.length; i++) {
        sections[i].classList.remove('active-view');
    }
    document.getElementById(targetViewId).classList.add('active-view');
    window.scrollTo(0, 0);
}

// --- RENDER CARD ELEMENTS ---
function renderHomeScreenCards() {
    var container = document.getElementById('products-container');
    if(!container) return;
    container.innerHTML = ""; 

    for (var i = 0; i < globalAuctionItems.length; i++) {
        var item = globalAuctionItems[i];
        var designCard = `
            <div class="item-card">
                <img src="${item.img}" alt="Listing asset">
                <div class="item-details">
                    <span class="badge">${item.category}</span>
                    <h4>${item.title}</h4>
                    <p class="item-price">Current Bid: <span>₹${item.currentBid.toLocaleString('en-IN')}</span></p>
                    <button class="action-btn" onclick="openProductBiddingPage(${item.id})">View Details / Bid</button>
                </div>
            </div>
        `;
        container.innerHTML += designCard;
    }
}

// --- OPEN DEDICATED ROOM ---
function openProductBiddingPage(productId) {
    currentlySelectedProductId = productId;
    var item = null;
    for(var i=0; i<globalAuctionItems.length; i++) {
        if(globalAuctionItems[i].id === productId) {
            item = globalAuctionItems[i];
            break;
        }
    }

    if(item) {
        var biddingPanel = document.getElementById('active-bidding-block');
        biddingPanel.innerHTML = `
            <div class="bidding-media">
                <img src="${item.img}" alt="Target preview asset">
            </div>
            <div class="bidding-info">
                <span class="info-badge">${item.category}</span>
                <h2>${item.title}</h2>
                <p style="color:var(--text-muted); margin-bottom: 20px; font-size:15px; line-height:1.5;">${item.desc || 'No verified marketplace description text attached.'}</p>
                <div class="price-box">
                    <p>Highest Active Bid Value</p>
                    <h3 id="live-page-price">₹${item.currentBid.toLocaleString('en-IN')}</h3>
                </div>
                <div style="margin-bottom:15px; font-size:13px; color:#ef4444; font-weight:600;">⚠️ Notice: Entering lower values will block operations.</div>
                <div class="bid-form">
                    <input type="number" id="new-bid-input-value" placeholder="Enter amount higher than ₹${item.currentBid}">
                    <button onclick="submitLivePageBid()">Submit My Bid</button>
                </div>
                <p style="font-size:13px; color:var(--text-muted);">Auction ending timeline: <strong>Live Stream Active</strong></p>
            </div>
        `;
        navigateTo('bidding-view');
    }
}

// --- BID INCREMENT CALCULATOR ---
function submitLivePageBid() {
    var inputElement = document.getElementById('new-bid-input-value');
    var proposedValue = parseInt(inputElement.value);

    var item = null;
    for(var i=0; i<globalAuctionItems.length; i++) {
        if(globalAuctionItems[i].id === currentlySelectedProductId) {
            item = globalAuctionItems[i];
            break;
        }
    }

    if(item && !isNaN(proposedValue)) {
        if(proposedValue > item.currentBid) {
            item.currentBid = proposedValue;
            alert("Success! Your bid of ₹" + proposedValue.toLocaleString('en-IN') + " has been locked.");
            document.getElementById('live-page-price').innerText = "₹" + proposedValue.toLocaleString('en-IN');
            inputElement.value = "";
            inputElement.placeholder = "Enter amount higher than ₹" + proposedValue;
            renderHomeScreenCards();
            syncDashboardTableRows();
        } else {
            alert("Error: Proposed entry must exceed current active target price!");
        }
    } else {
        alert("Please enter a valid numeric value.");
    }
}

// --- CREATE LISTING FORM HANDLER ---
function handleCreateListing(event) {
    event.preventDefault();
    var nameInput = document.getElementById('prod-title').value;
    var catInput = document.getElementById('prod-category').value;
    var initialPrice = parseInt(document.getElementById('prod-price').value);
    var imageURL = document.getElementById('prod-img').value;

    var customNewListing = {
        id: Date.now(), 
        title: nameInput,
        category: catInput,
        currentBid: initialPrice,
        img: imageURL,
        type: "user",
        desc: "User listed market item open for standard trading blocks."
    };

    globalAuctionItems.push(customNewListing);
    alert("Success! Product launched into live listings.");
    document.getElementById('prod-title').value = "";
    document.getElementById('prod-price').value = "";

    renderHomeScreenCards();
    syncDashboardTableRows();
    navigateTo('home-view');
}

// --- DASHBOARD DATA SYNC ---
function syncDashboardTableRows() {
    var tableBody = document.getElementById('dashboard-rows');
    if(!tableBody) return;
    tableBody.innerHTML = ""; 
    var userItemCounter = 0;

    for(var i=0; i < globalAuctionItems.length; i++) {
        var rowData = globalAuctionItems[i];
        if(rowData.type === "user") {
            userItemCounter++;
            var htmlTableRow = `
                <tr>
                    <td style="font-weight:600;">${rowData.title}</td>
                    <td>${rowData.category}</td>
                    <td style="color:#4f46e5; font-weight:700;">₹${rowData.currentBid.toLocaleString('en-IN')}</td>
                    <td><span style="color:#10b981; font-weight:600; background:rgba(16,185,129,0.1); padding:4px 10px; border-radius:6px; font-size:13px;">Live</span></td>
                </tr>
            `;
            tableBody.innerHTML += htmlTableRow;
        }
    }

    if(userItemCounter === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center; color:var(--text-muted); padding: 30px;">
                    No items listed by you yet. Click on 'Sell Item' tab to create records!
                </td>
            </tr>
        `;
    }
}

// --- INITIAL ENGINE TRIGGER ---
renderHomeScreenCards();
syncDashboardTableRows();