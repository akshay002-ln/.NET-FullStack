let count = 0;

setInterval(()=>{

    count++
    console.log("set Interval Executing");
    console.log("Count",count);
    if(count==15){
        clearInterval(intervalvalId)
    }
},2000)