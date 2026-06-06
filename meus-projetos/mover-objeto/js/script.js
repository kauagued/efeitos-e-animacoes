        const objeto = document.getElementById('objeto');
        let isDragging = false;
        let offsetX, offsetY;

        objeto.addEventListener('mousedown', (e) => {
            isDragging = true;

            offsetX = e.clientX - objeto.offsetLeft;
            offsetY = e.clientY - objeto.offsetTop;

            objeto.style.cursor = 'grabbing';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;

            e.preventDefault(); 

            objeto.style.left = `${e.clientX - offsetX}px`;
            objeto.style.top = `${e.clientY - offsetY}px`;
        });

        document.addEventListener('mouseup', () => {
            if (isDragging) {
                isDragging = false;
                objeto.style.cursor = 'grab';

                console.log(`Objeto parado em: Top ${objeto.style.top}, Left ${objeto.style.left}`);
            }
        });  