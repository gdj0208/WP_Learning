import React from 'react';
import Book from './Book.jsx';

function Library(props) {
    return (
        <div>
            <Book name="처음 만난 파이썬" numpage={300} />
            <Book name="처음 만난 AWS" numpage={400} />
            <Book name="처음 만난 리엑트" numpage={500} />
        </div>
    )
}
export default Library;