import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook } from "../../utility/addToDB";
import Book from "../Book/Book";




const ReadList = () => {
  const [readList, setReadList] = useState([]);
  const [sort, setSort] = useState('');

  const data = useLoaderData();


  useEffect(() => {
    const storedBookData = getStoredBook();
    const convertedStoredBooks = storedBookData.map((id) => parseInt(id));
    const myReadList = data.filter((book) =>
      convertedStoredBooks.includes(book.bookId)
    );
    setReadList(myReadList);
  }, []);

  // sorting the readList

  const handleSort = (type) => {

    setSort(type)

    if (type === "pages"){
      const sortedByPage =[...readList].sort((a,b)=> a.totalPages - b.totalPages);
      setReadList(sortedByPage);
    } 
    if ( type === "ratings") {

      const sortedByRating = [...readList].sort((a,b) => a.rating-b.rating);
      setReadList(sortedByRating);

    }

  }






  return (
    <div>
      <div className="dropdown">
        <div tabIndex={0} role="button" className="btn m-1 border-none">
          Sort By: {sort?sort:""}
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm border-none"
        >
          <li>
            
            <a onClick={() => handleSort("pages")}>Pages</a>
          </li>
          <li>
            
            <a onClick={() => handleSort("ratings")}>Ratings</a>
          </li>
        </ul>
      </div>

      <Tabs>
        <TabList>
          <Tab>Read Book List</Tab>
          <Tab>My Wish List</Tab>
        </TabList>

        <TabPanel>
          <h2>Book I Read {readList.length}</h2>
          {readList.map((b) => (
            <Book key={b.bookId} singleData={b}></Book>
          ))}
        </TabPanel>
        <TabPanel>
          <h2>My Wish List ...</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;
