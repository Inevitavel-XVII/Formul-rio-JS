const form=document.querySelector("#form")
const username=document.querySelector("#username")
const email=document.querySelector("#email")
const password=document.querySelector("#password")
const passwordConfirmation=document.querySelector("#password-confirmation")

//botão de cadastrar
form.addEventListener("submit",(event)=>{
  event.preventDefault(); // esse método .preventDefault() serve para que o evento não ocorra
  checkForm()
})

email.addEventListener("blur", () =>{
  checkeInputEmail()
})

username.addEventListener("blur", () =>{
  checkeInputUsername()
})

password.addEventListener("blur", () =>{
  checkeInputPassword()
})

passwordConfirmation.addEventListener("blur", () =>{
  checkeInputPasswordConfirmation()
})

//essa função serve para pegar o valor digitado dentro da caixa username
function checkeInputUsername(){
  const usernameValue = username.value;

  if(usernameValue === ""){ // se o valor digitado no input for uma string vazia, faça o que está escrito embaixo
   errorInput(username,"Preencha seu nome!") //mostrar o aviso com uma mensagem de erro
  }else{// se for === "", então acresente a class form-content
    const formItem = username.parentElement;
    formItem.className = "form-content"
  }
}

function checkeInputEmail(){
  const emailValue = email.value;

  if(emailValue === ""){ // se o valor digitado no input for uma string vazia, faça o que está escrito embaixo
   errorInput(email,"Preencha seu email!") //mostrar o aviso com uma mensagem de erro
  }else{// se for === "", então acresente a class form-content
    const formItem = email.parentElement;
    formItem.className = "form-content"
  }
}

function checkeInputPassword(){
  const passwordValue = password.value;

  if(passwordValue === ""){ // se o valor digitado no input for uma string vazia, faça o que está escrito embaixo
   errorInput(password,"Preencha sua senha!") //mostrar o aviso com uma mensagem de erro
  }else if(passwordValue.length < 8){
    errorInput(password, "A senha precisa ser maior que 8 caracteres")
  }else{// se for === "", então acresente a class form-content
    const formItem = password.parentElement;
    formItem.className = "form-content"
  }
}

function checkeInputPasswordConfirmation(){
  const passwordValue = password.value; // pega o valor da senha
  const confirmationPasswordValue = passwordConfirmation.value; // pega o valor do campo de verificação de senha

  if(confirmationPasswordValue === ""){ // se o valor digitado no input for uma string vazia, faça o que está escrito embaixo
   errorInput(passwordConfirmation,"Preencha sua senha!") //mostrar o aviso com uma mensagem de erro
  }else if(confirmationPasswordValue !== passwordValue){
    errorInput(passwordConfirmation, "As senhas não são iguais.")
  }else{// se for === "", então acresente a class form-content
    const formItem = passwordConfirmation.parentElement;
    formItem.className = "form-content"
  }
}

// pega todas as funções que possuem a verificaçaõ de erro. Se houver um erro, cada verificação insere a class 'form-content error' e não envia o formulário
function checkForm(){
  checkeInputUsername(); // pega o valor do nome
  checkeInputEmail(); // pega o valor do email
  checkeInputPassword(); // pega o valor da senha
  checkeInputPasswordConfirmation(); // verifica se a senha é a mesma da primeira

  const formItems = form.querySelectorAll(".form-content") // pega todos os elementos com a class
  const isValid = [...formItems].every((item)=>{ // verifica se todos os elementos tem a class form-content
    return item.className === "form-content"
  });// se não tiver de acordo com a condição do every, então é um erro

  if(isValid){
    alert("CADASTRO COM SUCESSO")
  }

}

//essa função serve para mostrar um aviso de que algo não está funcionando dentro de alguma coisa
function errorInput(input, message){
  const formItem = input.parentElement; // você pega o valor do pai do 'parâmetro input'
  const textMessage = formItem.querySelector("a") // Procure dentro do formItem o elemento <a>
  
  textMessage.innerText = message; // coloque um texto dentro desse "a"
  formItem.className = "form-content error" // acrescente a class "form-content error"
}

