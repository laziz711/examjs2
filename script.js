// let kinoContainer = document.getElementById("kino-list");

// kinomedia.forEach(kino => {
//     let card = document.createElement("div");
//     card.className = "w-60 bg-white rounded-lg   p-3";

//     card.innerHTML = `
//         <img src="${kino.img}" alt="${kino.name}" 
//              class="w-full h-36 object-cover rounded-md">
        
//         <div class="mt-2">
//             <h2 class="text-md font-bold">${kino.name}</h2>
//             <p class="text-sm"><strong> Ball:</strong> ${kino.ball}</p>
//             <p class="text-sm"><strong> Yili:</strong> ${kino.year}</p>
//             <p class="text-sm"><strong> Davomiyligi:</strong> ${kino.davomiyligi}</p>
//             <p class="text-sm"><strong> Tur:</strong> ${kino.variant}</p>
            
//             <button class="mt-3 w-full bg-green-500 hover:bg-green-600 text-white py-1 px-3 rounded-md">
//            more info
//             </button>
//         </div>
//     `;

//     kinoContainer.append(card);
// });



let moviecontainer = document.getElemen tById("kino-list");

movies.forEach(kino => {
    let card = document.createElement("div");
    card.className = "w-60 bg-white rounded-lg   p-3";

    card.innerHTML = `
        <img src="${kino.img}" alt="${kino.name}" 
             class="w-full h-36 object-cover rounded-md">
        
        <div class="mt-2">
            <h2 class="text-md font-bold">${kino.name}</h2>
            <p class="text-sm"><strong> Ball:</strong> ${kino.ball}</p>
            <p class="text-sm"><strong> Yili:</strong> ${kino.year}</p>
            <p class="text-sm"><strong> Davomiyligi:</strong> ${kino.davomiyligi}</p>
            <p class="text-sm"><strong> Tur:</strong> ${kino.variant}</p>
            
            <button class="mt-3 w-full bg-green-500 hover:bg-green-600 text-white py-1 px-3 rounded-md">
           more info
            </button>
        </div>
    `;

    movieContainer.append(card);
});