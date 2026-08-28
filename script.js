const menu = document.querySelector('.cabecalho-menu')

function apareceMenu(){
    if (menu.style.display == 'block'){
        menu.style.display = 'none';
    }
    else{
        menu.style.display ='block';
    }
}