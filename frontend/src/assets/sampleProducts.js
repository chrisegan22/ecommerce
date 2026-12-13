import Camera from "../assets/camera.svg";
import Book from "../assets/book.svg";
import Glasses from "../assets/glasses.svg";
import Pencil from "../assets/pencil.svg";
import Marker from "../assets/marker.svg";

export const sampleProductsList = [
  {
    id: "1",
    title: "Glasses",
    alt: "Glasses",
    imageSource: Glasses,
    price: 80,
    availability: true,
    category: "Accessories",
  },
  {
    id: "2",
    title: "Pencil",
    alt: "Pencil",
    imageSource: Pencil,
    price: 2,
    availability: true,
    category: "Stationery",
  },
  {
    id: "3",
    title: "Marker",
    alt: "Marker",
    imageSource: Marker,
    price: 10,
    availability: false,
    category: "Stationery",
  },
  {
    id: "4",
    title: "Book",
    alt: "Book",
    imageSource: Book,
    price: 20,
    availability: true,
    category: "Books",
  },
  {
    id: "5",
    title: "Camera",
    alt: "Camera",
    imageSource: Camera,
    price: 500,
    availability: true,
    category: "Electronics",
  },

];
