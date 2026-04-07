import {getAge} from "./user.js"

function getBox(boxClass){
    const box = document.createElement('div')
    box.classList.add(boxClass)
    return box
}

function getButton(btnCModifyre,text ="", btnClass = 'btn') {
    const btn = document.createElement('button')
    btn.classList.add(btnClass)
    btn.classList.add(btnCModifyre)
    btn.textContent = text
    btn.type = 'button'
    return btn
}

function getInput(type,placeholder){
    const input = document.createElement('input')
    input.type = type
    input.placeholder = placeholder
    return input
}



function getUserCard (user, userLike, userEdit, userDel, id){

    const card = document.createElement('li')
    card.classList.add('usersList__card')
    const cardImg = document.createElement('img')
    cardImg.setAttribute('src', user.src)
    cardImg.setAttribute('alt', user.name)
    const cardH3 = document.createElement('h3')
    cardH3.textContent = user.name 
    const cardp = document.createElement('p')
    cardp.textContent = `Age: ${getAge.call(user)}` 
    const cardBtnBox = getBox('usersList__buttons')
    const editBtn = getButton('usersList__editBtn',"Edit")
    editBtn.addEventListener('click',() =>{
        editpanel.classList.add('usersList__editPanel--show')
    })

    const deletBtn = getButton('usersList__deleteBtn','Delete')
    deletBtn.addEventListener('click', () =>{
        userDel(id)
    })
    const heartBtn = document.createElement('button')
    heartBtn.classList.add('heart')
    heartBtn.innerHTML=`<svg><use href ="./sprite.svg#heart"></svg>`
    heartBtn.addEventListener("click", () =>{
        userLike(id)
    })
    if(user.like){
        heartBtn.classList.add('heart--red')
    }
    else{
        heartBtn.classList.remove('heart--red')
    }

    const editpanel = getBox('usersList__editPanel')
    const editH4 = document.createElement('h4')
    editH4.textContent = 'Редактипование'
    const fieldName = getBox('usersList__editField')
    const fieldYear = getBox('usersList__editField')
    const nameInp =  getInput('text', 'Введите имя')
    const labelName = document.createElement('label')
    labelName.textContent = 'Измените Имя'
    labelName.setAttribute('for', 'userName')
    nameInp.setAttribute('required','')
    nameInp.setAttribute('maxLenth',20)
    nameInp.setAttribute('minLenth',2)
    nameInp.setAttribute('id','userName')
    const yearInp =  getInput('number', 'Введите год рождения')
    const labelYear = document.createElement('label')
    labelYear.textContent = 'Измените год рождения'
    labelYear.setAttribute('for', 'userYear')
    yearInp.setAttribute('required','')
    yearInp.setAttribute('max',2025)
    yearInp.setAttribute('min',2001)
    yearInp.setAttribute('id','userYear')
    const saveBtn = getButton('usersList__saveBtn', 'save')
    saveBtn.addEventListener('click',()=>userEdit(id,usereditInfo))
    const usereditInfo = {
        name: "",
        birthYear: 0
    }
    saveBtn.addEventListener('click',()=>{

        usereditInfo.name = nameInp.value
        usereditInfo.birthYear = Number(yearInp.value)
        userEdit(id,usereditInfo)
    })
    const closeBtn = getButton('usersList__saveBtn', 'close')
    closeBtn.addEventListener('click', ()=>{
          editpanel.classList.remove('usersList__editPanel--show')
    })
    const editBtnBox = getBox('usersList__buttons')
    editBtnBox.append(saveBtn,closeBtn)
    fieldName.append(labelName, nameInp)
    fieldYear.append(labelYear,yearInp)
    editpanel.append(editH4,fieldName,fieldYear,editBtnBox)

    cardBtnBox.append(editBtn,deletBtn,heartBtn)
    card.append(cardImg, cardH3, cardp, cardBtnBox,editpanel)

    return card
}

const usersList = document.createElement('ul')
usersList.classList.add('usersList')

export function render(users, usersList,userLike,userEdit,userDel){
    usersList.innerHTML = "";
    for (let i = 0; i < users.length; i++) {
        usersList.append(getUserCard(users[i],userLike,userEdit,userDel,users[i].id))
    }
}

