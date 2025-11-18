const metadata = {
  resolution: "1024 × 640",
  size: "2.4 MB",
  color: "sRGB"
};
const metaRows = document.querySelectorAll(".metadata p strong");
const metadataNode = document.querySelector(".metadata");
if (metadataNode) {
  metadataNode.innerHTML = `
    <p><strong>Resolution:</strong> ${metadata.resolution}</p>
    <p><strong>File Size:</strong> ${metadata.size}</p>
    <p><strong>Color Space:</strong> ${metadata.color}</p>
  `;
}
