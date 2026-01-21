const params = new URLSearchParams(window.location.search);
const photoId = params.get("id");

if (photoId) {
  const cloudName = "duo1jqvqf";
  const baseURL = `https://res.cloudinary.com/${cloudName}/image/upload/`;

  const imageURL = `${baseURL}${photoId}.jpg`;

  document.getElementById("photo").src = imageURL;
  document.getElementById("downloadBtn").href = imageURL;
}
