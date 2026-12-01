const API = "/api/v1/products";
const LOW_STOCK_THRESHOLD = 10;
let products = [];
let reportProducts = [];
let stockChart = null;
let categoryChart = null;
let productModal;

const $ = id => document.getElementById(id);
const money = value => new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:2}).format(Number(value || 0));
const number = value => new Intl.NumberFormat("en-IN").format(Number(value || 0));

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function showAlert(message, type="success") {
  $("alertArea").innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">${escapeHtml(message)}<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
}
async function apiRequest(url, options={}) {
  const response = await fetch(url, {...options, headers:{"Content-Type":"application/json",...(options.headers||{})}});
  if (response.status === 204) { if (!response.ok) throw new Error("Request failed"); return null; }
  const raw = await response.text(); let data = null;
  if (raw) { try { data = JSON.parse(raw); } catch { data = raw; } }
  if (!response.ok) throw new Error(data?.error || data?.message || `Request failed (${response.status})`);
  return data;
}
function stockStatus(qty) {
  if (Number(qty) <= 0) return '<span class="stock-badge out"><i class="bi bi-circle-fill"></i> Out of stock</span>';
  if (Number(qty) < LOW_STOCK_THRESHOLD) return '<span class="stock-badge low"><i class="bi bi-circle-fill"></i> Low stock</span>';
  return '<span class="stock-badge ok"><i class="bi bi-circle-fill"></i> In stock</span>';
}
function productNameCell(p) {
  return `<div class="product-cell"><span class="product-thumb"><i class="bi bi-box-seam"></i></span><span><b>${escapeHtml(p.productName)}</b><small>Product #${p.productId}</small></span></div>`;
}
function productRows(list, includeId=true, actions=true) {
  if (!list.length) return `<tr><td colspan="${(includeId?1:0)+5+(actions?1:0)}" class="empty-state">No products found.</td></tr>`;
  return list.map(p => `<tr>${includeId?`<td class="text-muted">#${p.productId}</td>`:""}<td>${productNameCell(p)}</td><td>${escapeHtml(p.category)}</td><td>${money(p.price)}</td><td><b class="text-dark">${number(p.quantity)}</b></td><td>${stockStatus(p.quantity)}</td>${actions?`<td class="text-end text-nowrap"><button class="table-action" title="Edit product" onclick="editProduct(${p.productId})"><i class="bi bi-pencil"></i></button><button class="table-action" title="Delete product" onclick="deleteProduct(${p.productId})"><i class="bi bi-trash3"></i></button></td>`:""}</tr>`).join("");
}
function renderAll() {
  renderMetrics();
  renderDashboardTables();
  renderProductsPage();
  renderInventory();
  renderCharts();
  updateCategoryFilter();
}
function renderMetrics() {
  const units = products.reduce((sum,p)=>sum+Number(p.quantity||0),0);
  const value = products.reduce((sum,p)=>sum+Number(p.price||0)*Number(p.quantity||0),0);
  const low = products.filter(p=>Number(p.quantity)<LOW_STOCK_THRESHOLD).length;
  $("metricProducts").textContent = number(products.length);
  $("metricUnits").textContent = number(units);
  $("metricValue").textContent = money(value);
  $("metricLow").textContent = number(low);
  $("inventoryUnits").textContent = number(units);
  $("inventoryLow").textContent = number(low);
  $("inventoryOut").textContent = number(products.filter(p=>Number(p.quantity)<=0).length);
}
function renderDashboardTables() {
  const low = products.filter(p=>Number(p.quantity)<LOW_STOCK_THRESHOLD).sort((a,b)=>a.quantity-b.quantity).slice(0,6);
  $("lowStockTable").innerHTML = low.length ? low.map(p=>`<tr><td>${productNameCell(p)}</td><td>${escapeHtml(p.category)}</td><td>${money(p.price)}</td><td><b>${number(p.quantity)}</b></td><td>${stockStatus(p.quantity)}</td><td class="text-end"><button class="table-action" onclick="editProduct(${p.productId})" title="Update stock"><i class="bi bi-pencil"></i></button></td></tr>`).join("") : `<tr><td colspan="6" class="empty-state"><i class="bi bi-check-circle text-success me-1"></i> No low-stock products. Great work!</td></tr>`;
}
function getFilteredProducts() {
  const query = $("searchInput").value.trim().toLowerCase();
  const category = $("categoryFilter").value;
  const stock = $("stockFilter").value;
  return products.filter(p=>{
    const matchesText = !query || p.productName.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
    const matchesCategory = !category || p.category.toLowerCase() === category.toLowerCase();
    const qty = Number(p.quantity);
    const matchesStock = !stock || (stock==="low" && qty>0 && qty<LOW_STOCK_THRESHOLD) || (stock==="available" && qty>=LOW_STOCK_THRESHOLD) || (stock==="out" && qty<=0);
    return matchesText && matchesCategory && matchesStock;
  });
}
function renderProductsPage() {
  const list = getFilteredProducts();
  $("productsTable").innerHTML = productRows(list, true, true);
  $("productsResultCount").textContent = `${list.length} of ${products.length} products`;
}
function renderInventory() {
  const list = [...products].sort((a,b)=>Number(a.quantity)-Number(b.quantity));
  $("inventoryTable").innerHTML = list.length ? list.map(p=>`<tr><td>${productNameCell(p)}</td><td>${escapeHtml(p.category)}</td><td>${money(p.price)}</td><td><b>${number(p.quantity)}</b></td><td>${stockStatus(p.quantity)}</td><td class="text-end"><button class="btn btn-sm btn-outline-primary" onclick="editProduct(${p.productId})"><i class="bi bi-pencil me-1"></i> Update</button></td></tr>`).join("") : `<tr><td colspan="6" class="empty-state">No inventory records yet.</td></tr>`;
}
function updateCategoryFilter() {
  const current = $("categoryFilter").value;
  const cats = [...new Set(products.map(p=>p.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  $("categoryFilter").innerHTML = `<option value="">All categories</option>` + cats.map(c=>`<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
  $("categoryFilter").value = cats.includes(current) ? current : "";
}
function renderCharts() {
  if (!window.Chart) return;
  const top = [...products].sort((a,b)=>Number(b.quantity)-Number(a.quantity)).slice(0,8);
  const colors = ["#5578e8","#20a779","#f0a34b","#9068d9","#e36f82","#55b8c8","#8290a5","#c6a04a"];
  if (stockChart) stockChart.destroy();
  stockChart = new Chart($("stockChart"), {type:"bar",data:{labels:top.map(p=>p.productName.length>14?p.productName.slice(0,13)+"…":p.productName),datasets:[{label:"Units",data:top.map(p=>p.quantity),backgroundColor:"#6484e9",borderRadius:6,maxBarThickness:34}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{color:"#8b95a7",font:{size:10}}},y:{beginAtZero:true,grid:{color:"#eef1f6"},ticks:{color:"#8b95a7",precision:0}}}}});
  const counts = {};
  products.forEach(p=>counts[p.category]=(counts[p.category]||0)+1);
  const labels = Object.keys(counts);
  if (categoryChart) categoryChart.destroy();
  categoryChart = new Chart($("categoryChart"), {type:"doughnut",data:{labels,datasets:[{data:labels.map(k=>counts[k]),backgroundColor:colors,borderWidth:0,hoverOffset:5}]},options:{responsive:true,maintainAspectRatio:false,cutout:"70%",plugins:{legend:{display:false}}}});
  $("categoryLegend").innerHTML = labels.length ? labels.map((l,i)=>`<span><i class="legend-dot" style="background:${colors[i%colors.length]}"></i>${escapeHtml(l)} (${counts[l]})</span>`).join("") : `<span class="text-muted">No category data yet</span>`;
}
async function refreshData() {
  try { products = await apiRequest(API) || []; renderAll(); }
  catch(error) { showAlert(`Unable to load products: ${error.message}`, "danger"); }
}
function navigate(page) {
  document.querySelectorAll(".page-section").forEach(el=>el.classList.toggle("active",el.id===`page-${page}`));
  document.querySelectorAll(".side-nav .nav-link").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
  const titles = {dashboard:["OVERVIEW","Dashboard"],products:["CATALOGUE","Products"],inventory:["STOCK CONTROL","Inventory"],reports:["INSIGHTS","Reports & Analytics"]};
  $("pageEyebrow").textContent=titles[page][0]; $("pageTitle").textContent=titles[page][1];
  $("sidebar").classList.remove("open");
}
function openAddModal() {
  $("productForm").reset(); $("productId").value=""; $("modalTitle").textContent="Add new product"; $("saveButton").textContent="Save product";
  productModal.show();
}
async function editProduct(id) {
  try {
    const p = await apiRequest(`${API}/${id}`);
    $("productId").value=p.productId; $("productName").value=p.productName; $("category").value=p.category; $("price").value=p.price; $("quantity").value=p.quantity;
    $("modalTitle").textContent="Edit product"; $("saveButton").textContent="Update product"; productModal.show();
  } catch(error) { showAlert(error.message,"danger"); }
}
async function deleteProduct(id) {
  const p = products.find(x=>Number(x.productId)===Number(id));
  if (!confirm(`Delete "${p?.productName || "this product"}"? This cannot be undone.`)) return;
  try { await apiRequest(`${API}/${id}`,{method:"DELETE"}); showAlert("Product deleted successfully."); await refreshData(); }
  catch(error) { showAlert(error.message,"danger"); }
}
function exportCSV(list, filename) {
  if (!list.length) { showAlert("There are no products to export.","warning"); return; }
  const rows=[["Product ID","Product Name","Category","Price (INR)","Quantity","Stock Status"],...list.map(p=>[p.productId,p.productName,p.category,p.price,p.quantity,Number(p.quantity)<=0?"Out of stock":Number(p.quantity)<LOW_STOCK_THRESHOLD?"Low stock":"In stock"])];
  const csv=rows.map(row=>row.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\r\n");
  const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"}); const url=URL.createObjectURL(blob);
  const a=document.createElement("a"); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url);
}
async function runReport(url,title,subtitle) {
  try { reportProducts=await apiRequest(url)||[]; $("reportTitle").textContent=title; $("reportSubtitle").textContent=subtitle; $("reportsTable").innerHTML=productRows(reportProducts,true,false); navigate("reports"); }
  catch(error) { showAlert(error.message,"danger"); }
}

document.addEventListener("DOMContentLoaded",()=>{
  productModal = new bootstrap.Modal($("productModal"));
  $("todayLabel").textContent=new Intl.DateTimeFormat("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"}).format(new Date());
  document.querySelectorAll("[data-page]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();navigate(el.dataset.page);}));
  $("menuToggle").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
  $("topAddButton").addEventListener("click",openAddModal); $("productsAddButton").addEventListener("click",openAddModal);
  $("refreshButton").addEventListener("click",refreshData);
  $("searchInput").addEventListener("input",renderProductsPage); $("categoryFilter").addEventListener("change",renderProductsPage); $("stockFilter").addEventListener("change",renderProductsPage);
  $("clearFilters").addEventListener("click",()=>{$("searchInput").value="";$("categoryFilter").value="";$("stockFilter").value="";renderProductsPage();});
  $("exportProducts").addEventListener("click",()=>exportCSV(getFilteredProducts(),"product-catalogue.csv"));
  $("inventoryExport").addEventListener("click",()=>exportCSV(products,"inventory-register.csv"));
  $("reportsExport").addEventListener("click",()=>exportCSV(reportProducts.length?reportProducts:products,"product-report.csv"));
  $("allProductsReport").addEventListener("click",()=>{reportProducts=products;$("reportTitle").textContent="All products";$("reportSubtitle").textContent=`${products.length} product records`; $("reportsTable").innerHTML=productRows(products,true,false);});
  $("priceReport").addEventListener("submit",e=>{e.preventDefault();const minPrice=$("minPrice").value;runReport(`${API}/reports/price?${new URLSearchParams({minPrice})}`,"Minimum price report",`Products priced at or above ${money(minPrice)}`);});
  $("categoryReport").addEventListener("submit",e=>{e.preventDefault();const category=$("reportCategory").value.trim();runReport(`${API}/reports/category?${new URLSearchParams({category})}`,"Category report",`Products in ${category}`);});
  $("topStockReport").addEventListener("submit",e=>{e.preventDefault();const limit=$("limit").value;runReport(`${API}/reports/top-stock?${new URLSearchParams({limit})}`,"Top stock report",`Top ${limit} products by quantity`);});
  $("productForm").addEventListener("submit",async e=>{
    e.preventDefault();
    const id=$("productId").value;
    const product={productName:$("productName").value.trim(),category:$("category").value.trim(),price:Number($("price").value),quantity:Number($("quantity").value)};
    if(!product.productName||!product.category||!Number.isFinite(product.price)||product.price<=0||!Number.isInteger(product.quantity)||product.quantity<0){showAlert("Enter valid details. Price must be greater than zero and quantity cannot be negative.","warning");return;}
    try { await apiRequest(id?`${API}/${id}`:API,{method:id?"PUT":"POST",body:JSON.stringify(product)});productModal.hide();showAlert(id?"Product updated successfully.":"Product added successfully.");await refreshData(); }
    catch(error){showAlert(error.message,"danger");}
  });
  refreshData();
});
