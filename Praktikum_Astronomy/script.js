$(document).ready(function () {
  const apiKey = "cmzKaTf3QixztA6dIaNIpzF7lpf4IdhZNYYR9rqF"; 

  function fetchAPOD(date) {
    $.ajax({
      url: `https://api.nasa.gov/planetary/apod`,
      method: "GET",
      data: {
        api_key: apiKey,
        date: date
      },
      success: function (data) {
        $("#title").text(data.title);
        $("#date-display").text(`Tanggal: ${data.date}`);
        $("#description").text(data.explanation);

        $("#media-container").empty();
        if (data.media_type === "image") {
          $("#media-container").append(`<img src="${data.url}" alt="APOD Image">`);
        } else if (data.media_type === "video") {
          $("#media-container").append(
            `<iframe src="${data.url}" width="640" height="360" allowfullscreen></iframe>`
          );
        }

        let copyrightText = data.copyright ? data.copyright : "NASA / Public Domain";
        $("#copyright").text(`Hak Cipta: ${copyrightText}`);
      },
      error: function (xhr, status, error) {
        console.log("Error detail:", xhr.responseText, status, error);
        alert(`Gagal mengambil data: ${xhr.status} - ${xhr.statusText}`);
      }
    });
  }

  $("#getData").click(function () {
    const date = $("#date").val();
    if (!date) {
      alert("Pilihlah tanggal terlebih dahulu!");
      return;
    }
    fetchAPOD(date);
  });

  const today = new Date().toISOString().split("T")[0];
  $("#date").val(today);
  fetchAPOD(today);
});