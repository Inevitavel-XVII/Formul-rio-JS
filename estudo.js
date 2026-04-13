const form=document.querySelector("#form")
const username=document.querySelector("#username")
const email=document.querySelector("#email")
const password=document.querySelector("#password")
const passwordConfirmation=document.querySelector("#password-confirmation")

//botão de cadastrar
form.addEventListener("submit",(event)=>{
  event.preventDefault(); // esse método .preventDefault() serve para que o evento não ocorra
  checkForm() // executa a função que verifica se há algum erro no formulário. se estiver tudo ok, então o formulário envia para o servidor os dados
})


//essa função serve para pegar o valor digitado dentro da caixa username
function checkeInputUsername(){
  const usernameValue = username.value;

  if(usernameValue === ""){ // se o valor digitado no input for uma string vazia, faça o que está escrito embaixo
   errorInput(username,"Preencha seu nome!") // chamada de erro(acrescenta a class 'form-content error') + mensagem de aviso
  }else{// se for === "", então acresente a class form-content
    const formItem = username.parentElement;
    formItem.className = "form-content"
  }
}

function checkeInputEmail(){
  const emailValue = email.value;

  if(emailValue === ""){ // se o valor digitado no input for uma string vazia, faça o que está escrito embaixo
   errorInput(email,"Preencha seu email!") // chamada de erro(acrescenta a class 'form-content error') + mensagem de aviso
  }else{// se for === "", então acresente a class form-content
    const formItem = email.parentElement;
    formItem.className = "form-content"
  }
}

function checkeInputPassword(){
  const passwordValue = password.value;

  if(passwordValue === ""){ // se o valor digitado no input for uma string vazia, faça o que está escrito embaixo
   errorInput(password,"Preencha sua senha!") // chamada de erro(acrescenta a class 'form-content error') + mensagem de aviso
  }else if(passwordValue.length < 8){
    errorInput(password, "A senha precisa ser maior que 8 caracteres") // chamada de erro(acrescenta a class 'form-content error') + mensagem de aviso
  }else{// se for === "", então acresente a class form-content
    const formItem = password.parentElement;
    formItem.className = "form-content"
  }
}

function checkeInputPasswordConfirmation(){
  const passwordValue = password.value; // pega o valor da senha
  const confirmationPasswordValue = passwordConfirmation.value; // pega o valor do campo de verificação de senha

  if(confirmationPasswordValue === ""){ // se o valor digitado no input for uma string vazia, faça o que está escrito embaixo
   errorInput(passwordConfirmation,"Preencha sua senha!") // chamada de erro(acrescenta a class 'form-content error') + mensagem de aviso
  }else if(confirmationPasswordValue !== passwordValue){ // se o valor do campo de verificação for diferente do campo da senha, faça o que está abaixo
    errorInput(passwordConfirmation, "As senhas não são iguais.") // chamada de erro(acrescenta a class 'form-content error') + mensagem de aviso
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


/*
function errorInput(x, y){
  const formItem = x.parentElement;
  const textMessage = formItem.querySelector("a")
  
  textMessage.innerText = y;
}
errorInput(x,y)

O que essa função está fazendo é:
-1 Navegar no DOM
-2 Encontrar um elemento específico
-3 Alterar o conteúdo dele

Primeiro você navega pelo dom usando o x.parentElement, associa ele a const formItem. Em seguida faz a mesma coisa, mas de forma diferente. 
Você usa o .querySelector(), é uma navegação + busca usando seletores CSS. Você associa formItem a const textMessage, nessa varável você usa 
a propriedade innerText para adicionar o texto 'y'
*/
//essa função serve para pegar o valor digitado dentro da caixa username
/*
pesquisar sobre ".form-content a";
.form-content.error input{
    border-color: red;
}

.form-content.error a{
    border-color: red;
}
e a relação deles com a função errorInput()

*/