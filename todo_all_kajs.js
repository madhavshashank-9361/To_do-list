let btn=document.querySelector("button");
let inp=document.querySelector("input");
let ul=document.querySelector("ul");
btn.addEventListener("click",function(){
    
    let item=document.createElement("li");
    item.innerText=inp.value;
    ul.appendChild(item);
    let delbtn=document.createElement("button");
    delbtn.innerText="delete";
    delbtn.classList.add("all");
    item.appendChild(delbtn);
    inp.value="";
});


ul.addEventListener("click",function(event){
    if(event.target.nodeName=="BUTTON"){
        let listItem=event.target.parentElement;
        listItem.remove();
        console.log(listItem);
    }
})  // this code works for both old and new ones..

// let delbtns= document.querySelectorAll(".all");
// for(delbtn of delbtns){
//     delbtn.addEventListener("click",function(){
//         let par=this.parentElement;
//         console.log(par);
//         par.remove();
//     });
// };   // this code works for  only old but not  newly added element's deletion 