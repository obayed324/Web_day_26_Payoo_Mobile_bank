//Login Button Functionality

document.getElementById("login-btn").addEventListener('click',function(e){
    e.preventDefault()
    const mobileNumber = "01634201881";
    const pinNumber = "1610";

    if(mobileNumber === document.getElementById("mobile-number").value && pinNumber === document.getElementById("pin-number").value){
        window.location.href="./Home.html"
    }
    else{
        
        alert("Invalid credentials!!")
    }

})