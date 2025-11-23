const productmain=document.getElementById("product-main")
const name=document.getElementById("name")
const url=document.getElementById("url")
const price=document.getElementById("price")
const addbtn=document.getElementById("addbtn")
let array=JSON.parse(localStorage.getItem("product")) || []
if(addbtn){


    addbtn.onclick=function(){
        const P_Data={
            name:name.value,
            url:url.value,
            price:price.value,
        }
        array.unshift(P_Data)
    
        let save= localStorage.setItem("product",JSON.stringify(array))
        name.value=""
        url.value=""
        price.value=""
    }
}

const p_card=document.getElementById("card")
window.onload=function(){
    let productData=JSON.parse(localStorage.getItem("product"))
    if(productData){

        productData.forEach(element => {
            let div=document.createElement("div")
            let p_img=document.createElement("img")
            let p_br=document.createElement("br")
            let p_text=document.createElement("h5")
            let p_price=document.createElement("p")
            
            p_img.src=element.url
            p_img.style.width="90px";
            p_text=textContent=element.name
            p_text.innerHTML=element.name 
            p_price.textContent=`${element.price}Rs`
            div.append(p_img,p_br,p_text,p_price)
            div.style.backgroundColor="rgb(223, 223, 223)"
            div.style.border="2px solid black"
            div.style.padding="20px"
            div.style.paddingBottom="10px"
            p_card.appendChild(div)
        });
    }
    
}


const category_main = document.getElementById("category-main");
const category_name = document.getElementById("category-name");
const category_url = document.getElementById("category-url");
const submitbtn = document.getElementById("sumitbtn");

let array2 = JSON.parse(localStorage.getItem("category")) || [];

if (submitbtn) {
    submitbtn.onclick = function() {
        const c_Data = {
            category_name: category_name.value,
            category_url: category_url.value
        };
        array2.unshift(c_Data); 
        let c_save = localStorage.setItem("category", JSON.stringify(array2));

        category_name.value = "";
        category_url.value = "";
    }
}


const categorycard=document.getElementById("categorycard")
window.onload=function(){
    let categoryData=JSON.parse(localStorage.getItem("category"))
    if(categoryData){
       
       categoryData.forEach(element => {
        let div=document.createElement("div")
        let c_img=document.createElement("img")
        let c_name=document.createElement("h5")

        c_img.src=element.url
        c_name=textContent=element.name



       })


    }

}



// function pageLoaded(){
//     const flex=document.querySelector(flex)
//     const product=document.querySelector(".product")
//     const get=localStorage.getItem(save)
// flex.appendchild(product)
// }
// const categoryCards = document.querySelectorAll(".category-card");
// const products = document.querySelectorAll(".Product");

// categoryCards.forEach(card => {
    //     card.addEventListener("click", () => {
        //         let selectedCategory = card.getAttribute("data-category");
        
        //         products.forEach(product => {
            //             if (product.getAttribute("data-category") === selectedCategory) {
//                 product.style.display = "block";   
//             } else {
//                 product.style.display = "none";    
//             }
//         });
//     });
// });


// const category_main=document.getElementById("category-main")
// const category_name=document.getElementById("category-name")
// const category_file=document.getElementById("category-file")
// const submitcategory=document.getElementById("submitcategory")
