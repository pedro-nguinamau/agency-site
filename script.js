
    const mobileMenu = document.getElementById('mobile-menu')
    const openMenu = document.querySelector("#open")
    const closeMenu = document.querySelector('#close')

    openMenu.addEventListener('click', () => {
        mobileMenu.classList.add('active')
        
    })
    closeMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('active')
        
    })
    
