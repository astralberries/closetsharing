// Add a new item
function addItem(name, owner, category, imageUrl, tags){
  if(!name||!owner) return alert("Enter name and owner!");
  db.collection("items").add({
    name,
    owner,
    category,
    imageUrl,
    tags: tags.split(",").map(t=>t.trim()),
    borrowedBy:"",
    favorited:false,
    userId:auth.currentUser.uid
  });
}

// Delete item
function deleteItem(id){ db.collection("items").doc(id).delete(); }

// Borrow item
function borrowItem(id){
  const borrower = prompt("Enter your name to borrow this item:");
  if(!borrower) return;
  db.collection("items").doc(id).update({borrowedBy:borrower});
}

// Return item
function returnItem(id){ db.collection("items").doc(id).update({borrowedBy:""}); }

// Favorite
function toggleFavorite(id){
  const docRef = db.collection("items").doc(id);
  docRef.get().then(doc=>{
    const fav = doc.data().favorited;
    docRef.update({favorited:!fav});
  });
}

// Load items for a category
function loadCategory(category, filter=""){
  const container = document.getElementById("items");
  container.innerHTML='<div class="cards-container"></div>';
  const cards = container.querySelector('.cards-container');

  db.collection("items")
    .where("category","==",category)
    .onSnapshot(snapshot=>{
      cards.innerHTML=""; // clear
      snapshot.forEach(doc=>{
        const item=doc.data();
        if(!item.name.toLowerCase().includes(filter.toLowerCase()) &&
           !item.owner.toLowerCase().includes(filter.toLowerCase()) &&
           !item.tags.some(tag=>tag.toLowerCase().includes(filter.toLowerCase()))) return;
        const card=document.createElement("div");
        card.className="card";
        card.innerHTML=`
          <img src="${item.imageUrl}" alt="${item.name}">
          <div class="info">
            <div><b>${item.name}</b></div>
            <div>Owner: ${item.owner}</div>
            <div>${item.borrowedBy? "Borrowed by: "+item.borrowedBy:"Available"}</div>
            <div class="tags">${item.tags.map(tag=>`<span class="tag">${tag}</span>`).join('')}</div>
          </div>
          <div>
            ${item.borrowedBy?`<button onclick="returnItem('${doc.id}')">Return</button>`:
            `<button onclick="borrowItem('${doc.id}')">Borrow</button>`}
            <button onclick="toggleFavorite('${doc.id}')">★</button>
            <button onclick="deleteItem('${doc.id}')">Delete</button>
            <button onclick="alert('${item.borrowedBy||'Not borrowed yet'}')">Who borrowed it?</button>
          </div>
        `;
        cards.appendChild(card);
      });
    });
}

// Search handler
function searchCategory(category){
  const filter=document.getElementById("searchInput").value;
  loadCategory(category,filter);
}
