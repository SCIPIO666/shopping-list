//toggle delete class,add click event for delete class

function alarm(msg,color){
   const notifier=document.querySelector("small");
   notifier.style.color=color;
 notifier.textContent=msg;
}

const addItem=document.getElementById("button");
addItem.addEventListener("click",(event)=>{
    event.preventDefault();

    const msg=document.querySelector("small");
    msg.textContent="";
    const reset=document.querySelector("input");

    if( validateInput()==true){
            submitInput();
            reset.value="";
             alarm("enter next item","blue");
            reset.focus();
       

    }else{
        msg.style.color="red";
        msg.textContent="enter valid shopping item";
        reset.focus();
    }
   

});


function submitInput() {
    const input2 = document.querySelector("input").value;
    const listItem = document.createElement("li");
    listItem.className = "list-item";

    listItem.innerHTML = `
        <span>${input2}</span>
        <button class="deleteBtn" type="button">-</button>
    `;

    const list = document.querySelector(".shopping-list");
    list.appendChild(listItem);

    //  DELETE LOGIC 
    const deleteButton = listItem.querySelector(".deleteBtn");

    deleteButton.addEventListener("click", (event) => {
        // Find the closest parent element with the class 'list-item'
        const itemToRemove = event.target.closest(".list-item");

        if (itemToRemove) {
            // Use the parent list to remove the item
            itemToRemove.remove(); 
            
            alarm("item has been deleted", "pink");
        }
    });
}

function validateInput(){

//checks entry is not blank

    const input=document.getElementById("text").value;



    if (input=="" ||input.length<3 ){

        return false;

    }else{

        return true;

    }



}

