const message = `Hai lalaa,aku mau ngucapin makasih sama maaf ats semuanya laa.I'm still here for you aku disini nungguin kamu mau itu 1 tahun/2tahun,meskipun aku suka kamu laa tpi aku gamau ngehambat keinginan kamu,jadi lakuin sesuka kamu laa tpi kamu tau aku disini ngeliat ke arah kamu.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0; 
    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
