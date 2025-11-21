const addForm = document.querySelector('.add');
const list = document.querySelector('.todos');

addForm.addEventListener('submit', (e) => {
 e.preventDefault();
 const todo = addForm.addEventListener.value.trim();
  
 if(todos.length != 0){
    generateTemplate(todos);
    addForm.reset();
 }else{
    alert('Please input task');
 }
})
const generateTemplate = (todos) => {
    const html = `<li class='list-group-item d-flex justify-content-between align-items-center'>
        <span>${todos}</span>
        <i class="fa fa-trash-o delete"></i>
    </li>`;
    list.innerHTML += html;
}
list.addEventListener('click', (e) => {
    if(e.target.classList.contains('delete')) {
        e.target.parentElement.remove();
    }
})
