
let frm = document.querySelector('form');
let inp = document.querySelectorAll('input');
let main = document.querySelector('.main');
frm.addEventListener('submit',function(dets){
    dets.preventDefault();
    let opd = document.createElement('div');
    opd.classList.add('opd');
    let img = document.createElement('img');
    img.setAttribute('src',inp[0].value);
    let nme = document.createElement('h3');
    nme.textContent = inp[1].value;
    let role = document.createElement('h5');
    role.textContent = inp[2].value;
    let dis = document.createElement('p');
    dis.textContent = inp[3].value;
    opd.append(img,nme,role,dis);
    main.appendChild(opd);
    
});

console.log("All Done Mohit 👍😎");