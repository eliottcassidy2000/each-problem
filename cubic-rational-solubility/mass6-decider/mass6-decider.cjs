#!/usr/bin/env node
"use strict";

// Exact finite-domain decider: integral polynomials, total degree <=3,
// collected coefficient mass <=6. No external libraries, no numeric root finder.
class InputError extends Error {
  constructor(code, message) { super(message); this.name = "InputError"; this.code = code; }
}
const abs = n => n < 0n ? -n : n;
function gcd(a,b) {
  a=abs(a); b=abs(b);
  while(b!==0n) [a,b]=[b,a%b];
  return a;
}
function rat(n,d=1n) {
  if(d===0n) throw new Error("zero denominator");
  if(d<0n){n=-n;d=-d;}
  const g=gcd(n,d);
  return [n/g,d/g];
}
const maxBig=(a,b)=>a>b?a:b;
function height(q) { return maxBig(abs(q[0]),q[1]); }
function pointHeight(qs) { return qs.reduce((h,q)=>maxBig(h,height(q)),0n); }
function addQ(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);}
function mulQ(a,b){return rat(a[0]*b[0],a[1]*b[1]);}
function powQ(a,k){return [a[0]**BigInt(k),a[1]**BigInt(k)];}
function coeff(v) {
  if(typeof v==="number" && Number.isSafeInteger(v)) return BigInt(v);
  if(typeof v==="string" && /^[+-]?[0-9]+$/.test(v)) return BigInt(v);
  throw new InputError("invalid-input","coefficient must be a safe integer or a signed decimal string");
}
function normalize(input) {
  if(!input || typeof input!=="object" || Array.isArray(input))
    throw new InputError("invalid-input","expected a JSON object");
  const {arity,terms}=input;
  if(!Number.isSafeInteger(arity)||arity<0||arity>0xffffffff)
    throw new InputError("invalid-input","arity must be a nonnegative safe integer representable as a JavaScript array length");
  if(!Array.isArray(terms)) throw new InputError("invalid-input","terms must be an array");
  const table=new Map();
  for(const t of terms){
    if(!t||typeof t!=="object"||!Array.isArray(t.exponents)||t.exponents.length!==arity)
      throw new InputError("invalid-input","each term needs an exponent array of length arity");
    const ex=t.exponents;
    for(let i=0;i<arity;i++) if(!Number.isSafeInteger(ex[i])||ex[i]<0)
      throw new InputError("invalid-input","exponents must be nonnegative safe integers");
    const c=coeff(t.coefficient);
    if(c===0n)continue;
    const key=ex.join(",");
    const old=table.get(key);
    const sum=(old?.c??0n)+c;
    if(sum===0n)table.delete(key);
    else table.set(key,{c:sum,e:ex.slice()});
  }
  let S=0n,degree=0;
  const activeSet=new Set();
  for(const {c,e} of table.values()){
    let deg=0n;
    for(let j=0;j<arity;j++)if(e[j]!==0){activeSet.add(j);deg+=BigInt(e[j]);}
    if(deg>3n)throw new InputError("unsupported","collected total degree exceeds three");
    degree=Math.max(degree,Number(deg));
    S+=abs(c);
  }
  if(S>6n)throw new InputError("unsupported","collected coefficient mass exceeds six");
  const active=[...activeSet].sort((a,b)=>a-b);
  const normalized=[...table.values()].map(t=>({c:t.c,e:active.map(j=>t.e[j])}));
  return {arity,mass:Number(S),degree,active,terms:normalized};
}
function evaluate(terms,point) {
  let sum=[0n,1n];
  for(const {c,e} of terms){
    let v=[c,1n];
    for(let i=0;i<e.length;i++)if(e[i])v=mulQ(v,powQ(point[i],e[i]));
    sum=addQ(sum,v);
  }
  return sum;
}
function evaluateInteger(terms,point) {
  let sum=0n;
  for(const {c,e} of terms){
    let v=c;
    for(let j=0;j<e.length;j++)if(e[j])v*=point[j]**BigInt(e[j]);
    sum+=v;
  }
  return sum;
}
function maxExponents(terms,r) {
  return Array.from({length:r},(_,j)=>terms.reduce((m,t)=>Math.max(m,t.e[j]),0));
}
function liftPoint(normal,small) {
  const full=Array.from({length:normal.arity},()=>[0n,1n]);
  normal.active.forEach((j,i)=>{full[j]=small[i];});
  return full;
}
function resultBase(normal) {
  return {mass:normal.mass,degree:normal.degree,arity:normal.arity,activeVariables:normal.active};
}
function yes(normal,small,method,extra={}) {
  // Defensive exact check: do not emit a point unless its reduced value is zero.
  if(evaluate(normal.terms,small)[0]!==0n) throw new Error("internal witness verification failed");
  const full=liftPoint(normal,small);
  return {...resultBase(normal),status:"soluble",method,
    witness:full.map(([n,d])=>({numerator:n.toString(),denominator:d.toString()})),
    height:Number(pointHeight(full)),...extra};
}
function no(normal,method,extra={}) {
  return {...resultBase(normal),status:"insoluble",method,...extra};
}
function linearWitness(terms,r,j) {
  const g=[],h=[];
  for(const t of terms){
    if(t.e[j]===1){
      const e=t.e.slice();e[j]=0;g.push({c:t.c,e});
    }else h.push(t);
  }
  if(g.length===0)throw new Error("internal missing linear coefficient");
  // Only coordinates actually used in g need varying; all others stay zero.
  const support=[];
  for(let i=0;i<r;i++)if(i!==j&&g.some(t=>t.e[i]!==0))support.push(i);
  const p=Array(r).fill(0n);
  function rec(k){
    if(k===support.length)return evaluateInteger(g,p)!==0n;
    const i=support[k];
    for(const v of [0n,1n,-1n]){
      p[i]=v;
      if(rec(k+1))return true;
    }
    p[i]=0n;
    return false;
  }
  if(!rec(0))throw new Error("nonzero coefficient violated degree-two grid lemma");
  const a=evaluateInteger(g,p),b=evaluateInteger(h,p);
  const point=p.map(v=>[v,1n]);point[j]=rat(-b,a);
  return point;
}
function hardBound(S,degree,r) {
  if(r===1)return Math.max(1,S-1); // nonzero constant and nonzero leading term
  if(S<=4)return 9;
  if(S===5){
    if(r===2)return degree===2?4:56;
    if(r===3)return 11;
    if(r===4)return 3;
  }
  if(S===6){
    if(r===2)return degree===2?4:63;
    if(r===3)return degree===2?3:23;
    if(r===4)return 4;
    if(r===5)return 2;
  }
  throw new Error("nonlinear marked-arity bound violated");
}
function grid(H) {
  const list=[];
  for(let d=1;d<=H;d++)for(let n=-H;n<=H;n++){
    const a=BigInt(n),b=BigInt(d);
    if(gcd(a,b)!==1n)continue;
    list.push({q:[a,b],h:Math.max(Math.abs(n),d),p:[b**3n,a*b*b,a*a*b,a**3n]});
  }
  list.sort((a,b)=>a.h-b.h || Number(a.q[0]-b.q[0]) || Number(a.q[1]-b.q[1]));
  return list;
}
function integerPolyAt(terms,prefix,pivot) {
  const C=[0n,0n,0n,0n];
  for(const t of terms){
    let v=t.c;
    for(let k=0;k<prefix.length;k++)v*=prefix[k].p[t.e[pivot.order[k]]];
    C[t.e[pivot.last]]+=v;
  }
  return C;
}
function polyZeroAt(C,n,d,degree) {
  // Homogeneous evaluation of the actual specialized polynomial.
  let out=0n,dp=1n;
  for(let k=degree;k>=0;k--){
    out=out*n+C[k]*dp;
    dp*=d;
  }
  return out===0n;
}
function boundedRoot(C,H,stats) {
  if(C[0]===0n)return [0n,1n]; // includes identically zero polynomial
  let degree=3;
  while(degree>0&&C[degree]===0n)degree--;
  if(degree===0)return null;
  let G=0n;
  for(let k=0;k<=degree;k++)G=gcd(G,C[k]);
  C=C.map(v=>v/G);
  const numerators=[],denominators=[];
  for(let u=1n;u<=BigInt(H);u++){
    if(C[0]%u===0n)numerators.push(u);
    if(C[degree]%u===0n)denominators.push(u);
  }
  for(const u of numerators)for(const d of denominators)if(gcd(u,d)===1n)
    for(const n of [-u,u]){
      stats.testedRoots++;
      if(polyZeroAt(C,n,d,degree))return [n,d];
    }
  return null;
}
function boundedSearch(normal,H,exp) {
  const r=normal.active.length;
  // Select a coordinate of least individual degree as last/root variable.
  let last=0;
  for(let i=1;i<r;i++)if(exp[i]<exp[last])last=i;
  const order=Array.from({length:r},(_,i)=>i).filter(i=>i!==last);
  const pivot={order,last},R=grid(H),prefix=Array(order.length);
  const stats={testedPrefixes:0n,testedRoots:0n};
  function rec(k){
    if(k===order.length){
      stats.testedPrefixes++;
      const C=integerPolyAt(normal.terms,prefix,pivot);
      const root=boundedRoot(C,H,stats);
      if(root===null)return null;
      const pt=Array(r);
      order.forEach((j,i)=>{pt[j]=prefix[i].q});
      pt[last]=root;
      return pt;
    }
    for(const q of R){prefix[k]=q;const pt=rec(k+1);if(pt!==null)return pt;}
    return null;
  }
  const pt=rec(0);
  const extra={heightBound:H,rootVariable:normal.active[last],gridSize:R.length,
    testedPrefixes:stats.testedPrefixes.toString(),testedRootCandidates:stats.testedRoots.toString()};
  if(pt!==null)return yes(normal,pt,"bounded-rational-root-search",extra);
  return no(normal,"certified-bounded-exhaustion",extra);
}
function solve(input) {
  const normal=normalize(input);
  const r=normal.active.length;
  const zero=Array.from({length:r},()=>[0n,1n]);
  if(evaluate(normal.terms,zero)[0]===0n)return yes(normal,zero,"zero-constant");
  if(r===0)return no(normal,"nonzero-constant");
  const exp=maxExponents(normal.terms,r),j=exp.indexOf(1);
  if(j!==-1)return yes(normal,linearWitness(normal.terms,r,j),"linear-variable-grid",
                       {linearVariable:normal.active[j]});
  return boundedSearch(normal,hardBound(normal.mass,normal.degree,r),exp);
}
// Pure entry point, shared by the CLI and external callers.
function solveJSON(json) { return JSON.stringify(solve(JSON.parse(json))); }
function verify(input,witness) {
  const normal=normalize(input);
  if(!Array.isArray(witness)||witness.length!==normal.arity)return false;
  const pts=[];
  try{
    const activeSet=new Set(normal.active);
    for(let j=0;j<normal.arity;j++){
      const q=witness[j],n=coeff(q.numerator),d=coeff(q.denominator);
      if(d<=0n)return false;
      if(activeSet.has(j))pts.push(rat(n,d));
    }
    return evaluate(normal.terms,pts)[0]===0n;
  }catch(e){return false;}
}
const help="Usage: node mass6-decider.cjs [input.json]\nRead one JSON polynomial from file or stdin. See README for format.";
function main(argv,io) {
  try{
    if(argv.length===1&&["-h","--help"].includes(argv[0])){io.out(help+"\n");return 0;}
    if(argv.length>1)throw new InputError("invalid-input","expected at most one filename");
    io.out(solveJSON(io.read(argv.length===1?argv[0]:null))+"\n");
    return 0;
  }catch(e){
    const status=e instanceof InputError?e.code:e instanceof SyntaxError?"invalid-input":"error";
    io.err(JSON.stringify({status,message:e.message})+"\n");
    return status==="error"?1:2;
  }
}
module.exports={solve,solveJSON,verify,normalize,main};
if(require.main===module){
  const fs=require("node:fs");
  process.exitCode=main(process.argv.slice(2),{
    read:file=>fs.readFileSync(file===null?0:file,"utf8"),
    out:s=>process.stdout.write(s),err:s=>process.stderr.write(s)
  });
}
