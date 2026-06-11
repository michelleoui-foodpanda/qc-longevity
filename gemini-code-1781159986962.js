// This dynamically reads your categories array and structures titles with live metadata counts
keys.forEach((key, index) => {
    const totalItems = storeData[key].products.length;
    const btn = document.createElement('button');
    btn.className = `tab-btn ${index === 0 ? 'active' : ''}`;
    
    // Injects the computed string to automatically append current item counts
    btn.textContent = `${storeData[key].title} (${totalItems} Items)`;
    btn.setAttribute('data-target', key);
    // ... rest of implementation logic
});