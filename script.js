let submit_button = document.querySelector(".submit");
let again_button = document.querySelector(".again");

let number= Math.trunc(Math.random() *10)+1 ;
console.log(number);
document.querySelector(".hidden_number").textContent = "?";
let count=5;
let score=0;
document.querySelector(".count").textContent = count;
const showMessage = (message) => {
    document.querySelector(".message").textContent =message;
}
submit_button.addEventListener("click",function(){
    let guess_number=Number(document.querySelector(".number").value);
    if(!guess_number){
        showMessage("Please enter a number. ");
    }else{
            if(guess_number > 10 ||  guess_number <1 ){
                showMessage("Please Enter a Number Between 1 and 10.");
            }else{
                if(count > 0 ){
                    if(guess_number > number ){
                        showMessage("The Number is to high . 👋");
                        count--;
                        document.querySelector(".count").textContent = count;
                    }else if(guess_number  == number) {
                        showMessage("Correct Number 🍾");
                        document.querySelector(".hidden_number").textContent =number;
                        //score++;
                        if(count > score ){
                            score=count;
                            document.querySelector(".score").textContent = score;
                        }
                        document.querySelector("body").style.backgroundColor = "green";
                    }else if(guess_number < number ){
                        showMessage("Too Low");
                        count--;
                        document.querySelector(".count").textContent = count;
                    }else{
                        showMessage("Incorrect Number 😡😡");
                        count --;
                        document.querySelector(".count").textContent = count;
                    }  
                 }else if(count == 0 ){
                    showMessage("Number of tries reached . Looser 😛");
                 }
             }
         }//outer ifelse ends
});

again_button.addEventListener("click",function(){
    count = 5;
    document.querySelector(".count").textContent = count;
    document.querySelector("body").style.backgroundColor = "rgb(42, 36, 83)";
    document.querySelector(".number").value="";
    document.querySelector(".hidden_number").textContent = "?";
    number= Math.trunc(Math.random() *10)+1 ;
    showMessage("Please Enter a number.");
});
w