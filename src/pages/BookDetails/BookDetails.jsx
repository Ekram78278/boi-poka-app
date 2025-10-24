import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../utility/addToDB";
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookId);
  console.log(singleBook);


    const handleMarkAsRead = id => {
        addToStoredDB(id)
        MySwal.fire({
  title: "Good job!",
  text: "You clicked the button!",
  icon: "success"
});

    }

  return (
    <div className="md:w-[1440px] md:h-[1030px] mx-auto">
      <div className="bg-gray-200 w-[573px] h-[711px]">
        <img
          src={singleBook.image}
          className="w-[425px] h-[614px] p-8"
          alt=""
        />
      </div>
      <h5>{singleBook.bookName}</h5>
      <button onClick={() => handleMarkAsRead(id)}   className="btn border-none transition duration-300 transform hover:scale-105 m-2">Read</button>
      <button className="rounded-[8px] bg-[#50B1C9] text-white m-2 px-4 py-2 hover:bg-[#45A4B7] hover:scale-105 cursor-pointer transition duration-300 transform">
        WishList
      </button>
    </div>
  );
};

export default BookDetails;
