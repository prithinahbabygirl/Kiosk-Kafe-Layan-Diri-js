//1. Semakan Umur (Keahlian)
function semakKelayakan() {
    const umur = parseInt(document.getElementById('umur').value);
    const resultBox = document.getElementById('result-umur');

    if (isNaN(umur) || umur < 1) {
        resultBox.innerHTML = "Sila masukkan umur yang sah.";
        return;
    }

    if (umur >= 60) {
        resultBox.innerHTML = "Kategori: Warga Emas (Layak Diskaun 20%)";
    } 
    else if (umur >= 18) {
        resultBox.innerHTML = "Kategori: Dewasa";
    } 
    else { (umur<=17)
        resultBox.innerHTML = "Kategori:  Kanak-kanak Kucing(Percuma Susu)";
    }
}

   
//2. Pesanan Makanan
function kiraPesanan() {
  let pilihan = parseInt(document.getElementById("kod-menu").value);
    let kuantiti = parseInt(document.getElementById("kuantiti").value);

    
    let menuName = "";
    let harga = 0;
    

    switch (pilihan) {
    case  1:
        menuName = "Kopi Oyen";
        harga = 5;
    break;
     case 2 :
        menuName = "Kek Ikan";
        harga = 10;
    break;
    case 3 :
        menuName = "Susu Segar";
        harga = 4;

         
    } 


    jumlah = harga * kuantiti;

    document.getElementById("result-pesanan").innerHTML =
        "Pesanan anda: " + menuName + "<br>" +
        "Kuantiti: " + kuantiti + "<br>" +
        "Harga: RM" + jumlah.toFixed(2);
}
  
 
 

//3.Cetak Kupon Cabutan Bertuah
    function kiraKupon() {

        let jumlahKupon =document.getElementById('jumlah-kupon').value;
        let resultBox = document.getElementById('result-kupon');

        resultBox.innerHTML = "";

        if(isNaN(jumlahKupon) || jumlahKupon<=0) {
            resultBox.innerHTML = "Sila masukkan kupon yang betul.";
            return;

        }
            else { 
            for (let i=1; i <= jumlahKupon; i++)  {
            resultBox.innerHTML += `Kupon ke -${i}: Sah untuk Cabutan Oyen!<br>`;  
           ;
            
        }
            }}
            
