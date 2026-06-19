const dataInicio = new Date(2026, 4, 27, 0, 0, 0);



        function atualizarContador() {

            const agora = new Date();

            const diferenca = agora - dataInicio;



            const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

            const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

            const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));

            const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);



            document.getElementById('days').innerText = dias.toString().padStart(2, '0');

            document.getElementById('hours').innerText = horas.toString().padStart(2, '0');

            document.getElementById('minutes').innerText = minutos.toString().padStart(2, '0');

            document.getElementById('seconds').innerText = segundos.toString().padStart(2, '0');

        }



        setInterval(atualizarContador, 1000);

        atualizarContador();



   

        function criarCoracao() {

            const arrCoracoes = ['❤️', '💖', '💝', '💕', '🌸'];

            const coracao = document.createElement('div');

            coracao.classList.add('heart');

           

            coracao.innerText = arrCoracoes[Math.floor(Math.random() * arrCoracoes.length)];

            coracao.style.left = Math.random() * 100 + "vw";

           

            const duracao = Math.random() * 3 + 4;

            coracao.style.animationDuration = duracao + "s";

            coracao.style.fontSize = Math.random() * 12 + 14 + "px";



            document.body.appendChild(coracao);



            setTimeout(() => {

                coracao.remove();

            }, duracao * 1000);

        }



        setInterval(criarCoracao, 500);

       

        function toggleModal(abrir) {

            const modal = document.getElementById('surpriseModal');

            if (abrir) {

                modal.classList.add('active');

            } else {

                modal.classList.remove('active');

            }

        }
