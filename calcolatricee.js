let scelta;

while (scelta !== "0") {
    scelta = prompt(
        "CALCOLATRICE\n" +
        "1 - Addizione\n" +
        "2 - Sottrazione\n" +
        "3 - Moltiplicazione\n" +
        "4 - Divisione\n" +
        "0 - Esci\n\n" +
        "Scegli un'opzione:"
    );

    if (scelta === "0") {
        alert("Programma terminato");
        break;
    }

    let a = Number(prompt("Inserisci il primo numero:"));
    let b = Number(prompt("Inserisci il secondo numero:"));
    let risultato;

    if (scelta === "1") {
        risultato = a + b;
    } else if (scelta === "2") {
        risultato = a - b;
    } else if (scelta === "3") {
        risultato = a * b;
    } else if (scelta === "4") {
        if (b === 0) {
            alert("Errore: divisione per zero");
            continue;
        }
        risultato = a / b;
    } else {
        alert("Scelta non valida");
        continue;
    }

    alert("Risultato: " + risultato);
}
