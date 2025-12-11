document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("btn-set").addEventListener("click", saveWinner);

    let intentos = 1;
    let randomNumber = Math.floor(Math.random() * 14) + 1;
    
    console.log("Número aleatorio generado:", randomNumber);
    
    const imagenes = document.querySelectorAll(".cheems-card img");

   
    const clickedCards = new Set();

    imagenes.forEach((img, index) => {
        const id = index + 1;
        img.dataset.id = index + 1;

        img.addEventListener("click", () => {
            if (!clickedCards.has(id)) {
                clickedCards.add(id);
            }

            if (id === randomNumber) {
                imagenes.forEach((img, index) => {
                    img.src = window.IMG_OK;
                });

                img.src = window.IMG_BAD;
                alert("Perdiste! Has elegido la imagen incorrecta.");
            } else {
                img.src = window.IMG_OK;

                if (clickedCards.size === 14) {
                    const modal = new bootstrap.Modal(document.getElementById('modal-winner'));
                    modal.show();
                }
            }
        });
    });

    function saveWinner() {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phrase = document.getElementById("phrase").value.trim();
        const intentosGuardar = parseInt(document.getElementById("contador-intentos").innerText);

        if (!name || !email) {
            alert("Por favor, llena los campos obligatorios.");
            return;
        }

        fetch("/winner", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                phrase: phrase,
                intentos: intentosGuardar
            })
        })
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error('Error en la respuesta del servidor'); 
            }
        })
        .then(result => {
            if (result.success) {
                const modalElement = document.getElementById('modal-winner');
                const modalInstance = bootstrap.Modal.getInstance(modalElement);
                if (modalInstance) {
                    modalInstance.hide();
                }
            } else {
                alert("Hubo un error al guardar.");
            }
            intentos = 0;
            reiniciarJuego();
        })
        .catch(error => { 
            console.error('Error:', error);
            alert("Hubo un error al guardar.");
            reiniciarJuego();
        });
    }

    function reiniciarJuego() {
        intentos++;
        document.getElementById("contador-intentos").innerText = intentos;
        imagenes.forEach(img => {
            img.src = "/static/images/cheems_question.png"; 
            img.style.pointerEvents = "auto";
        });

        
        clickedCards.clear();

        randomNumber = Math.floor(Math.random() * 15) + 1;

        console.log("Numero random: " + randomNumber); 
    }

    document.getElementById("restartBtn").addEventListener("click", () => {
        reiniciarJuego();
    });

});