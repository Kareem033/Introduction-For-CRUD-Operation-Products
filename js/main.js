let ddlcategory = document.getElementById("ddlcategory");
let category = document.getElementById("category");
let product = document.getElementById("name_product");
let quntity = document.getElementById("quntity");
let price = document.getElementById("price");
let descount = document.getElementById("descount");
let total = document.getElementById("total");
let categoryArr;
let btnStatus = "create";
let ProID;
// save Category

let stored = localStorage.getItem("Category");
if (stored != null) {
  categoryArr = JSON.parse(stored);
} else {
  categoryArr = [];
}
function save_category() {
  let objCategory = {
    category: category.value,
  };
  categoryArr.push(objCategory);
  localStorage.setItem("Category", JSON.stringify(categoryArr));
  rest_category();
  data_category();
  Table_Category();
  count_category();
}
// rest Category
function rest_category() {
  category.value = "";
}
// show Data
function data_category() {
  let item = "";
  for (let i = 0; i < categoryArr.length; i++) {
    item += `  <option value="${i}">${categoryArr[i].category}</option>`;
  }
  ddlcategory.innerHTML += item;
}
// Show Table Category
function Table_Category() {
  let Table = "";
  for (let i = 0; i < categoryArr.length; i++) {
    Table += `  <tr>
                  <td>${i + 1}</td>
                  <td>${categoryArr[i].category}</td>
                  <td>
                    <button onclick="delete_Category(${i})" class="btn btn-danger">
                      <i class="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>`;
  }
  document.getElementById("bodycate").innerHTML = Table;
}
// Delete Category
function delete_Category(id) {
  categoryArr.splice(id, 1);
  localStorage.Category = JSON.stringify(categoryArr);
  Table_Category();
  data_category();
  count_category();
}
// Count Category
function count_category() {
  document.getElementById("countCategory").innerHTML =
    `-Item Count(${categoryArr.length})`;
}
// Validation Category
function Validation_Category() {
  let valid = true;

  if (category.value == "") {
    alert("Enter Name Category.....");
    valid = false;
  } else {
    save_category();
  }
  return valid;
}
// ===================

// Get product
function total_product() {
  if (price.value != 0) {
    total.classList.replace("bg-danger", "bg-success");
    total.value = quntity.value * (price.value - descount.value);
  } else {
    total.classList.replace("bg-success", "bg-danger");
  }
}
// Save product
let productarr;
let stored_product = localStorage.getItem("Product");
if (stored_product != null) {
  productarr = JSON.parse(stored_product);
} else {
  productarr = [];
}
function save_product() {
  objProduct = {
    ddlcategory: ddlcategory.options[ddlcategory.selectedIndex].text,
    product: product.value,
    price: price.value,
    total: total.value,
    quntity: quntity.value,
    descount: descount.value,
  };
  if (btnStatus == "create") {
    productarr.push(objProduct);
  } else {
    productarr[ProID] = objProduct;
  }
  localStorage.setItem("Product", JSON.stringify(productarr));
  rest_product();
  show_table();
  count_Pro();
}
// Rest Data
function rest_product() {
  ddlcategory.options[ddlcategory.selectedIndex].text = "select Category.....";
  total.value = 0;
  quntity.value = 0;
  price.value = 0;
  descount.value = 0;
  product.value = "";
  total_product();
}
// validation product

function validation_product() {
  let valid = true;
  if (product.value == "") {
    alert("Enter Name Product....");
    valid = false;
  } else if (ddlcategory.value == "select Category.....") {
    alert("Select Category.....");
    valid = false;
  } else {
    save_product();
  }
}
// Show Table

function show_table() {
  let Table = "";
  for (let i = 0; i < productarr.length; i++) {
    Table += `  <tr>
                <td>${i + 1}</td>
                <td>${productarr[i].ddlcategory}</td>
                <td>${productarr[i].product}</td>
                <td>${productarr[i].quntity}</td>
                <td>${productarr[i].price}</td>
                <td>${productarr[i].descount}</td>
                <td>${productarr[i].total}</td>
                <td>
                  <button onclick="Edit_product(${i})" class="btn btn-info">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button onclick="delete_product(${i})" class="btn btn-danger">
                    <i class="fas fa-trash"></i>
                  </button>
                </td>
              </tr>`;
  }
  document.getElementById("tbody").innerHTML = Table;
}
// Delete Product
function delete_product(id) {
  productarr.splice(id, 1);
  localStorage.Product = JSON.stringify(productarr);
  show_table();
  count_Pro();
}
// Edit Product
function Edit_product(id) {
  ddlcategory.options[ddlcategory.selectedIndex].text =
    productarr[id].ddlcategory;
  total.value = productarr[id].total;
  quntity.value = productarr[id].quntity;
  price.value = productarr[id].price;
  descount.value = productarr[id].descount;
  product.value = productarr[id].product;
  ProID = id;
  btnStatus = "Edit";
}
// Count product
function count_Pro() {
  document.getElementById("countpro").innerHTML =
    `-TotalPro(${productarr.length})`;
}

$(document).ready(function () {
  data_category();
  count_category();
  Table_Category();
  show_table();
  count_Pro();
  $("#tablpro").DataTable();
});
