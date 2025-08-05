
import React from "react";
import Comment from "./Comment";

const Comments = [
    {
        name : "gdj0208",
        comment : "1빠"
    },
    {
        name : "tomato",
        comment : "2빠"
    },
    {
        name : "banana",
        comment : "3빠"
    },
];

function CommentList(Props) {
    return (
        <div>
            {Comments.map((comment) => {
                return (<Comment name = {comment.name} comment = {comment.comment}/>)
            })}
        </div>
    )
}
export default CommentList;