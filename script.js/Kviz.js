var szavakLista = [
    "house", "tree", "river", "book", "window", "garden", "mountain", "friend", "music", "city",
    "run", "jump", "write", "listen", "build", "travel", "climb", "laugh", "dance", "think",
    "happy", "small", "bright", "quiet", "heavy", "young", "cold", "strange", "brave", "clever",
    "quickly", "slowly", "always", "never", "often", "quietly", "carefully", "happily", "together", "suddenly"
];

const eredmenyModal = new bootstrap.Modal('.eredmenyModal', {

})

$(".ujJatek").on("click", () => {
    ujJatek();
});

$(".ellenorzes").on("click", () => {
    ellenorzes();
});

// drag and drop
$(document).on("dragstart", ".szo", function (e) {
    e.originalEvent.dataTransfer.setData("text/plain", $(this).data("index"));
});

$(document).on("dragover", ".zonaTartalom", function (e) {
    e.preventDefault();
});

$(document).on("drop", ".zonaTartalom", function (e) {
    e.preventDefault();
    var index = e.originalEvent.dataTransfer.getData("text/plain");
    $(this).append($(".szo[data-index='" + index + "']"));
});

async function ujJatek() {
    $(".zonaTartalom").empty();

    var lista = szavakLista.slice();
    var db = 0;

    try {
        while (db < 5) {
            var szo = lista.splice(Math.floor(Math.random() * lista.length), 1)[0];

            var response = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + szo);
            var data = await response.json();

            if (Array.isArray(data)) {
                var szofajok = [];
                for (let i = 0; i < data[0].meanings.length; i++) {
                    szofajok.push(data[0].meanings[i].partOfSpeech);
                }

                $(".szavak").append(`
                    <span class="szo badge fs-5 p-3" draggable="true" data-index="${db}" data-szofajok="${szofajok.join(",")}">${szo}</span>
                `);
                db++;
            }
        }
    } catch (error) {
        $(".szavak").html("Nem sikerült betölteni a szavakat!");
    }
}

function ellenorzes() {
    if ($(".szavak .szo").length > 0) {
        $(".eredmenySzoveg").text("Húzd be mind az 5 szót valamelyik mezőbe!");
        eredmenyModal.show();
        return;
    }

    var pont = 0;

    $(".szo").each(function () {
        var szofajok = $(this).data("szofajok").split(",");
        var valasz = $(this).parent().data("szofaj");

        $(this).removeClass("bg-success bg-danger");
        if (szofajok.includes(valasz)) {
            pont++;
            $(this).addClass("bg-success");
        } else {
            $(this).addClass("bg-danger");
        }
    });

    $(".eredmenySzoveg").text(pont + " / 5 helyes válasz!");
    eredmenyModal.show();
}

ujJatek();