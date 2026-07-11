let arr = [100,40,180,70,150,120];
const container=
document.getElementById("container");
function displayBars(){
    container.innerHTML="";
    arr.forEach(value=>{
        let bar =
        document.createElement("div");
        bar.classList.add("bar");
        bar.style.height=value+"px";
        bar.innerText=value;
        container.appendChild(bar);
    });
}
displayBars();
async function bubbleSort(){
    for(let i=0;i<arr.length-1;i++){
        for(let j=0;j<arr.length-i-1;j++){
            if(arr[j]>arr[j+1]){
                let temp= arr[j];
                arr[j]=arr[j+1];
                arr[j+1]=temp;
                displayBars();
                await new
                Promise(resolve=>setTimeout(resolve,500));
            }
        }
    }
}
