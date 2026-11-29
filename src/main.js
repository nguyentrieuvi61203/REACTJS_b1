import Api from "./api.js";
const api = new Api();

function fetchListProduct() {
  const promise = api.getListProductAPI();
  promise
    .then(function (result) {
      renderListProduct(result.data);
    })
    .catch(function (error) {
      console.log(error);
    });
}

function renderListProduct(data) {
  let content = "";
  data.forEach(function (product) {
    content += `
        <div class="col-12 col-md-6 col-lg-4">
            <div class="card cardPhone">
              <img src="./img/${product.image}" class="card-img-top" alt="..." />
              <div class="card-body">
                <div class="d-flex justify-content-between">
                  <div>
                    <h3 class="cardPhone__title">${product.name}</h3>
                    <p class="cardPhone__text">${product.description}</p>
                  </div>
                  <div>
                    <h3 class="cardPhone__title">$${product.price}</h3>
                  </div>
                </div>
                <div class="d-flex justify-content-between">
                  <div class="cardPhone__rating">
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                    <i class="fa fa-star"></i>
                  </div>
                  <div>
                    <button class="btnPhone-shadow">
                      <i class="fa fa-shopping-cart"></i> Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
        </div>
    `;
  });
  document.getElementById("productList").innerHTML = content;
}

fetchListProduct();
