/* ===== Custom JavaScript cho Honkai Star Rail Fan Site ===== */
(function () {
  "use strict";

  /* ---------- 1. Carousel (index.html) ----------
     Không tự chạy; chỉ đổi ảnh khi người dùng bấm nút hoặc dùng phím mũi tên. */
  var carousel = document.querySelector(".carousel");
  if (carousel) {
    var slides = carousel.querySelectorAll(".slide");
    var status = carousel.querySelector(".carousel-status");
    var buttons = carousel.querySelectorAll(".carousel-btn");
    var current = 0;

    carousel.classList.add("js-carousel");

    var show = function (n) {
      current = (n + slides.length) % slides.length;
      for (var i = 0; i < slides.length; i++) {
        slides[i].classList.toggle("active", i === current);
      }
      status.textContent = "Ảnh " + (current + 1) + " / " + slides.length;
    };

    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener("click", function (e) {
        show(current + Number(e.currentTarget.getAttribute("data-dir")));
      });
    }

    carousel.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { show(current - 1); }
      if (e.key === "ArrowRight") { show(current + 1); }
    });

    show(0);
  }

  /* ---------- 2. Image viewer (characters.html, equipment.html) ----------
     Bấm vào ảnh để xem phóng to trong hộp thoại. Esc hoặc nút Đóng để thoát.
     Hộp thoại chỉ được tạo ở lần bấm đầu tiên, nên trang không chứa ảnh rỗng
     khi chưa dùng (tránh lỗi thiếu alt trong WAVE). */
  var zoomButtons = document.querySelectorAll(".zoom-btn");
  if (zoomButtons.length > 0 && typeof HTMLDialogElement === "function") {
    var dialog = null;
    var bigImg = null;
    var caption = null;
    var opener = null;

    var buildDialog = function () {
      dialog = document.createElement("dialog");
      dialog.className = "viewer";
      dialog.setAttribute("aria-labelledby", "viewer-caption");

      var closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "viewer-close";
      closeBtn.textContent = "Đóng";

      bigImg = document.createElement("img");
      bigImg.alt = "";
      caption = document.createElement("p");
      caption.id = "viewer-caption";

      dialog.appendChild(closeBtn);
      dialog.appendChild(bigImg);
      dialog.appendChild(caption);
      document.body.appendChild(dialog);

      closeBtn.addEventListener("click", function () { dialog.close(); });

      /* Bấm ra ngoài vùng ảnh cũng đóng */
      dialog.addEventListener("click", function (e) {
        if (e.target === dialog) { dialog.close(); }
      });

      /* Trả focus về ảnh vừa bấm để người dùng bàn phím không bị lạc */
      dialog.addEventListener("close", function () {
        if (opener) { opener.focus(); }
      });
    };

    for (var z = 0; z < zoomButtons.length; z++) {
      zoomButtons[z].addEventListener("click", function (e) {
        if (!dialog) { buildDialog(); }
        opener = e.currentTarget;
        var img = opener.querySelector("img");
        var fig = opener.closest("figure");
        bigImg.src = img.src;
        bigImg.alt = img.alt;
        caption.textContent = fig.querySelector("figcaption").textContent;
        dialog.showModal();
        dialog.querySelector(".viewer-close").focus();
      });
    }
  }
})();
