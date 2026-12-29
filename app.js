// setInterval(()=>{
//     document.getElementById('clock').textContent=new Date().toLocaleTimeString()
// }, 1000);

// 1000= 1 second= means after how much time it will run 
let hours= new Date().getHours();
let mins= new Date().getMinutes();

setInterval(()=>{
    document.getElementById('clock').textContent= hours +':' + mins ;
}, 1000);