const cl = console.log;

// const sideBarOpen=document.getElementById('sideBarOpen')
// const sideBarClose=document.getElementById('sideBarClose')
// const sidebar=document.getElementById('sidebar')

// function  onSideBarToggle(){
	// sidebar.classList.toggle('active')
// }


// sideBarOpen.addEventListener("click",onSideBarToggle)
// sideBarClose.addEventListener("click",onSideBarToggle)
const sidebar = document.querySelector('.sidebar');
const toggleBtn = document.querySelector('.sidebarOpen');

toggleBtn.addEventListener('click', () => {
  sidebar.classList.toggle('active');
});
