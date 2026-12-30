"use strict";
const {main,verify,solve,normalize}=require("./mass6-decider.cjs");
function assert(condition,msg){if(!condition)throw new Error(msg);}
const mk=(arity,arr)=>({arity,terms:arr.map(([coefficient,exponents])=>({coefficient,exponents}))});
const v=(n,i)=>Array.from({length:n},(_,j)=>+(i===j));
const scaleE=(e,k)=>e.map(x=>x*k);
const plusE=(a,b)=>a.map((x,i)=>x+b[i]);
const cases=[
 {name:"sharp mass6 height63",input:mk(2,[[1,[0,0]],[-2,[1,0]],[-1,[0,2]],[-1,[3,0]],[-1,[0,3]]]),status:"soluble",height:63,method:"bounded-rational-root-search"},
 {name:"everywhere-local flexless Hasse failure",input:mk(2,[[1,[0,0]],[-1,[1,0]],[-1,[0,1]],[-1,[3,0]],[-1,[1,2]],[1,[0,3]]]),status:"insoluble",bound:63,method:"certified-bounded-exhaustion"},
 {name:"Fermat fourth-power residual",input:mk(3,[[1,[0,0,0]],[1,[0,0,2]],[-1,[2,0,1]],[-2,[1,1,1]],[-1,[0,2,1]]]),status:"insoluble",bound:23,method:"certified-bounded-exhaustion"},
 {name:"sharp ternary height23",input:mk(3,[[1,[0,0,0]],[2,[0,0,2]],[-1,[0,2,1]],[-1,[1,1,1]],[1,[2,0,1]]]),status:"soluble",height:23},
 {name:"five marked variables",input:mk(5,[[1,[0,0,0,0,0]],[1,[2,0,0,0,0]],[1,[0,2,0,0,0]],[1,[0,0,2,0,0]],[1,[0,0,0,2,0]],[-1,[1,0,0,0,2]]]),status:"soluble",height:2},
 {name:"five positive squares",input:mk(5,[[1,[0,0,0,0,0]],...Array.from({length:5},(_,i)=>[1,scaleE(v(5,i),2)])]),status:"insoluble",bound:2},
 {name:"zero polynomial with arity zero",input:mk(0,[]),status:"soluble",height:0,method:"zero-constant"},
 {name:"nonzero constant",input:mk(0,[[6,[]]]),status:"insoluble",method:"nonzero-constant"},
 {name:"zero constant arbitrary arity",input:mk(256,[[1,scaleE(v(256,255),3)]]),status:"soluble",height:1,method:"zero-constant"},
 {name:"linear coefficient requires nonzero grid assignment",input:mk(3,[[1,[0,0,0]],[2,[1,2,0]],[1,[0,0,2]]]),status:"soluble",method:"linear-variable-grid"},
 {name:"many used and unused variables",input:mk(100,[[1,Array(100).fill(0)],[1,plusE(plusE(v(100,0),v(100,31)),v(100,99))],[1,plusE(plusE(v(100,2),v(100,53)),v(100,80))]]),status:"soluble",method:"linear-variable-grid"},
 {name:"duplicate cancellation including unsupported raw degree and huge coefficients",input:mk(2,[["1000000000000000000000",[10,0]],["-1000000000000000000000",[10,0]],[1,[1,0]],[-1,[0,0]]]),status:"soluble",height:1,method:"linear-variable-grid"},
 {name:"univariate rational root",input:mk(1,[[4,[2]],[-1,[0]]]),status:"soluble",height:2},
 {name:"univariate no rational root",input:mk(1,[[1,[2]],[1,[0]]]),status:"insoluble",bound:1},
 {name:"mass five sharp",input:mk(2,[[2,[0,0]],[1,[0,2]],[-1,[3,0]],[-1,[0,3]]]),status:"soluble",height:56},
 {name:"unsupported mass",input:mk(2,[[7,[0,0]]]),status:"unsupported",exit:2},
 {name:"unsupported degree",input:mk(1,[[1,[4]]]),status:"unsupported",exit:2},
 {name:"invalid coefficient",input:mk(1,[[0.5,[0]]]),status:"invalid-input",exit:2},
 {name:"invalid exponent",input:mk(1,[[1,[-1]]]),status:"invalid-input",exit:2},
 {name:"invalid dimensions",input:mk(2,[[1,[1]]]),status:"invalid-input",exit:2}
];
function check(t){
  let stdout="",stderr="",used=null;
  // Invoke exactly the function used by the CLI, including JSON decoding and
  // output/exit semantics. File versus stdin selection is exercised here.
  const code=main(t.name==="sharp mass6 height63"?["example.json"]:[],{
   read:file=>{used=file;return JSON.stringify(t.input);},
   out:s=>{stdout+=s;},err:s=>{stderr+=s;}
  });
  assert(code===(t.exit??0),t.name+" exit code "+code);
  const r=JSON.parse(code?stderr:stdout);
  assert(r.status===t.status,t.name+" status "+r.status);
  if(t.height!==undefined)assert(r.height===t.height,t.name+" height "+r.height);
  if(t.method!==undefined)assert(r.method===t.method,t.name+" method "+r.method);
  if(t.bound!==undefined)assert(r.heightBound===t.bound,t.name+" bound "+r.heightBound);
  if(r.status==="soluble"){
    assert(verify(t.input,r.witness),t.name+" exact verification");
    assert(r.witness.length===t.input.arity,t.name+" full arity");
    const active=new Set(r.activeVariables);
    for(let i=0;i<t.input.arity;i++)if(!active.has(i))assert(r.witness[i].numerator==="0",t.name+" unused coordinate");
  }
  if(r.method==="certified-bounded-exhaustion"){
    assert(BigInt(r.testedPrefixes)===BigInt(r.gridSize)**BigInt(r.activeVariables.length-1),t.name+" prefix coverage");
  }
  if(t.name==="sharp mass6 height63")assert(used==="example.json", "file argument");
  return {name:t.name,status:r.status,height:r.height,bound:r.heightBound};
}
const report=cases.map(check);
let output="",error="";
const malformed=main([],{read:()=>"{!",out:s=>output+=s,err:s=>error+=s});
assert(malformed===2&&JSON.parse(error).status==="invalid-input","malformed JSON");
assert(!output,"malformed output channel");
console.log(JSON.stringify({passed:report.length+1,tests:report},null,2));
