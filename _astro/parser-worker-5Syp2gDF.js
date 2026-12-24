(function(){let e=new URL(`/`,self.location.origin),t=async t=>{let n=await fetch(new URL(t,e));if(!n.ok)throw Error(`Couldn't download ${t} (${n.status})`);return n};async function n({py:e,pack:n,ms:r}){e.unpackArchive(await(await t(`parser/${n.tests}`)).arrayBuffer(),`gztar`,{extractDir:`/fiwo`}),e.runPython(`import importlib; importlib.invalidate_caches(); import harness`);let i=JSON.parse(e.runPython(`harness.run()`)),a=await(await t(`parser/reference.json`)).json(),o=Math.max(i.hashes.length,a.hashes.length),s=0;for(let e=0;e<o;e++)i.hashes[e]!==a.hashes[e]&&s++;return delete i.hashes,{...i,differences:s,cases_in_python:a.cases_passed,start_ms:r}}let r=async function(){let n=performance.now(),{loadPyodide:r}=await import(
/* @vite-ignore */
new URL(`pyodide/pyodide.mjs`,e).href),[i,a]=await Promise.all([r({indexURL:new URL(`pyodide/`,e).href}),t(`parser/pack.json`).then(e=>e.json())]);return i.unpackArchive(await(await t(`parser/${a.parser}`)).arrayBuffer(),`gztar`,{extractDir:`/fiwo`}),i.runPython(`
import sys, json
sys.path.insert(0, "/fiwo/Tools")
import fiwo_parse, mark_answer, fiwo_label, fiwo_translate
def translate(text, to, picks):
    return json.dumps(fiwo_translate.to_fiwo(text, json.loads(picks)) if to == "fiwo" else fiwo_translate.to_english(text))
def ask(text, strict):
    return json.dumps([r.to_dict() for r in fiwo_parse.parse(text, strict=strict, log=False)], default=str)
def mark(answer, exercise):
    r = mark_answer.mark(answer, json.loads(exercise))
    return json.dumps({**r, "message": fiwo_label.message(r["message"])})
`),{py:i,pack:a,ask:i.globals.get(`ask`),mark:i.globals.get(`mark`),translate:i.globals.get(`translate`),ms:Math.round(performance.now()-n)}}();r.then(e=>postMessage({ready:!0,ms:e.ms}),e=>postMessage({ready:!1,error:String(e)})),onmessage=async({data:e})=>{try{let t=await r;e.test?postMessage({id:e.id,report:await n(t)}):e.exercise?postMessage({id:e.id,mark:JSON.parse(t.mark(e.answer,JSON.stringify(e.exercise)))}):`translate`in e?postMessage({id:e.id,...JSON.parse(t.translate(e.translate,e.to,JSON.stringify(e.picks??{})))}):postMessage({id:e.id,results:JSON.parse(t.ask(e.text,e.strict))})}catch(t){postMessage({id:e.id,error:String(t)})}}})();