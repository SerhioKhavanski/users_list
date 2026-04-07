import './assets/styles/index.css';
import {users as defaultData} from './data.js';
import {render} from './ui.js';
import {toggleLike} from './user.js';
import {editUser} from './user.js';
import {deleteUser} from './user.js'

const savedData = localStorage.getItem('users')
const users = savedData?JSON.parse(savedData):defaultData
const userList = document.querySelector('.usersList')

function onLike(id){
    const user = users.find(item =>item.id===id)
    toggleLike(user)
    render(users,userList,onLike,onEdit,onDelite)
    localStorage.setItem('users', JSON.stringify(users))
}
function onEdit(id,editData){
    const user = users.find(item =>item.id===id)
    editUser(user,editData)
    render(users,userList,onLike,onEdit,onDelite)
    localStorage.setItem('users', JSON.stringify(users))
}
function onDelite(id){
    deleteUser(id,users)
    render(users,userList,onLike,onEdit,onDelite)
}
render(users,userList,onLike,onEdit,onDelite)