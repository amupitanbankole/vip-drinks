(() => {
  const $ = (s) => document.querySelector(s);
  const config = window.VIP_SUPABASE_CONFIG;
  const setup = $("#setup"), login = $("#login"), dashboard = $("#dashboard");
  if (!config?.url || !config?.anonKey || !window.supabase) { setup.hidden = false; return; }
  const db = window.supabase.createClient(config.url, config.anonKey);
  let rows = [];
  const show = (view) => { setup.hidden = view !== setup; login.hidden = view !== login; dashboard.hidden = view !== dashboard; };
  const status = (msg, error=false) => { $("#status").textContent = msg; $("#status").style.color = error ? "#a33" : "#54724a"; };
  const esc = (s="") => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  async function refresh() {
    const {data,error}=await db.from("products").select("*").order("sort_order").order("name");
    if(error) throw error; rows=data||[]; draw();
  }
  function draw() {
    const q=$("#filter").value.toLowerCase();
    const list=rows.filter(p => (p.name+" "+p.category).toLowerCase().includes(q));
    $("#products").innerHTML=list.length ? list.map(p=>`<tr><td><strong>${esc(p.name)}</strong><small>${esc(p.carton_quantity)} bottles per carton</small></td><td>${esc(p.category)}</td><td>₦${Number(p.carton_price).toLocaleString("en-NG")}</td><td>${p.is_published?"Published":"Hidden"}</td><td><div class="actions"><button data-edit="${p.id}">Edit</button><button class="secondary" data-toggle="${p.id}">${p.is_published?"Hide":"Publish"}</button><button class="secondary" data-delete="${p.id}">Delete</button></div></td></tr>`).join("") : '<tr><td class="empty" colspan="5">No products found.</td></tr>';
  }
  function openEditor(p={}) {
    const f=$("#product-form"); f.reset();
    for(const key of ["id","name","category","carton_quantity","carton_price","image_url","description","source_note","seo_title","seo_description"]) f.elements[key].value=p[key]??"";
    f.elements.verify_price.checked=!!p.verify_price; f.elements.is_published.checked=p.is_published!==false;
    $("#form-title").textContent=p.id?"Edit product":"Add product"; $("#image-file").value="";
    $("#editor").showModal();
  }
  $("#login-form").addEventListener("submit",async e=>{e.preventDefault();const f=e.currentTarget;const {error}=await db.auth.signInWithPassword({email:f.email.value,password:f.password.value});if(error)$("#login-error").textContent=error.message;else await boot();});
  $("#signout").onclick=async()=>{await db.auth.signOut();show(login);};
  $("#add-product").onclick=()=>openEditor();
  $("#filter").oninput=draw;
  $("#close-editor").onclick=$("#cancel-editor").onclick=()=>$("#editor").close();
  $("#product-form").addEventListener("submit",async e=>{
    e.preventDefault();const f=e.currentTarget, fd=new FormData(f), id=fd.get("id");
    const record={name:fd.get("name").trim(),category:fd.get("category").trim(),carton_quantity:fd.get("carton_quantity").trim(),carton_price:Number(fd.get("carton_price")),image_url:fd.get("image_url")||null,description:fd.get("description")||"",source_note:fd.get("source_note")||null,seo_title:fd.get("seo_title")||null,seo_description:fd.get("seo_description")||null,verify_price:f.elements.verify_price.checked,is_published:f.elements.is_published.checked,updated_at:new Date().toISOString()};
    const file=$("#image-file").files[0];
    try {
      if(file){if(file.size>5*1024*1024)throw new Error("Image must be 5 MB or smaller.");const ext=file.name.split(".").pop().toLowerCase();const path=`${crypto.randomUUID()}.${ext}`;const {error}=await db.storage.from("vip-product-images").upload(path,file,{upsert:false,contentType:file.type});if(error)throw error;record.image_url=db.storage.from("vip-product-images").getPublicUrl(path).data.publicUrl;}
      const result=id?await db.from("products").update(record).eq("id",id):await db.from("products").insert(record);
      if(result.error)throw result.error;$("#editor").close();await refresh();status("Product saved. The public catalogue will update from Supabase.");
    } catch(err){status(err.message,true);}
  });
  $("#products").addEventListener("click",async e=>{
    const b=e.target.closest("button");if(!b)return;
    try {
      if(b.dataset.edit)openEditor(rows.find(p=>p.id===b.dataset.edit));
      if(b.dataset.toggle){const p=rows.find(x=>x.id===b.dataset.toggle);const {error}=await db.from("products").update({is_published:!p.is_published}).eq("id",p.id);if(error)throw error;await refresh();status("Publication status updated.");}
      if(b.dataset.delete&&confirm("Permanently delete this product?")){const {error}=await db.from("products").delete().eq("id",b.dataset.delete);if(error)throw error;await refresh();status("Product deleted.");}
    }catch(err){status(err.message,true);}
  });
  $("#import-products").onclick=async()=>{
    if(!Array.isArray(window.VIP_PRODUCTS)||!window.VIP_PRODUCTS.length){status("Could not load the original product list. Refresh and try again.",true);return;}
    if(!confirm("Import the existing catalogue into Supabase? Existing products with the same name will be updated."))return;
    try {
      const payload=window.VIP_PRODUCTS.map((p,i)=>({name:p.name,category:p.category,carton_quantity:String(p.carton),carton_price:p.price,description:"",image_url:p.image||null,source_note:p.sourceNote||null,verify_price:!!p.verify,is_published:true,sort_order:i}));
      const {error}=await db.from("products").upsert(payload,{onConflict:"name"});
      if(error)throw error;await refresh();status(`Imported ${payload.length} catalogue products. Add descriptions and SEO fields as needed.`);
    }catch(err){status(err.message,true);}
  };
  async function boot(){
    const {data:{session}}=await db.auth.getSession();
    if(!session){show(login);return;}
    const {data,error}=await db.from("admin_users").select("user_id").eq("user_id",session.user.id).maybeSingle();
    if(error||!data){await db.auth.signOut();show(login);$("#login-error").textContent="This account is not authorised as the VIP Drinks administrator.";return;}
    show(dashboard);try{await refresh();status("Connected. Changes are saved directly to Supabase.");}catch(err){status(err.message,true);}
  }
  db.auth.onAuthStateChange((_event)=>{if(_event==="SIGNED_OUT")show(login);});
  show(login);boot();
})();