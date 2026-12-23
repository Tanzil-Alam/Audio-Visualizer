  const file = document.getElementById("file");
        const audio = document.getElementById("audio");
        const canvas = document.getElementById("canvas");
        const ctx = canvas.getContext("2d");
        const toggleMode = document.getElementById("toggleMode");
        const smooth = document.getElementById("smooth");

        let audioCtx;
        let analyzer;
        let data;
        let mode = "bars";

        file.onchange = () => {
            if (!file.files.length) return;
            audio.src = URL.createObjectURL(file.files[0]);
        };

        toggleMode.onclick = () => {
            if (mode === "bars") {
                mode = "mirror";
                toggleMode.textContent = "Mode: Mirror";
            } else if (mode === "mirror") {
                mode = "wave";
                toggleMode.textContent = "Mode: Wave";
            } else {
                mode = "bars";
                toggleMode.textContent = "Mode: Bars";
            }
        };

        smooth.oninput = () => {
            if (analyzer) {
                analyzer.smoothingTimeConstant = Number(smooth.value);
            }
        };

        audio.onplay = () => {
            if (!audioCtx) {
                audioCtx = new AudioContext();

                const source = audioCtx.createMediaElementSource(audio);
                analyzer = audioCtx.createAnalyser();

                source.connect(analyzer);
                analyzer.connect(audioCtx.destination);

                analyzer.fftSize = 128;
                analyzer.smoothingTimeConstant = Number(smooth.value);

                data = new Uint8Array(analyzer.frequencyBinCount);

                draw();
            }

            audioCtx.resume();
        };

        function draw() {
            analyzer.getByteFrequencyData(data);

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const barWidth = canvas.width / data.length;

            if (mode === "bars") {
                for (let i = 0; i < data.length; i++) {
                    const height = (data[i] / 255) * canvas.height;
                    ctx.fillStyle = `hsl(${215 + (i / data.length) * 35}, 85%, 45%)`;
                    ctx.fillRect(
                        i * barWidth,
                        canvas.height - height,
                        barWidth - 1,
                        height
                    );
                }
            } else if (mode === "mirror") {
                const mid = canvas.height / 2;
                for (let i = 0; i < data.length; i++) {
                    const h = (data[i] / 255) * mid;
                    ctx.fillStyle = "#1d4ed8";
                    ctx.fillRect(i * barWidth, mid - h, barWidth - 1, h * 2);
                }
            } else {
                const waveData = new Uint8Array(analyzer.fftSize);
                analyzer.getByteTimeDomainData(waveData);
                ctx.strokeStyle = "#111111";
                ctx.lineWidth = 2;
                ctx.beginPath();
                const step = canvas.width / waveData.length;
                for (let i = 0; i < waveData.length; i++) {
                    const y = (waveData[i] / 128) * (canvas.height / 2);
                    if (i === 0) ctx.moveTo(0, y);
                    else ctx.lineTo(i * step, y);
                }
                ctx.stroke();
            }

            requestAnimationFrame(draw);
        }