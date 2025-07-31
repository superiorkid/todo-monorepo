import ky from 'ky';

const http = ky.create({ prefixUrl: 'http://localhost:8000/api' });

export default http;
