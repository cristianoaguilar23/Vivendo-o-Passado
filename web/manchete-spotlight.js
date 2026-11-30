document.addEventListener('DOMContentLoaded',()=>{
 const manchete=document.getElementById('mancheteExplore');
 if(manchete)manchete.addEventListener('click',()=>{window.dispatchEvent(new CustomEvent('vop:theme-library',{detail:{theme:'manchete'}}));});
 document.querySelectorAll('[data-vop-theme]').forEach(tile=>tile.addEventListener('click',()=>{window.dispatchEvent(new CustomEvent('vop:theme-library',{detail:{theme:tile.dataset.vopTheme}}));}));
});
