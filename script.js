document.querySelector("form").addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you for contacting us!");

    this.reset();

});
document.getElementById("language").addEventListener("change", function(){

const lang = this.value;

if(lang === "hi"){

document.getElementById("work-title").innerText = "हमारा कार्य";

document.getElementById("work-description").innerText =
"भारतीय गोशाला और गोरक्षण संस्था गायों और अन्य पशुओं के संरक्षण एवं देखभाल के लिए कार्य करती है।";

}

else if(lang === "mr"){

document.getElementById("work-title").innerText = "आमचे कार्य";

document.getElementById("work-description").innerText =
"भारतीय गोशाळा आणि गोरक्षण संस्था गायी व इतर प्राण्यांच्या संरक्षणासाठी कार्य करते.";

}

else{

document.getElementById("work-title").innerText = "Our Work";

document.getElementById("work-description").innerText =
"Bhartiya Goshara and Gorakshan Sanstha is dedicated to rescuing, rehabilitating and protecting cows and other animals.";

}

});