const wonders = [
  {
    id: 1,
    name: "Vịnh Hạ Long",
    description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "images/1-vinh-ha-long.jpg",
    alt: "Các đảo đá vôi nhấp nhô trên mặt nước xanh tại Vịnh Hạ Long, Quảng Ninh",
  },
  {
    id: 2,
    name: "Hang Sơn Đoòng",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "images/2-son-doong.jpg",
    alt: "Ánh sáng chiếu vào thảm thực vật bên trong Hang Sơn Đoòng, Quảng Bình",
  },
  {
    id: 3,
    name: "Thác Bản Giốc",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "images/3-thac-ban-gioc.jpg",
    alt: "Các tầng thác nước trắng xóa đổ xuống tại Thác Bản Giốc, Cao Bằng",
  },
  {
    id: 4,
    name: "Fansipan",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    image: "images/4-fansipan.jpg",
    alt: "Biển mây bao phủ đỉnh núi Fansipan ở Lào Cai",
  },
  {
    id: 5,
    name: "Đồng bằng sông Cửu Long",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    image: "images/5-mekong.jpg",
    alt: "Cảnh sinh hoạt ghe thuyền trên sông nước tại Đồng bằng sông Cửu Long",
  },
  {
    id: 6,
    name: "Động Phong Nha",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    image: "images/6-phong-nha.jpg",
    alt: "Hệ thống thạch nhũ kỳ ảo bên trong Động Phong Nha",
  },
];

const wondersGrid = document.getElementById("wonders-grid");

function createWonderCard(wonder, index) {
  const card = document.createElement("article");
  card.className = "wonder-card";
  card.tabIndex = 0;

  const img = document.createElement("img");
  img.className = "wonder-image";
  img.src = wonder.image;
  img.alt = wonder.alt;
  img.width = 320;
  img.height = 150;
  img.decoding = "async";
  img.loading = index === 0 ? "eager" : "lazy";

  const body = document.createElement("div");
  body.className = "wonder-body";

  const title = document.createElement("h2");
  title.className = "wonder-title";
  title.textContent = `${wonder.id}.${wonder.name}`;

  const desc = document.createElement("p");
  desc.className = "wonder-description";
  desc.textContent = wonder.description;

  body.append(title, desc);
  card.append(img, body);

  return card;
}

function renderWonders() {
  const fragment = document.createDocumentFragment();
  wonders.forEach((wonder, index) => {
    fragment.appendChild(createWonderCard(wonder, index));
  });
  wondersGrid.appendChild(fragment);
}

renderWonders();