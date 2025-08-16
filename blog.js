fetch("https://docs.google.com/spreadsheets/d/e/2PACX-1vTa5_bGEN9bs3zQ2MjiJCKEaGxOfP4UG3Ywc4HdifMQR-X-VCu4CK6jP-zHd60xT1uV5CvK9W3Xu7DI/pub?output=csv")
  .then(response => response.text())
  .then(csvText => {
    Papa.parse(csvText, {
      header: true,
      skipEmptyLines: true,
      complete: function(result) {
        const reversed = result.data.reverse();
        let html = "";

        reversed.forEach(row => {
          html += `
            <div class="blog-post libre-franklin">
              <p>${row.text}</p>
              ${row.img ? `<img class="blog-post-image" src="${row.img}" alt="">` : ""}
              <p class="blog-post-date">${row.date}</p>
            </div>
          `;
        });

        document.getElementById("main").innerHTML = html;
      }
    });
  });
