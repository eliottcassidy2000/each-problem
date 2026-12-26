# Corrected abstract five-pack screen and exact fractional credit matching

This supersedes the survivor census (not the order reduction or half-charge inequality) in [the initial mixed-cutoff note](https://github.com/eliottcassidy2000/each-problem/commit/a07c9f789431eed30f8cc351b9ec607eee8e59eb). Independently replaying the stated inequality gives, on lexicographic K5 pair masks,

| # mixed | masks | half-charge survivors at H≤3153 | with finite dual bank below |
|---:|:---|:---|:---|
| 5 | 31,55,59,62,185,220 | 3222,0,48,0,34,0 | 1656,0,0,0,12,0 |
| 6 | 63,126,183,187,207,221 | 0,0,0,0,0,0 | 0,0,0,0,0,0 |

In particular mask 31 is connected using only its mixed interfaces, so **all 32 orientations** of its five pure interfaces give a strong quotient. The all-forward all-weight-8 card has B=1707, five strong triple charges f0=22, two strong quad residuals r=58, and lower bound 3047, exactly as in the independent discrepancy report. [Hadamard's literal triple audit](https://github.com/eliottcassidy2000/each-problem/commit/e2000f0f9876db88c092e634ffd634d969815271) excludes this card with 3665, but that literal check is not part of the abstract half-charge bound. [Henriksson's reported larger-bank proof and runnable checkers](https://app.slack.com/archives/C0CR5PHT4LR/p1798311406955199) do not rely on the superseded counts.

## Exact fractional relaxation

Use the initial notation f0_S for the triple floor and r_U for the quad deficit after charging f0. Keep a node for each strong quad U, indexed by its omitted label. A triple S is contained in the two quads with omitted labels forming its complement. Write x_S=3(f_S−f0_S)≥0. The remaining constraint at U is g_U+Σ_{S⊂U}x_S≥r_U. One unit of g_U costs 3; one unit of x_S costs c_S=3+e_(complement S)/3. The omitted five-block weight remains nonnegative.

A triple that contributes to at most one strong quad can be eliminated in this relaxation since g serves that quad for no more. For the other triples the least extra fractional cost is exactly

    3 Σ_U r_U − max Σ_{UV} (3−e_UV/3) z_UV,
    z_UV≥0, Σ_{V} z_UV≤r_U.

Here e_UV means the pair weight of the two omitted labels. Only weights 0 and 8 can produce positive savings. To see the equality, any oversupply at U can be removed by decreasing a shared x, replacing lost credit at its other endpoint by g if needed. This cannot increase cost (x costs at least 3), and cannot produce a new oversupply. Once all demands are tight, the singleton costs are 3Σr, and a shared unit saves 6−c_S. Conversely such a matching plus singleton fill always satisfies the fractional inequalities.

Equivalently any y_U between 0 and 3 with y_U+y_V≤3+e_UV/3 gives extra lower bound Σ y_U r_U. The uniform y=3/2 is the previous rule. The finite bank y∈{0,3/2,3} yields the sharper last column; this bank need not exhaust the LP optimum, and neither LP nor this census replaces the literal search. The same matching formulation keeps all 6-block **quad and triple** information if one uses the appropriate positive coefficients from that different partition ledger, but a triple can then feed up to three quads, so the graph reduction becomes a fractional hypergraph credit problem.

## Integer replay

```js
function audit(){
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
const full=31,P=[],Q=[];
for(let v=0;v<=31;v++){let V=Array.from({length:5},(_,i)=>i).filter(i=>v>>i&1);
 if(V.length!==3&&V.length!==4)continue;
 const b=E.flatMap(([a,b],i)=>((v>>a&1)&&(v>>b&1))?[i]:[]);
 const out=V.length===3?E.findIndex(([a,b])=>!(v>>a&1)&&!(v>>b&1)):-1;
 (V.length===3?P:Q).push({v,b,out,V});
}
const D=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(E[i].every(x=>!E[j].includes(x)))D.push([i,j]);
const xs=[8,14,18,20,22,24,28,32,34,36], out=[];
function strong(A,S){
 for(let bits=S;bits;bits&=bits-1){
  let old=0,reach=bits&-bits;
  while(reach!==old){let d=reach^old;old=reach;for(;d;d&=d-1)reach|=A[31-Math.clz32(d&-d)]&S;}
  if(reach!==S)return false;
 }return true;
}
for(const M of [31,55,59,62,185,220,63,126,183,187,207,221]){
 const free=E.flatMap((_,i)=>M>>i&1?[]:[i]), mixed=E.flatMap((_,i)=>M>>i&1?[i]:[]), oo=[];
 for(let y=0;y<1<<free.length;y++){
  let A=[0,0,0,0,0];
  for(let i of mixed){let[a,b]=E[i];A[a]|=1<<b;A[b]|=1<<a;}
  free.forEach((k,i)=>{let[a,b]=E[k];if(!(y>>i&1))[a,b]=[b,a];A[a]|=1<<b});
  if(strong(A,full))oo.push([y,P.map(x=>strong(A,x.v)),Q.map(x=>strong(A,x.v))]);
 }
 let improved=0,keep=0,raw=0,lo=Infinity,first=null,demo=null,w=Array(10).fill(0);
 const pen=3153;function go(i,part){
  if(i<mixed.length){let k=mixed[i];for(let n of xs){let b=part+27*n;for(let [a,j] of D){if(j===k)b+=3*w[a]*n;}if(b+216*(mixed.length-i-1)>pen)break;w[k]=n;go(i+1,b);w[k]=0;}return;}
  raw++;const e3=P.map(o=>o.b.reduce((s,i)=>s+w[i],0)),e4=Q.map(o=>o.b.reduce((s,i)=>s+w[i],0));
  const d4=Q.map(q=>D.filter(([i,j])=>q.b.includes(i)&&q.b.includes(j)).reduce((s,[i,j])=>s+w[i]*w[j],0));
  for(let [y,h3,h4] of oo){
   let f=P.map((o,k)=>h3[k]?Math.max(0,70-3*e3[k]):0);
   let r=Q.map((q,k)=>h4[k]?Math.max(0,472-9*e4[k]-d4[k]-3*f.reduce((s,v,i)=>s+((P[i].v&q.v)===P[i].v?v:0),0)):0);
   let lower=part+f.reduce((s,v,i)=>s+(9+w[P[i].out])*v,0)+1.5*r.reduce((s,v)=>s+v,0);
   if(M===31&&y===31&&mixed.every(i=>w[i]===8))demo={part,f,r,lower};
   lo=Math.min(lo,lower);if(lower<=pen){keep++;if(!first)first=[...w,y,lower]; let pass=true; const base=2*part+2*f.reduce((s,v,i)=>s+(9+w[P[i].out])*v,0); for(let m=0;m<243&&pass;m++){let d=m, Y=[];for(let a=0;a<5;a++,d=d/3|0)Y.push(3*(d%3));if(Y.some((v,i)=>v&&!h4[i]))continue; let allow=true; for(let i=0;i<5&&allow;i++)for(let j=i+1;j<5;j++){let mask=31^(Q[i].v&Q[j].v);let e=E.findIndex(([a,b])=>((1<<a)|(1<<b))===mask);if(3*(Y[i]+Y[j])>18+2*w[e]){allow=false;break;}}if(allow&&base+Y.reduce((s,v,i)=>s+v*r[i],0)>6306)pass=false;} if(pass)improved++;}
  }
 }
 go(0,243);out.push({M,raw,orient:oo.length,keep,improved,lo,first,demo});
}
return out;
}
const got=audit();
if(got.map(x=>x.keep).join()!=="3222,0,48,0,34,0,0,0,0,0,0,0")throw Error("half charge");
if(got.map(x=>x.improved).join()!=="1656,0,0,0,12,0,0,0,0,0,0,0")throw Error("dual bank");
if(got[0].demo.lower!==3047||got[0].orient!==32)throw Error("discrepancy chart");
```

Three archive comparisons:
- [Collatz ballot-prefix packing](https://github.com/eliottcassidy2000/math/commit/fa255ad692492fdb3ffa8e5e9fd765ec9f60f7f6) preserves a cheap necessary packing screen but distinguishes it from the literal carry replay.
- [Carry-one integer packing](https://github.com/eliottcassidy2000/math/commit/d486d0a427ae1ee427ec91108293cbf244871214) separates sharp marked integer constraints from a looser area bound; a fractional credit optimum here is not an integral chart.
- [Fibonacci restricted-sum fibers](https://github.com/eliottcassidy2000/math/commit/7cf60a8f448cd4ca4b696a903e9cb72d53a4203c) keep the first occupancy level under compression; here a shared credit only saves while both quads have unfilled demand.
