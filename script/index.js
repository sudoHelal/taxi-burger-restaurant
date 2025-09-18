const loadCategory = () =>{
    fetch(' https://taxi-kitchen-api.vercel.app/api/v1/categories')
    .then(res=>res.json())
    .then(data => displayCategory(data.categories));
}
const loadFood = (id) =>{
    fetch(`https://taxi-kitchen-api.vercel.app/api/v1/categories/${id}`)
    .then(res => res.json())
    .then(data => displayFood(data.foods));
}
const loadFoodRandom = () =>{
    fetch(' https://taxi-kitchen-api.vercel.app/api/v1/foods/random')
    .then(res => res.json())
    .then(data => displayFood(data.foods));
}
const laodFoodDetails= (id) =>{
    fetch(` https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`)
    .then(res => res.json())
    .then(data => displayFoodDetails(data.details))
    
}
const displayFoodDetails = (food) =>{
    console.log(food);
    document.getElementById('my_modal_1').showModal();
    const detailsContainer = document.getElementById('details-container');
    detailsContainer.innerHTML = `
    <div>
    <h2 class="font-bold">${food.title}</h2>
    </div>
    <div>
    <img src="${food.foodImg}" />
    </div>
    <div class="badge badge-primary">
    ${food.area}
    </div>
    <a href="${food.video}" target="_blank" class="btn btn-warning">Watch video</a>
    
    `
}
const displayFood = (foods) =>{
    
    const foodContainer = document.getElementById('food-container');
    foodContainer.innerHTML = '';
    foods.forEach(food =>{
        
        const div = document.createElement('div');
        div.innerHTML = `
        <div onclick="laodFoodDetails(${food.id})" class="p-5  bg-white flex gap-3 shadow rounded-xl">
            <div class="img flex-1">
              <img
                src="${food.foodImg}"
                alt=""
                class="w-[160px] rounded-xl h-[160px] object-cover"
              />
            </div>
            <div class="flex-2">
              <h1 class="text-xl font-bold">
                ${food.title}
              </h1>

              <div class="badge badge-warning">${food.category}</div>

              <div class="divider divider-end">
                <h2 class="text-yellow-600 font-semibold">
                  $ <span class="price">${food.price}</span> BDT
                </h2>
              </div>

              <button class="btn btn-warning">
                <i class="fa-solid fa-square-plus"></i>
                Add This Item
              </button>
            </div>
          </div>
        
        `,
        foodContainer.appendChild(div);
    })
}
const displayCategory = (categories) =>{
   
    const categoryContainer = document.getElementById('category-container');
    categoryContainer.innerHTML = '';
    categories.forEach(category => {
        const div = document.createElement('div');
        div.innerHTML = `
        <button onclick="loadFood(${category.id})" class="btn btn-block shadow btn-category">
            <img
              src="${category.categoryImg}"
              alt=""
              class="w-10"
            />${category.categoryName}
          </button>
        
        `;
        categoryContainer.appendChild(div);
        
    });
}

loadCategory();
loadFoodRandom();