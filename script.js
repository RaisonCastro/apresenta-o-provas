document.addEventListener('DOMContentLoaded', () => {
    const step1 = document.getElementById('step-1');
    const step15 = document.getElementById('step-1-5'); // New Step
    const step2 = document.getElementById('step-2');
    const audio1 = document.getElementById('audio1');
    const captionsDisplay = document.getElementById('captions-display');
    const step3 = document.getElementById('step-3');
    const video2 = document.getElementById('video2');
    const step4 = document.getElementById('step-4');
    const timerFill2 = document.getElementById('timer-bar-fill-2');
    const stepEnd = document.getElementById('step-end');

    // --- Embedded VTT Content for Video 1 (Plantão 36h) ---
    const video1VTTContent = `WEBVTT

00:00.000 --> 00:09.000
O Raison, o Joab não apareceu aí hoje?

00:09.000 --> 00:18.000
Nossa, o Raison, o Pedro apareceu?

00:18.000 --> 00:20.000
Então a noite é ele que vai?

00:20.000 --> 00:22.000
Isso é foda, viu?

00:22.000 --> 00:26.000
Tem que ser bem feito esse negócio aí, porque dá a maior confusão que dá.

00:27.000 --> 00:33.000
O problema que o Joab trocou com você é esquecendo o detalhe, né?

00:33.000 --> 00:38.000
Que ele tem umas coisas do pai, da mãe, pra resolver durante o dia.

00:38.000 --> 00:43.000
Por isso que ele já pegou a noite e não pode trabalhar de dia.

00:43.000 --> 00:45.000
Agora não sei.

00:45.000 --> 00:52.000
Agora tem que ver se ele vai hoje à noite pra resolver isso, né?

00:52.000 --> 00:57.000
e resolver o negócio por causo, do folguista também né.

01:08.000 --> 01:11.000
Não, eu sei, Raison, mas eu tenho que ver.

01:11.000 --> 01:17.000
Se ele falar que vai à noite aí, o Pedro que vai à noite aí fazer a foda dele né.

01:17.000 --> 01:20.000
Eu entendi, eu entendi já!

01:23.000 --> 01:26.000
Não, Raison, não consegui falar com ele.

01:26.000 --> 01:32.000
Raison, você consegue dobrar aí ou quer vir embora?

01:32.000 --> 01:36.000
Não conseguiu resolver o problema lá ainda.

01:36.000 --> 01:39.000
Tá, eu vou avisar o Freitas lá.

01:39.000 --> 01:45.000
Aí amanhã você vai embora cedo ou você vai querer continuar até seis horas da noite?

01:45.000 --> 01:47.000
Freitas lá.

01:47.000 --> 01:51.000
Ele vai amanhã cedo aí.`;

    // --- Embedded VTT Content for Video 1.5 (Cristiano Posto) ---
    const video15VTTContent = `WEBVTT

00:00.000 --> 00:07.000
Espera aí que eu tô tentando achar aqui. Calma aí um pouco.

00:07.000 --> 00:16.000
Fica aí, eu vou pegar o murilo lá. Eu vou buscar o murilo lá.

00:16.000 --> 00:21.000
Também não fui embora pra casa, tô dobrando o plantão aqui.

00:21.000 --> 00:27.000
Não, pra mim, ficou na minha cabeça que era o joabe, né?

00:27.000 --> 00:35.000
Porque essa troca maluca que vocês fazem aí, embananou tudo a cabeça.

00:35.000 --> 00:41.000
Nossa, né? Não é que ninguém sabe, entendeu? o Raison..

00:43.000 --> 00:49.000
Pode ficar tranquilo que eu tô levando o Paulo aí.

00:49.000 --> 00:56.000
Aí, depois é o Paulo que vai assumir aí, beleza?

00:57.000 --> 01:00.000
Vai, depois vai dar um jeito de alinhar tudo.

01:00.000 --> 01:04.000
Aí você vai voltar de manhã e o joabe é à noite.

01:04.000 --> 01:07.000
Aí vai ficar tudo redondo, tudo certinho.`;


    // --- Embedded VTT Content for Audio (Aviso Colega) ---
    const audioVTTContent = `WEBVTT

00:00.000 --> 00:10.320
Oi Raisson, bom dia, tudo bem cara? Bom descanso aí pra você, é só pra deixar você me avisar

00:10.320 --> 00:20.560
aí, né? Mas você já tem noção, né? O bicho tá, esse ano saiu daqui dando pulo de 500 m de altura,

00:20.560 --> 00:28.440
cara. Porque ele disse, porque ele viu que nós chegamos aqui, você tava, daí você cruzou com a

00:28.440 --> 00:36.320
gente ali, mano, de dizer ele ir embora. E daí, como a gente chegou aqui com os donos, com o pessoal

00:36.320 --> 00:46.640
tudo aqui, nossa senhora, ele tá louco da vida aqui, soltando até fumaça, entendeu? Aí falou assim que se

00:46.640 --> 00:53.520
você não viesse trabalhar hoje à noite, que ele ia ver com o Freitas se ele conseguia dar uma

00:53.520 --> 01:03.920
outra causa pra você, entendeu? Mas tal coisa, né, Raisson? Tem uma que fala, fala demais, fala da boca

01:03.920 --> 01:12.080
pra fora também, porque se fosse assim, se fosse assim, nossa senhora, toda empresa ia pegar e ia sair

01:12.880 --> 01:24.360
demitindo os outros, né? Já pensou? Mas tô falando pra você, mas assim, só pra você ficar ligeiro com

01:24.360 --> 01:32.160
ele, por causa desse negócio aqui, eles tão errado, porque você tá certo que era pra você ir embora

01:32.160 --> 01:38.400
às seis, não sei se era às seis horas ou às sete horas, o horário seu, não sei se você tá fazendo das seis às seis ou das sete

01:39.120 --> 01:45.160
horas, já tinha dado o horário seu, já era pra tal outra pessoa aqui pra trocar com você, que você não tem

01:45.160 --> 01:55.840
culpa, né? E... e paciência, cara, você não tem culpa de nada, mas, né, você sabe que os tipos de

01:55.840 --> 02:02.400
pessoa que a gente tá lidando aí, tão mandando uma mensagem aí, mais pra te desejar descanso, mas pra

02:02.880 --> 02:08.720
você também você ficar meio ligeiro com ele aí, pra ver se ele não fica tentando armar qualquer

02:08.720 --> 02:15.720
coisa pra você aí, desses dias pra frente aqui, por causa dele tá cabreiro com isso aqui, beleza?

02:15.720 --> 02:18.760
Não? Tudo de bom aí, bom descanso pra você ficar com Deus.`;

    // Helper to switch steps
    function switchStep(current, next) {
        current.classList.remove('active');
        current.classList.add('hidden');

        setTimeout(() => {
            current.style.display = 'none';
            next.style.display = 'flex';
            void next.offsetWidth;
            next.classList.remove('hidden');
            next.classList.add('active');
        }, 500);
    }

    // --- Step 1: Video 1 (Video.js) ---
    const player1 = videojs('video1');

    player1.ready(function () {
        const vttBlob = new Blob([video1VTTContent], { type: 'text/vtt' });
        const vttUrl = URL.createObjectURL(vttBlob);

        player1.addRemoteTextTrack({
            kind: 'subtitles',
            src: vttUrl,
            srclang: 'pt',
            label: 'Português',
            default: true
        }, false);

        setTimeout(() => {
            const tracks = player1.remoteTextTracks();
            for (let i = 0; i < tracks.length; i++) {
                if (tracks[i].kind === 'subtitles') {
                    tracks[i].mode = 'showing';
                }
            }
        }, 500);

        player1.play().catch(e => console.log("Autoplay blocked"));
    });

    player1.on('ended', () => {
        switchStep(step1, step15);
        startVideo15Step();
    });

    // --- Step 1.5: Video Cristiano Posto (Video.js) ---
    function startVideo15Step() {
        // Initialize Video.js for the second video only when needed or pre-init?
        // Better to init immediately but play now.
        // Since it's in the DOM, we can init it.
        const player15 = videojs('video1-5');

        player15.ready(function () {
            const vttBlob = new Blob([video15VTTContent], { type: 'text/vtt' });
            const vttUrl = URL.createObjectURL(vttBlob);

            player15.addRemoteTextTrack({
                kind: 'subtitles',
                src: vttUrl,
                srclang: 'pt',
                label: 'Português',
                default: true
            }, false);

            setTimeout(() => {
                const tracks = player15.remoteTextTracks();
                for (let i = 0; i < tracks.length; i++) {
                    if (tracks[i].kind === 'subtitles') {
                        tracks[i].mode = 'showing';
                    }
                }
            }, 500);

            player15.play();
        });

        player15.on('ended', () => {
            switchStep(step15, step2);
            startAudioStep();
        });
    }


    // --- Step 2: Audio + Subtitles ---
    function startAudioStep() {
        setTimeout(() => {
            audio1.play();
            setupEmbeddedSubtitles(audio1, audioVTTContent);
        }, 600);
    }

    audio1.addEventListener('ended', () => {
        switchStep(step2, step3);
        startVideo2Step();
    });

    function setupEmbeddedSubtitles(audioElement, vttText) {
        const cues = parseVTT(vttText);
        audioElement.addEventListener('timeupdate', () => {
            const currentTime = audioElement.currentTime;
            const activeCue = cues.find(cue => currentTime >= cue.start && currentTime <= cue.end);
            captionsDisplay.textContent = activeCue ? activeCue.text : '';
        });
    }

    function parseVTT(vttText) {
        const lines = vttText.split('\n');
        const cues = [];
        let currentCue = null;
        const timeRegex = /(\d{2}:\d{2}(?:\.\d{3})?) --> (\d{2}:\d{2}(?:\.\d{3})?)/;

        for (let line of lines) {
            line = line.trim();
            if (line === "WEBVTT" || line === "") continue;

            const match = timeRegex.exec(line);
            if (match) {
                if (currentCue) cues.push(currentCue);
                currentCue = {
                    start: parseTime(match[1]),
                    end: parseTime(match[2]),
                    text: ''
                };
            } else if (currentCue) {
                currentCue.text += (currentCue.text ? ' ' : '') + line;
            }
        }
        if (currentCue) cues.push(currentCue);
        return cues;
    }

    function parseTime(timeString) {
        const parts = timeString.split(':');
        let seconds = 0;
        if (parts.length === 3) {
            seconds = parseInt(parts[0]) * 3600 + parseInt(parts[1]) * 60 + parseFloat(parts[2]);
        } else if (parts.length === 2) {
            seconds = parseInt(parts[0]) * 60 + parseFloat(parts[1]);
        }
        return seconds;
    }


    // --- Step 3: Video 2 (Full Duration) ---
    function startVideo2Step() {
        setTimeout(() => {
            video2.play();
            video2.loop = false;

            video2.addEventListener('ended', () => {
                switchStep(step3, step4);
                startImageStep();
            }, { once: true });

        }, 600);
    }

    // --- Step 4: Image (10s) ---
    function startImageStep() {
        setTimeout(() => {
            timerFill2.style.transition = 'width 10s linear';
            timerFill2.style.width = '100%';

            setTimeout(() => {
                switchStep(step4, stepEnd);
            }, 10000); // 10 seconds
        }, 600);
    }

});
