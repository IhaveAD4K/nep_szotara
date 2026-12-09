async function velemenyMentes() {
    try{
        var response = await fetch("https://reeldev.hu/api/6b127f0e7f0b3731639179/velemenyek"), {
            method: "POST",
            headers:{
                "Content-type": "application/json"
            },body: JSON.stringify({

            })
        }
        var data = await response.json();
    }
}



