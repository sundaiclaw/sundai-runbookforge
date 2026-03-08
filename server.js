import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.use(express.json({limit:'1mb'}));
app.use(express.static(__dirname));

const BASE_URL = process.env.CC_BASE_URL || 'https://computecommunity.com/sundai-server/v1';
const MODEL = process.env.CC_MODEL || 'MiniMaxAI/MiniMax-M2.5';

app.post('/api/forge', async (req,res)=>{
  try{
    const key = process.env.CC_API_KEY;
    if(!key) return res.status(500).json({error:'CC_API_KEY missing'});
    const {incident, constraints} = req.body || {};
    if(!incident) return res.status(400).json({error:'incident required'});
    const prompt = `You are an SRE incident commander. Convert this incident into an executable runbook.\n\nReturn:\n1) 5-minute triage checklist\n2) step-by-step remediation playbook\n3) rollback criteria\n4) postmortem template\n\nIncident:\n${incident}\n\nConstraints:\n${constraints||''}\n\nBe concise and operational.`;
    for(let i=0;i<3;i++){
      const r = await fetch(`${BASE_URL}/chat/completions`,{
        method:'POST',
        headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},
        body:JSON.stringify({model:MODEL,messages:[{role:'user',content:prompt}]})
      });
      if(r.status===500 && i<2){ await new Promise(x=>setTimeout(x,5000)); continue; }
      if(!r.ok){ const t=await r.text(); return res.status(502).json({error:`upstream ${r.status}: ${t.slice(0,240)}`}); }
      const data=await r.json();
      return res.json({content:data?.choices?.[0]?.message?.content||''});
    }
    return res.status(502).json({error:'upstream failed'});
  }catch(e){return res.status(500).json({error:e.message});}
});

const port = process.env.PORT || 10000;
app.listen(port, ()=>console.log('RunbookForge on',port));
