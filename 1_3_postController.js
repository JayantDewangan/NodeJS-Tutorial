// Exporting using ES module Syntax : exporting and importing using ES module syntax : for this go to package.json and add : "type": "module"

const post = [
    {id:1, title: 'Post One'},
    {id:2, title: 'Post Two'}
];

// export const getPost = () => post;
// OR :
const getPost = () => post
// export { getPost }

export const getPostLength = () => post.length; // this will export getPostLength ans below we are exporting getPost as default.

// exporting default : 
export default getPost