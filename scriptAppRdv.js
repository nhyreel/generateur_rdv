
document.addEventListener("DOMContentLoaded", function () {
    const formulaire = document.querySelector("#formRDV"); // ton formulaire

    formulaire.addEventListener("submit", async function (event) {
        event.preventDefault(); // empêche le rechargement

        // 1️⃣ Récupérer les données du formulaire
        const nom = document.querySelector("#nomUser").value;
        const prenom = document.querySelector("#prenomUser").value;
        const langue = document.querySelector("#selectLangue").value;
        const typeRdv = document.querySelector("#selectTypeRdv").value;
        const intervenant = document.querySelector("#selectIntervenant").value;
        const dateRdv = document.querySelector("#dateDuRdv").value;
        const heureRdv = document.querySelector("#heureDuRdv").value;

        try {
            // 2️⃣ URL du template PDF sur Google Drive (lien direct)
            const templateUrl = "https://drive.google.com/uc?export=download&id=1nLGttOYyVHb7X3NGnn6KDO7pkdogmtw4"; 
            
            // 3️⃣ Charger le PDF depuis Google Drive
            const existingPdfBytes = await fetch(templateUrl).then(res => res.arrayBuffer());
            const pdfDoc = await PDFLib.PDFDocument.load(existingPdfBytes);

            // 4️⃣ Sélectionner la première page
            const page = pdfDoc.getPage(0);

            // 5️⃣ Définir la police Times Roman (proche de Times New Roman)
            const font = await pdfDoc.embedFont(PDFLib.StandardFonts.TimesRoman);

            // 6️⃣ Injecter les données dans le PDF (x, y à ajuster selon ton template)
            page.drawText(prenom + " " + nom, { x: 120, y: 500, size: 12, font: font });
            page.drawText(dateRdv + " à " + heureRdv, { x: 120, y: 480, size: 12, font: font });
            page.drawText(intervenant, { x: 120, y: 460, size: 12, font: font });
            page.drawText(typeRdv, { x: 120, y: 440, size: 12, font: font });
            page.drawText(langue, { x: 120, y: 420, size: 12, font: font });

            // 7️⃣ Générer le PDF final et le télécharger
            const pdfBytes = await pdfDoc.save();
            const blob = new Blob([pdfBytes], { type: "application/pdf" });
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = "rendez-vous.pdf";
            link.click();

        } catch (error) {
            console.error("Erreur lors de la génération du PDF :", error);
            alert("Impossible de charger le PDF template. Vérifie le lien Google Drive.");
        }
    });
});