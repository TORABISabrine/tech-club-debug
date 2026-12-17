const joinButton = document.querySelector("#join-button");
const message = document.querySelector("#message");

joinButton.addEventListener("click", () => {
  message.textContent = "Super ! Les inscriptions seront bientôt ouvertes.";
});
