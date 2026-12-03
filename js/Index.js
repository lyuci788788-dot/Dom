AOS.init({
  duration: 800,
  once: true
});

const elResult = document.querySelector(".result");
const elList = document.querySelector(".list");
const elselect = document.querySelector(".select")
const elForm = document.querySelector(".form")
const elBookmark = document.querySelector(".bookmark-List")


elResult.textContent = films.length;
let ganers = []
let Bookmark = JSON.parse(localStorage.getItem("Bookmark")) || []

elselect.setAttribute("class", "text-red-800 bg-[#1c0001] border-1 border-red-800 px-10 py-1.5 rounded-2xl items-center")

function renderMovies(moves) {
 moves.forEach((Item, index) => {
    //Creat element 
    const newCard = document.createElement("div")
    const newImage = document.createElement("img")
    const innerBox = document.createElement("div")
    const newTitle = document.createElement("h1")
    const newText = document.createElement("p")
    const newBtn = document.createElement("button")

    //set atribute
    newImage.setAttribute("src", Item.poster)
    newCard.setAttribute("class", "bg-red-900 rounded-2xl shadow-md shadow-red-500")
    newCard.setAttribute("data-aos", "fade-up")
    newCard.setAttribute("data-aos-delay", index * 150)
    newCard.style.background = 'linear-gradient(4deg, #db0007, #6d1013, black, black)'
    newImage.setAttribute("class", "rounded-t-2xl w-full h-[400px]")
    innerBox.setAttribute("class", "p-4")
    newTitle.setAttribute("class", "text-2xl font-bold text-black mb-6")
    newText.setAttribute("class", "text-[16px] font-semibold text-black mb-3")
    newBtn.setAttribute("class", "bth mt-10 bookmark-btn")


    //ganers
    const ganerList = document.createElement("ul")

    Item.genres.forEach((ganer) => {
      const nevli = document.createElement("li")
      nevli.textContent = ganer
      if (!ganers.includes(ganer)) {
        ganers.push(ganer)
      }
      ganerList.appendChild(nevli)
      ganerList.setAttribute("class", "flex gap-2 items-center")
    })

    //text content
    newTitle.textContent = Item.title.length > 15 ? Item.title.slice(0, 15) + "..." : Item.title
    newText.textContent = Item.overview.slice(0, 70) + "..."
    newBtn.textContent = "Bookmark"


    //dataset

    newBtn.dataset.bookarkBtn = Item.id

    //appenChild
    innerBox.appendChild(newTitle)
    innerBox.appendChild(newText)
    innerBox.appendChild(ganerList)
    innerBox.appendChild(newBtn)
    newCard.appendChild(newImage)
    newCard.appendChild(innerBox)
    elList.appendChild(newCard)
  })
}

renderMovies(films)

//render ganers

ganers.forEach((ganer) => {
  const option = document.createElement("option")

  option.textContent = ganer
  elselect.appendChild(option)

})

elForm.addEventListener("submit", function (event) {
  event.preventDefault()

  const selectValue = elselect.value

  let foundMovies = []

  films.forEach((movie) => {
    if (movie.genres.includes(selectValue)) {
      foundMovies.push(movie);
    }
  })
  elList.innerHTML = null
  renderMovies(foundMovies)
})

//bookmark

elList.addEventListener("click", function (event) {

  if (event.target.matches(".bookmark-btn")) {
    const foundDataset = event.target.dataset.bookarkBtn
    const foundMove = films.find((film) => film.id === foundDataset);

    Bookmark.push(foundMove)
    elBookmark.innerHTML = null
    localStorage.setItem("Bookmark", JSON.stringify(Bookmark))
    renderBookmark(Bookmark)
  };

})

function renderBookmark(list) {


  list.forEach((booked) => {
    const newDiv = document.createElement("div")
    const newH4 = document.createElement("h4")
    const newBtn = document.createElement("button")


    newH4.textContent = booked.title
    newBtn.textContent = "Delete"
    newBtn.dataset.deleteId = booked.id
    newBtn.dataset.deleteBtn = booked.id
    newDiv.setAttribute("class", "flex items-center justify-between pb-2")
    newH4.setAttribute("class", "text-red-700")
    newBtn.setAttribute("class", "text-red-500 bg-[#1c0001] bth-danger")

    newDiv.appendChild(newH4)
    newDiv.appendChild(newBtn)
    elBookmark.appendChild(newDiv)
  })
}

renderBookmark(Bookmark)

//delet

elBookmark.addEventListener("click", function (event) {
  if (event.target.matches(".bth-danger")) {
    const foundDataset = event.target.dataset.deleteBtn;
    const foundIndex = Bookmark.findIndex((item) => item.id === foundDataset);

    if (foundIndex !== -1) {
      Bookmark.splice(foundIndex, 1);
    }

    elBookmark.innerHTML = null;
    localStorage.setItem("Bookmark", JSON.stringify(Bookmark));
    renderBookmark(Bookmark);
  }
});