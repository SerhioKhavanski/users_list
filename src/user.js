
export function getAge() {
  return new Date().getFullYear() - this.birthYear;
}

export function toggleLike(user){
  user.like  =! user.like
}
export function editUser(user, editData){
  user.name = editData.name
  user.birthYear = editData.birthYear
}

export function deleteUser(id, users){
  const index = users.findIndex(item => item.id === id)
  if(index !== -1){
    users.splice(index, 1)
  }
}