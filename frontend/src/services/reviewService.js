import axios from "axios";

const API = "http://localhost:5000/api/reviews";

export const createReview = (data) => axios.post(API, data);
