let arr=[];
total=0;
// all id 
const categorieContainer = document.getElementById('categorie-container')
const plantsContainer = document.getElementById('plants-container')
const treesContainer = document.getElementById('trees-container')
const modalContainer = document.getElementById('modal-container');
const cartParent = document.getElementById('cart-parent')




// categorie display
const loadCategorie = ()=>{
    fetch('https://openapi.programming-hero.com/api/categories')
    .then(res=>res.json())
    .then(data=>displayCategorie(data.categories))
}

const displayCategorie = (names)=>{
    // console.log(names)
    names.forEach(name=>{
        // console.log(name)
        categorieContainer.innerHTML +=`
          <h1 id="clickbtn-${name.id}" onclick="loadplants(${name.id})" class="hover:bg-[#15803D] hover:text-white hover:rounded-lg hover:p-1 click-btn">${name.category_name}</h1>
        `
    })
}

// plants tree
const loadplants = (id)=>{
    // console.log(id)
    const url =`https://openapi.programming-hero.com/api/category/${id}`
    // console.log(url)
    fetch(url)
    .then(res=>res.json())
    .then(data=>{
        removeactive()
        const click = document.getElementById(`clickbtn-${id}`)
        console.log(click)
        click.classList.add('active')
        displayplants(data.plants)
    })

}
const displayplants =(plants)=>{
    plantsContainer.innerHTML=''
     treesContainer.innerHTML=''
    console.log()
    console.log(plants)
    plants.forEach(plant=>{
        // console.log(plant)
 /**
* tegory: "Flowering Tree"
description: "A striking ornamental tree famous for its brilliant orange-red blossoms. Its wide canopy adds a festive charm to parks and roadsides."
id: 6
image: "https://i.ibb.co.com/MxPrt83c/Krishnachura-min.jpg"
name: "Krishnachura"
price: 450
* 
 */
        plantsContainer.innerHTML+=`
          <div class="bg-white p-2 m-5 rounded-lg">
                    <div class="space-y-2 p-2">
                        <div>
                            <img src="${plant.image}" class="w-full h-[200px] rounded-lg" alt="">
                        </div>
                        <div>
                            <h1 onclick="modalclick(${plant.id})" class="text-xl font-semibold">${plant.name}</h1>
                        </div>
                        <div>
                            <p>${plant.description}</p>
                        </div>
                        <div class=" flex justify-between">
                            <p class="btn rounded-4xl bg-[#DCFCE7]">Fruit Tree</p>
                            <p>৳<span>${plant.price}</span></p>
                        </div>
                        <div>
                            <button id="${plant.id}" class="btn w-full rounded-2xl bg-[#15803D] text-white text-center">Add to Cart</button>
                        </div>

                    </div>
                </div>
        `
    })
}

const loadtrees = ()=>{
    fetch('https://openapi.programming-hero.com/api/plants')
    .then(res=>res.json())
    .then(data=>displayplants(data.plants))
}
// const displaytrees = (trees)=>{
//     treesContainer.innerHTML=''
//     console.log(trees)
//     trees.forEach(tree=>{
//         console.log(tree)
//         treesContainer.innerHTML+=`
//         <div class="bg-white p-2 m-5 rounded-lg">
//                     <div class="space-y-2 p-2">
//                         <div>
//                             <img src="${tree.image}" class="w-full h-[200px] rounded-lg" alt="">
//                         </div>
//                         <div>
//                             <h1 class="text-xl font-semibold">${tree.name}</h1>
//                         </div>
//                         <div>
//                             <p>${tree.description}</p>
//                         </div>
//                         <div class=" flex justify-between">
//                             <p class="btn rounded-4xl bg-[#DCFCE7]">Fruit Tree</p>
//                             <p>৳<span>${tree.price}</span></p>
//                         </div>
//                         <div>
//                             <button class="btn w-full rounded-2xl bg-[#15803D] text-white text-center">Add to Cart</button>
//                         </div>

//                     </div>
//                 </div>

        
//         `
//     })
// }



const modalclick = (id)=>{
    // console.log(id)
    const url=`https://openapi.programming-hero.com/api/plant/${id}`
    fetch(url)
    .then(res=>res.json())
    .then(data=>displaymodal(data.plants))
}
const displaymodal=(modal)=>{
    modalContainer.innerHTML =''
    // console.log(modals)
    modalContainer.innerHTML+=`
      <div>
        <div class="space-y-4">
            <img src="${modal.image}" class="w-full h-[200px] rounded-lg" alt="">
            <h1>${modal.name}</h1>
            <p>${modal.description}</p>
            <p>${modal.price}</p>
        </div>
    </div>
    `

document.getElementById('my_modal_5').showModal()

}


// remove active

const removeactive =()=>{
const btns = document.querySelectorAll('.click-btn')
console.log(btns)
btns.forEach(btn => btn.classList.remove('active'))

}

// your cart display



plantsContainer.addEventListener('click',(e)=>{
    // console.log(e.target.innerText)
    if(e.target.innerText === 'Add to Cart'){
        //  console.log('click')
        loadcart(e)
      
    }
      
       
})
const loadcart = (e)=>{
       const name = e.target.parentNode.parentNode.children[1].innerText
        //  console.log(name)
         const price = e.target.parentNode.parentNode.children[3].children[1].children[0].innerText
          console.log(price)
          const id = e.target.id
          console.log(id)
        arr.push({
            name:name,
            price:parseInt(price),
            id:id
        })
        displaycart(arr)

        let totalPrice = 0;
        arr.forEach(c=>{
        totalPrice=Number(totalPrice)+Number(c.price)
        })
        total = totalPrice;
        document.getElementById('totalCount').innerText=total
        console.log(total)


}

const displaycart = (arr)=>{
    
    cartParent.innerHTML=''
    console.log(arr)
    arr.forEach(cart=>{
        cartParent.innerHTML+=`
         <div class="bg-[#F0FDF4] rounded-lg p-5 m-5 flex justify-between text-xl">
            <div class="space-y-3">
                <h1 class="font-bold">${cart.name}</h1>
                 <p>৳ <span>${cart.price}</span> x 1</p>

             </div>
             <div class="font-bold">
              <button onclick="loadcroos('${cart.id}')" class="text-red-300 mt-5 hover:text-red-500"> x </button>
             </div>
            </div>
        `
    })
    
}

const loadcroos =(cartid)=>{
    console.log(cartid)
    const filtercross = arr.filter(cart=>cart.id!=cartid);
    console.log(filtercross)
    arr=filtercross
 
    displaycart(filtercross)

    //total value -
       let totalPrice = 0;
        arr.forEach(c=>{
        totalPrice=Number(totalPrice)+Number(c.price)
        })
        total = totalPrice;
        document.getElementById('totalCount').innerText=total
        console.log(total)


}



loadtrees()

loadCategorie()