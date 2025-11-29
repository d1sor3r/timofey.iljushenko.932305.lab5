const newsBlock = document.getElementById("newsBlock");
const newsTemplate = document.getElementById("newsTemplate");
const postModal = document.getElementById("postModal");

const newsData = {
  0: {
    id: 0,
    title: "Новость 1",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae voluptatum suscipit sed delectus facere veritatis autem quisquam unde nam doloribus?",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet asperiores aut nihil! Corporis debitis labore fugiat id, eligendi ratione veritatis!\nLorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam hic, ipsa, ullam, cupiditate eveniet at voluptate corrupti commodi nobis ratione voluptatem! Vel animi totam cupiditate doloribus ad ab exercitationem officia eveniet impedit? Deleniti quasi nisi consectetur perspiciatis quibusdam nostrum, enim perferendis nam, magni molestias recusandae id libero vitae, repudiandae praesentium.",
  },
  1: {
    id: 1,
    title: "Новость 2",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae voluptatum suscipit sed delectus facere veritatis autem quisquam unde nam doloribus?",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. A alias.\nLorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam hic, ipsa, ullam, cupiditate eveniet at voluptate corrupti commodi nobis ratione voluptatem! Vel animi totam cupiditate doloribus ad ab exercitationem officia eveniet impedit? Deleniti quasi nisi consectetur perspiciatis quibusdam nostrum, enim perferendis nam, magni molestias recusandae id libero vitae, repudiandae praesentium.",
  },
  2: {
    id: 2,
    title: "Новость 3",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae voluptatum suscipit sed delectus facere veritatis autem quisquam unde nam doloribus?",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. A alias 2.\nLorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam hic, ipsa, ullam, cupiditate eveniet at voluptate corrupti commodi nobis ratione voluptatem! Vel animi totam cupiditate doloribus ad ab exercitationem officia eveniet impedit? Deleniti quasi nisi consectetur perspiciatis quibusdam nostrum, enim perferendis nam, magni molestias recusandae id libero vitae, repudiandae praesentium.",
  },
};

for (let item of Object.values(newsData)) {
  let clone = newsTemplate.content.cloneNode(true);
  clone.querySelector(".newsTitle").textContent = item.title;
  clone.querySelector(".newsDesc").textContent = item.desc;
  clone.querySelector(".actionBtn").onclick = () => {
    showNewsModal(item.id);
  };
  newsBlock.appendChild(clone);
}

function showNewsModal(newsId) {
  postModal.querySelector(".modalHeader").textContent = newsData[newsId].title;
  postModal.querySelector(".modalText").textContent =
    `${newsData[newsId].title}: ${newsData[newsId].content}`;
  postModal.classList.add("active");
}

postModal.onclick = () => {
  postModal.classList.remove("active");
};