const reset = document.getElementById('reset');

reset.addEventListener('click', () =>{
    
    while(container.firstChild){
        container.removeChild(container.firstChild);
    }

    let size = parseInt(prompt('Input desired size of new grid. Input must be greater than 0 less than or equal to 100.'));
    while(size < 0 || size > 100){
        size = parseInt(prompt('Invalid size, input a valid number.'))
    }
    

    for(let i=0; i<(size**2); i++){
        function hover(){
            // sq.classList.add('hovered')
            sq.style.backgroundColor = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`
        }
        const sq = document.createElement('div')
        sq.classList.add('square')

        sq.style.height = `${960/size}px`
        sq.style.width = `${960/size}px`

        sq.addEventListener('mouseenter', hover)

        container.appendChild(sq)

    }

})

