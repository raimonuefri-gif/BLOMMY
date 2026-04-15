function toggleLogin(){
  let login=document.getElementById("login");
  login.style.display=(login.style.display==="flex")?"none":"flex";
}

function goStep(n){
  document.querySelectorAll('.step').forEach(s=>s.classList.remove('active'));
  document.getElementById('step'+n).classList.add('active');
}


function validarPaso2(){
  let email=document.getElementById("email").value;
  let pass=document.getElementById("pass").value;
  let error=document.getElementById("errorLogin");

  if(email==="" || pass===""){
    error.innerHTML="❌ Completa todos los campos";
    return;
  }

  if(!email.includes("@") || !email.includes(".")){
    error.innerHTML="❌ Correo inválido";
    return;
  }

  if(pass.length<8){
    error.innerHTML="❌ La contraseña debe tener mínimo 8 caracteres";
    return;
  }

  error.innerHTML="";
  goStep(3);
}

function finish(){
  let name=document.getElementById("nickname").value;
  if(name===""){
    alert("Escribe tu nombre");
    return;
  }

  alert("¡Bienvenido "+name+"!");
  document.getElementById("login").style.display="none";
}

function mostrar(id){
  document.querySelectorAll('.section').forEach(sec=>sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function suscribirse(){
  let email=document.getElementById("subsEmail").value;
  let mensaje=document.getElementById("mensaje");

  if(email==="" || !email.includes("@") || !email.includes(".")){
    mensaje.innerHTML="❌ Ingresa un correo válido";
    mensaje.style.color="red";
  }else{
    mensaje.innerHTML="✅ ¡Suscripción exitosa!";
    mensaje.style.color="green";
  }
}


let index = 0;

function moveSlide(direction) {
  const slides = document.querySelectorAll(".slide");
  const total = slides.length;

  index += direction;

  if (index < 0) index = total - 1;
  if (index >= total) index = 0;

  const track = document.querySelector(".carousel-track");
  track.style.transform = `translateX(-${index * 100}%)`;
}


