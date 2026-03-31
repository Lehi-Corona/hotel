import { hotelData } from "../data/data.js";

const navToggle = document.querySelector("#navToggle");
const navWrapper = document.querySelector("#navWrapper");
const hotelCards = document.querySelector("#hotelCards");
const currentYear = document.querySelector("#currentYear");

function setFooterYear() {
	if (currentYear) {
		currentYear.textContent = new Date().getFullYear();
	}
}

function closeMenu() {
	document.body.classList.remove("nav-open");
	if (navToggle) {
		navToggle.setAttribute("aria-expanded", "false");
	}
}

function toggleMenu() {
	const isOpen = document.body.classList.toggle("nav-open");
	if (navToggle) {
		navToggle.setAttribute("aria-expanded", String(isOpen));
	}
}

function formatPhoneLink(phone) {
	return `tel:${phone.replace(/\D/g, "")}`;
}

function buildHotelCard(hotel) {
	const card = document.createElement("article");
	card.className = "hotelCard";

	const photo = document.createElement("img");
	photo.className = "hotelCard__image";
	photo.src = hotel.image;
	photo.alt = `${hotel.name} hotel exterior`;
	photo.width = 720;
	photo.height = 480;
	photo.loading = "lazy";
	photo.decoding = "async";

	const content = document.createElement("div");
	content.className = "hotelCard__content";

	const name = document.createElement("h2");
	name.textContent = hotel.name;

	const address = document.createElement("address");
	address.className = "hotelCard__address";

	hotel.address.forEach((line) => {
		const addressLine = document.createElement("span");
		addressLine.textContent = line;
		address.append(addressLine);
	});

	const phone = document.createElement("a");
	phone.className = "hotelCard__phone";
	phone.href = formatPhoneLink(hotel.phone);
	phone.textContent = hotel.phone;

	content.append(name, address, phone);
	card.append(photo, content);

	return card;
}

function renderHotels() {
	if (!hotelCards) {
		return;
	}

	const cardMarkup = hotelData.hotels.map(buildHotelCard);
	hotelCards.replaceChildren(...cardMarkup);
}

navToggle?.addEventListener("click", toggleMenu);

navWrapper?.addEventListener("click", (event) => {
	if (event.target === navWrapper) {
		closeMenu();
	}
});

window.addEventListener("resize", () => {
	if (window.innerWidth >= 1024) {
		closeMenu();
	}
});

setFooterYear();
renderHotels();
