let timing;
let myDate;
let str3;

function parth() {
  timing = document.getElementById("clock");

  myDate = new Date();

  let str1 =
    myDate.getHours() + ":" + myDate.getMinutes() + ":" + myDate.getSeconds();
  let str2 = myDate.toLocaleDateString();

  timing.innerText = str1;
  document.querySelector(".text2").innerText = str2;

  str3 = myDate.toLocaleDateString("en-US", { weekday: "long" });

  document.querySelector(".text3").innerText = str3;
}

setInterval(parth, 1000);

document.querySelector(".text1").innerText = "Current Time in India";
