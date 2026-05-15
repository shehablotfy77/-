// function sayhi(name , age , salary="unkown"){
//     console.log("hello Mr." + name + " and your Age is " + age + " salary is " + salary );
// }

// sayhi("shehab" , 23 , 1000);




// function hi(){
// return "welcome"

// }

// console.log(hi())


// function sal(){
//     let salary = 2000;
//     let converttoEGPounde = salary * 50;
//     return converttoEGPounde;

// }

// function tax(){
//     let resultAftertax = sal() - (sal() * 0.15) + "EG";
//     console.log(resultAftertax);

// }
// tax();


// let btn_dark = document.querySelector("#dark");
// let btn_light = document.querySelector("#light");
// let body = document.querySelector("body");
// let heading = document.querySelector("h1")






// btn_dark.addEventListener("click" , function(){
//     body.style.backgroundColor = "black";
//     heading.style.color = "white";
// });

// btn_dark.addEventListener("click" , function(){
//     body.style.backgroundColor = "white";
//     heading.style.color = "black";
// });




// let heading = document.querySelector("#article_name");
// let content = document.querySelector("#article_content");
// let btn = document.querySelector("button");


// function val(){
// let input = document.querySelector("#title").value;
// let textArea = document.querySelector("textArea").value;
// heading.innerHTML = input;
// content.innerHTML = textArea;

// }

// // \\ Event\\

// btn.addEventListener("click" , val);

  function showArticle() {

      let title = document.getElementById("title").value;
      let content = document.getElementById("content").value;

      document.getElementById("articleTitle").innerText = title;
      document.getElementById("articleContent").innerText = content;

      document.getElementById("article").classList.remove("d-none");
    }

