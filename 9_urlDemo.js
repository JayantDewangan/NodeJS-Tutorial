import url from 'url';

const urlString = 'https://www.google.com/serach?q=hello+world';

// URL object : 
const urlObj = new URL(urlString);
console.log(urlObj);

// format()
console.log(url.format(urlObj));

// import.meta.url - filr URL
console.log(import.meta.url);

// fileURLTOPath()
console.log(url.fileURLToPath(import.meta.url));

// to get the query params :
console.log(urlObj.search);
const params = new URLSearchParams(urlObj.search);
console.log(params);
console.log(params.get('q'));

params.append('limit', '5');
console.log(params);

params.delete('limit');
console.log(params);