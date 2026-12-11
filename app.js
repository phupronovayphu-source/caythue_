const services = [
 {id:1,cat:"Level",name:"Level 1 → 700",desc:"Cày cấp độ nhân vật.",price:15000,icon:"⬆️"},
 {id:2,cat:"Level",name:"Level 1 → 1500",desc:"Cày cấp độ nhân vật.",price:20000,icon:"🚀"},
 {id:3,cat:"Level",name:"Level 1 → MAX",desc:"Cày cấp độ lên tối đa.",price:25000,icon:"👑"},
 {id:4,cat:"Beli",name:"Cày Beli",desc:"Nhận Beli theo số lượng thỏa thuận.",price:null,icon:"💰"},
 {id:5,cat:"Fragments",name:"Cày Fragments",desc:"Tích lũy Fragments theo yêu cầu.",price:null,icon:"💎"},
 {id:6,cat:"Mastery",name:"Mastery trái / kiếm / súng",desc:"Tăng thông thạo theo mục tiêu.",price:null,icon:"⚔️"},
 {id:7,cat:"Raid",name:"Raid thường",desc:"Hỗ trợ hoàn thành raid.",price:null,icon:"🔥"},
 {id:8,cat:"Raid",name:"Thức tỉnh trái",desc:"Hỗ trợ thức tỉnh kỹ năng trái.",price:null,icon:"🌟"},
 {id:9,cat:"Race",name:"Race V2 / V3 / V4",desc:"Hỗ trợ nhiệm vụ nâng tộc.",price:null,icon:"🌀"},
 {id:10,cat:"Haki",name:"Haki / Aura / Instinct",desc:"Hỗ trợ các mục tiêu Haki.",price:null,icon:"🔮"},
 {id:11,cat:"Boss",name:"Boss & kiếm",desc:"Hỗ trợ săn boss và vật phẩm.",price:null,icon:"🗡️"},
 {id:12,cat:"Khác",name:"Dịch vụ theo yêu cầu",desc:"Trao đổi mục tiêu trước khi xác nhận.",price:null,icon:"🎯"}
];
const cats=["Tất cả",...new Set(services.map(s=>s.cat))];let active="Tất cả";
const $=id=>document.getElementById(id);
const money=n=>n==null?"Liên hệ":n.toLocaleString("vi-VN")+"đ";
function render(){
 $("filters").innerHTML=cats.map(c=>`<button class="filter ${active===c?'active':''}" data-cat="${c}">${c}</button>`).join("");
 $("services").innerHTML=services.filter(s=>active==="Tất cả"||s.cat===active).map(s=>`<article class="service"><span class="emoji">${s.icon}</span><h3>${s.name}</h3><p>${s.desc}</p><div class="service-bottom"><span class="price">${money(s.price)}</span><button class="small-btn" data-order="${s.id}">Đặt dịch vụ →</button></div></article>`).join("");
 document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{active=b.dataset.cat;render()});
 document.querySelectorAll("[data-order]").forEach(b=>b.onclick=()=>orderForm(+b.dataset.order));
}
function openModal(html){$("modalContent").innerHTML=html;$("modal").classList.add("show")}
function closeModal(){$("modal").classList.remove("show")}
$("closeModal").onclick=closeModal;$("modal").onclick=e=>{if(e.target===$("modal"))closeModal()};
function orderForm(id){
 const s=services.find(x=>x.id===id);
 openModal(`<div class="eyebrow">GỬI YÊU CẦU</div><h2>${s.name}</h2><p class="muted">Giá hiện tại: <b class="price">${money(s.price)}</b></p>
 <form id="orderForm"><div class="field"><label>Tên Roblox (không phải mật khẩu)</label><input name="roblox" required maxlength="30" placeholder="Nhập tên hiển thị Roblox"></div>
 <div class="field"><label>Thông tin yêu cầu</label><textarea name="detail" placeholder="Mục tiêu, ghi chú hoặc thời gian mong muốn"></textarea></div>
 <div class="field"><label>Liên hệ (tùy chọn)</label><input name="contact" placeholder="Tên Discord hoặc phương thức liên hệ"></div>
 <button class="primary wide" type="submit">Gửi yêu cầu</button></form>
 <div class="notice">Không nhập mật khẩu, mã xác minh hoặc thông tin đăng nhập Roblox. Giá “Liên hệ” cần được shop xác nhận trước khi đặt.</div>`);
 $("orderForm").onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);if(s.price===null&&!f.get("detail").trim()){alert("Vui lòng ghi rõ mục tiêu để shop báo giá.");return}
 const order={code:"CT-"+Math.random().toString(10).slice(2,8),service:s.name,price:s.price,roblox:f.get("roblox"),detail:f.get("detail"),contact:f.get("contact"),status:"Chờ xác nhận",created:new Date().toLocaleString("vi-VN")};
 const list=JSON.parse(localStorage.getItem("ct_orders")||"[]");list.unshift(order);localStorage.setItem("ct_orders",JSON.stringify(list));
 openModal(`<div class="eyebrow">ĐÃ GHI NHẬN TRÊN THIẾT BỊ</div><h2>Yêu cầu đã tạo!</h2><p class="muted">Mã đơn của bạn:</p><h2 class="price">${order.code}</h2><p class="muted">Hãy lưu mã đơn để tra cứu. Đây là bản mẫu lưu trên trình duyệt, chưa gửi đơn đến máy chủ.</p><button class="primary wide" id="doneBtn">Đóng</button>`);$("doneBtn").onclick=closeModal;
 };
}
$("trackBtn").onclick=()=>{const code=$("trackCode").value.trim().toUpperCase();const list=JSON.parse(localStorage.getItem("ct_orders")||"[]");const o=list.find(x=>x.code===code);$("trackResult").innerHTML=o?`<b>${o.service}</b><br>Mã: ${o.code}<br>Roblox: ${escapeHtml(o.roblox)}<br>Giá: ${money(o.price)}<br>Trạng thái: <span class="status">${o.status}</span><br><small>${o.created}</small>`:"Không tìm thấy đơn trên trình duyệt này.";};
function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("loginBtn").onclick=()=>openModal(`<div class="eyebrow">KHU VỰC TÀI KHOẢN</div><h2>Tài khoản khách hàng</h2><p class="muted">Bản demo hiện chưa kết nối hệ thống đăng nhập trực tuyến.</p><div class="notice">Khi triển khai thật, hãy kết nối Supabase Auth để tạo đăng nhập an toàn. Không dùng mật khẩu Roblox làm mật khẩu shop.</div><button class="primary wide" id="adminDemo">Xem quản lý đơn demo</button>`),document.addEventListener("click",e=>{if(e.target.id==="adminDemo")adminPanel()});
function adminPanel(){const list=JSON.parse(localStorage.getItem("ct_orders")||"[]");openModal(`<div class="eyebrow">QUẢN TRỊ DEMO</div><h2>Đơn hàng trên thiết bị</h2><div class="notice">Chỉ là bảng xem thử lưu cục bộ, chưa có bảo mật quản trị hoặc đồng bộ nhiều thiết bị.</div><div class="admin-list">${list.length?list.map(o=>`<div><b>${escapeHtml(o.code)}</b> · ${escapeHtml(o.service)}<br>${escapeHtml(o.roblox)} · ${money(o.price)}<br><span class="status">${escapeHtml(o.status)}</span></div>`).join(""):"Chưa có đơn hàng."}</div><button class="outline wide" id="backBtn">Đóng</button>`);$("backBtn").onclick=closeModal}
render();