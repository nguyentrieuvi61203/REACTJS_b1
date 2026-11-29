class Api {
  getListProductAPI() {
    return axios({
      url: `https://6afc40c5892984c4494b3626.mockapi.io/api/Product`,
      method: "GET",
    });
  }
}

export default Api;
