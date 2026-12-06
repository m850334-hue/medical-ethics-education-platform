(() => {
  const link = document.querySelector("[data-course-infographic]");
  const viewer = document.createElement("dialog");
  if (typeof viewer.showModal !== "function") return;

  viewer.className = "infographic-viewer";
  viewer.setAttribute("aria-labelledby", "course-infographic-title");
  viewer.innerHTML = `
    <div class="dialog-head">
      <strong id="course-infographic-title"></strong>
      <button class="close" type="button" autofocus>關閉</button>
    </div>
    <img class="full-image" alt="">
  `;
  const title = viewer.querySelector("strong");
  const image = viewer.querySelector("img");
  const close = viewer.querySelector("button");
  title.textContent = document.title + "｜一頁式資訊圖";
  image.alt = title.textContent;
  document.body.append(viewer);

  link.addEventListener("click", event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    image.src = link.href;
    viewer.showModal();
    viewer.scrollTop = 0;
  });
  close.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener("close", () => link.focus({ preventScroll: true }));
})();
