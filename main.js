

const product  = document.querySelector('#Rcard')

fetch("./json/rides&slides.json")
.then(res => res.json())
.then( (data) => {
    let html =''
    for (const card of data ) {
        html += `
        <div class="col-12 col-sm-9 col-md-6 col-lg-4 mx-auto subcardcol " id="card${card.id}">
        <a href="ridesdesc.html?id=${card.id}&img1=${card.image1}&img2=${card.image2}&img3=${card.image3}&img4=${card.image4}&name=${card.ridename}&desc=${card.desc}">
          
          <div class="card shadow  mx-auto my-4  " id="subcard" style="background-image: url(${card.image1});">
            <div  class="card-body mycardbody text-center ">
               <div class="myimg" style="height: 250px;"></div>
              <h5>${card.ridename}</h5>
               <p>${card.desc.substring(0,70)}...</p>
             
             </div>
           </div>
          
        </a>
      </div>
        `  
    }
    
    Rcard.innerHTML= html
});


const LATEST_DEVELOP  = document.querySelector('#latestdevelop')

fetch("./json/maincard.json")
.then(res => res.json())
.then( (data) => {
    let html =''
    for (const card of data ) {
        html += `
        <div class="col-12 col-sm-12 col-md-6 col-lg-4 mx-auto">
            <div class="card shadow d-flex flex-row  p-1 maincard">
              <img src="${card.image1}" alt="" class="card-img-start rounded 
                   my-auto   shadow"  height="200px" width="150px">
              <div class="card-body text-start">
                <h5 class="card-title p-1">${card.ridename.substring(0,4)}...</h5>
                <p class="cardpara">${card.desc.substring(0,100)}...
                </p>
                <a href="ridesdesc.html?id=${card.id}&img1=${card.image1}&img2=${card.image2}&img3=${card.image3}&img4=${card.image4}&name=${card.ridename}&desc=${card.desc}" ><button class="card-btn " id="mycardbtn"> readmore</button></a>
              </div>
            </div>
           </div>
        `  
    }
    
    LATEST_DEVELOP.innerHTML= html
});  


const R_CARD = document.querySelector('#ridescard')

fetch("./json/slidescard.json")
.then(res => res.json())
.then( (data) => {
    let html =''
    for (const card of data) {
        html += `
        <div class="col-12 col-sm-9 col-md-6 col-lg-4 mx-auto subcardcol " id="card${card.id}">
        <a href="ridesdesc.html?id=${card.id}&img1=${card.image1}&img2=${card.image2}&img3=${card.image3}&img4=${card.image4}&name=${card.ridename}&desc=${card.desc}">
          
          <div class="card shadow  mx-auto my-4  " id="subcard" style="background-image: url(${card.image1});">
            <div  class="card-body mycardbody text-center ">
               <div class="myimg" style="height: 250px;"></div>
              <h5>${card.ridename}</h5>
               <p>${card.desc.substring(0,70)}...</p>
             </div>
           </div>
          
        </a>
      </div>
        `  
    }
    R_CARD.innerHTML= html
});


const food_CARD = document.querySelector('#food_card')

fetch("./json/food.json")
.then(res => res.json())
.then( (data) => {
    let html =''
    for (const card of data) {
        html += `
  <div class="card mb-3" style="height:300px;">
      <div class="row g-0">
        <div class="col-md-4  col-sm-4">
          <div id="${card.id}" class="carousel slide rounded" data-bs-ride="carousel">
            <div class="carousel-inner">
              <div class="carousel-item active">
                <img src="${card.image1}"  class="d-block w-100  rounded" height="300px" alt="foodimg">
              </div>
              <div class="carousel-item">
                <img src="${card.image2}"  class="d-block w-100 rounded"  height="300px"  alt="foodimg">
              </div>
              <div class="carousel-item">
                <img src="${card.image3}"  class="d-block w-100 rounded"  height="300px"  alt="foodimg">
              </div>
              <div class="carousel-item">
                <img src="${card.image4}"  class="d-block w-100 rounded"  height="300px"  alt="foodimg">
              </div>
            </div>
            <button class="carousel-control-prev  " type="button" data-bs-target="#${card.id}" data-bs-slide="prev">
              <span class="carousel-control-prev-icon" aria-hidden="true"></span>
              <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next " type="button" data-bs-target="#${card.id}" data-bs-slide="next">
              <span class="carousel-control-next-icon" aria-hidden="true"></span>
              <span class="visually-hidden">Next</span>
            </button>
          </div>
        </div>
        <div class="col-md-8 col-sm-8 py-5">
          <div class="card-body">
            <h5 class="card-title">${card.foodname}Card title</h5>
            <p class="card-text ">${card.desc}.</p>
          </div>
        </div>
      </div>
    </div>
        `  
    }
    food_CARD.innerHTML= html
})

const foodcard = document.querySelector('#foodcard')

fetch("./json/foodcard.json")
.then(res => res.json())
.then( (data) => {
    let html =''
    for (const card of data) {
        html += `
        <div class="col-12 col-sm-9 col-md-6 col-lg-4 mx-auto subcardcol " id="card${card.id}">
        <a href="foodzone.html">
          
          <div class="card shadow  mx-auto my-4  " id="subcard" style="background-image: url(${card.image1});">
            <div  class="card-body mycardbody text-center ">
               <div class="myimg" style="height: 250px;"></div>
              <h5>${card.ridename}</h5>
               <p>${card.desc.substring(0,70)}...</p>
             </div>
           </div>
          
        </a>
      </div>
        `  
    }
    foodcard.innerHTML= html
})



// carouselimg
const IMG_A=document.querySelector('#b-img-a');
const IMG_B=document.querySelector('#b-img-b');
const IMG_C=document.querySelector('#b-img-c');
const IMG_D=document.querySelector('#b-img-d');
console.log(IMG_A)
console.log(IMG_B)
console.log(IMG_C)
console.log(IMG_D)

// carousel button
const IMG_btn_a=document.querySelector('#btn-img-a');
const IMG_btn_b=document.querySelector('#btn-img-b');
const IMG_btn_c=document.querySelector('#btn-img-c');
const IMG_btn_d=document.querySelector('#btn-img-d');
console.log(IMG_btn_a)
console.log(IMG_btn_b)
console.log(IMG_btn_c)
console.log(IMG_btn_d)

// description
const Name=document.querySelector('#b-name');
const Desc=document.querySelector('#b-desc');
const ID=document.querySelector('#p-id');



// url parameter
  const url = window.location.search;
  const urlParams = new URLSearchParams(url);
    
  let id=urlParams.get('link');
  let img1=urlParams.get('img1');
  let img2=urlParams.get('img2');
  let img3=urlParams.get('img3');
  let img4=urlParams.get('img4');
  let name=urlParams.get('name');
  let desc=urlParams.get('desc');
  
  console.log(link)
  console.log(img1)
  console.log(img2)
  console.log(img3)
  console.log(img4)
  console.log(name)
  console.log(desc)



// jungtion
IMG_btn_a.src=img1;
IMG_btn_b.src=img2;
IMG_btn_c.src=img3;
IMG_btn_d.src=img4;
  IMG_A.src=img1;
  IMG_B.src=img2;
  IMG_C.src=img3;
  IMG_D.src=img4;
  Name.innerHTML=name;
  Desc.innerHTML=desc;
  ID.innerHTML=id;
 
