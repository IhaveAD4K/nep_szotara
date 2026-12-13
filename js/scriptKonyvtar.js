
async function mentes() {
        try {
            var response = await fetch("https://reeldev.hu/api/6b127f2587521749058823/nepSzotar");
            var data = await response.json();
            for (let i = 0; i < data.length; i++) {
                const szo = data[i];
                felsorolas = new Megjelenites(".accordion", szo.angolszo, szo.magyarszo, szo.ejtes, szo.szofajok, szo.szinonimak,szo.ellentetek,szo.peldak, i );
                felsorolas.mentesKonyvtarba();
            }
        } catch (error) {
            console.log(error)
        }

    }
mentes();