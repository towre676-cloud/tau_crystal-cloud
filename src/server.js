import express from "express";
const app = express();
app.use(express.json({ limit: "2mb" }));

// Health
app.get("/healthz", (_req,res)=>res.json({ok:true}));

// TODO: add OAuth; for now accept a static test token
app.use((req,res,next)=>{
  const auth=req.headers.authorization||"";
  if (process.env.DEMO_TOKEN && auth===`Bearer ${process.env.DEMO_TOKEN}`) return next();
  return res.status(401).json({error:"unauthorized"});
});

// Accept a manifest
app.post("/v1/receipts",(req,res)=>{
  const { manifest } = req.body||{};
  if (!manifest) return res.status(400).json({error:"manifest required"});
  // TODO: validate schema; store in DB; return id
  return res.json({ id:"demo-"+Date.now(), ok:true });
});

const port=process.env.PORT||8080;
app.listen(port, ()=>console.log("tau-crystal-cloud listening on",port));
