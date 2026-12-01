const canvas = document.getElementById("canvas");

// lapiz / piza
const ctx = canvas.getContext("2d");

//limpia la pizarra
ctx.clearRect(0, 0, canvas.width, canvas.height);


//color de relleno
ctx.fillStyle = "#3498db";
//ctx.fillRect(20, 20, 150, 100);

//ctx.fillRect(120, 220, 150, 100);

console.log(canvas.width, canvas.height);


const valores = [150, 120, 60, 90, 130];

valores.forEach( (x, i) => {
    console.log(x, i);
    //ctx.fillRect(40+i*100, 400-2*x, 60,  2*x  );
    ctx.fillRect(40+i*100, 450-2*x, 60,  2*x  );
})


