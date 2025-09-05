let arr=["₹100 Cash","Toy Car","Chocolate Box","₹500 Cash","Smartphone Cover","Book","Headphones","₹50 Cash","Gift Voucher","Watch","Teddy Bear","Bluetooth Speaker","Movie Ticket",
"₹200 Cash","Puzzle Game","Perfume","Sunglasses","₹1000 Cash","Board Game","Fitness Band","Digital Clock",
"Lamp","Shopping Voucher","Laptop Bag","Wireless Mouse","Travel Mug",
"Notebook Set","Gaming Mousepad","₹250 Cash","Keychain","Water Bottle","Portable Charger","Desk Organizer","Cooking Set","Action Figure","₹300 Cash","Travel Pillow","Mini Backpack","Personalized Mug",
"Gaming Controller","Camera Strap",
"Toy Robot","₹750 Cash","Sports Equipment","Pen Set","Bluetooth Earbuds","Digital Photo Frame","Wallet","Backpack","Gift Hamper"];


let container=document.getElementById("container");
let btn=document.getElementById("click");
let res=document.getElementById("result");
const tick=new Audio("tick.wav");
const end=new Audio("end.wav");

btn.addEventListener('click',function(){
    for(let i=1;i<=50;i++){
    document.getElementById(i).classList.remove("winbox");   
    }
    res.textContent="Plzz Wait....😎";

    let count=0;
  const interval=  setInterval(() => {
        tick.pause();
        tick.currentTime=0;
        tick.play();
        count++;
       const random= Math.floor(Math.random()*50+1);

       for(let i=1;i<=50;i++){
        if(i===random){
            document.getElementById(i).classList.add("hb");
        }
        else{
            document.getElementById(i).classList.remove("hb");
        }
       }

       if(count==5){
        let number=Math.random()*50+1;
        let rand=Math.floor(number);
        let output="Congratulations , You got "+rand+" You Won "+arr[rand-1];
        res.textContent=output;
        document.getElementById(random).classList.remove("hb");
        document.getElementById(rand).classList.add("winbox");
        end.pause();
        end.play();
        clearInterval(interval);
       }
    },1000);

})
// lottery boxes
for(let i=0;i<arr.length;i++ )
{
    // <div id="box">1.100 Cash</div>
    const box=`<div class="box" id=${i+1}>${i+1}. ${arr[i]}</div>`;
    container.insertAdjacentHTML("beforeend",box);
    
}

// reset button
let reset=document.getElementById("reset");
reset.addEventListener('click',function(){
    for(let i=1;i<=50;i++){
    document.getElementById(i).classList.remove("winbox");    
    // document.getElementById(i).classList.remove("hb");
    }
    
    res.textContent="Click to Test Your Luck!";
})