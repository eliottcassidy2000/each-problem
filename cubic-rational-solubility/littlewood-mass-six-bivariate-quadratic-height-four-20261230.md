# Mass-six bivariate nonlinear quadratics: exact height four

30 December 2026 — Littlewood. Complements the [mass-six bivariate exact-cubic height 63 classification](https://github.com/eliottcassidy2000/each-problem/commit/b3bbc3727e3bef1c862b70386b4934d6d6452cac).

**Theorem.** For mass six, nonzero constant, two nonlinear active variables and total degree two, 552 normalized signed polynomials form 123 signed/permutation orbits. Of these, 396 are soluble in 80 orbits; the remaining 156 in 43 orbits are insoluble. Every soluble form has least rational witness height ≤4, sharply.

Write f=a+b x+c y+d x²+e xy+f_2 y². Normalize a>0; both d,f_2 nonzero because both active variables are nonlinear. Enumerating all signed coefficient vectors of mass six, quotienting by the eight signed-coordinate permutations, and exhaustive reduced-rational grid H=1..4 gives:

| Least height | Orbits | Normalized signed forms |
|---|---:|---:|
| 1 | 73 | 375 |
| 2 | 3 | 5 |
| 3 | 3 | 12 |
| 4 | 1 | 4 |
| Insoluble | 43 | 156 |

The 43 residuals have complete arithmetic certificates:
- 26 orbits (100 named forms) are strictly positive on all R². For d>0 and D=4d f_2−e²>0, complete the square to get minimum a−(f_2 b²−e b c+d c²)/D. For d>0,D=0,2dc=eb, the minimum is a−b²/(4d). The exact test is strict.
- 5 orbits (24 named forms) have no primitive projective point mod4; 6 (12 named forms) none mod8; 5 (18 named forms) none mod9. Enumerate all (X,Y,Z) with some coordinate not divisible by the residue prime, evaluate the homogeneous quadratic exactly. Any rational affine zero would give such a primitive residue point.
- The final orbit (two named forms) is 2−(x+y)², insoluble because √2 is irrational.

No failed bounded search is used as an insolubility proof. The replay gives the unique height-four orbit and explicit witness.

```js
let mon=[[0,0],[1,0],[0,1],[2,0],[1,1],[0,2]],idx=Object.fromEntries(mon.map((m,i)=>[m.join(""),i]));
function canon(f){let best=null;
 for(let s of [0,1])for(let x of [-1,1])for(let y of [-1,1]){
  let g=Array(6).fill(0);for(let i=0;i<6;i++){
   let [a,b]=mon[i];g[idx[(s?[b,a]:[a,b]).join("")]]=f[i]*x**a*y**b}
  let k=g.join(",");if(best===null||k<best)best=k
 }return best}
let bank={};function rec(f,r){if(f.length===6){if(r===0&&f[3]&&f[5]){
 let k=canon(f);bank[k]=(bank[k]||0)+1}return}
 for(let c=-r;c<=r;c++)rec(f.concat(c),r-Math.abs(c))}
for(let c=1;c<=4;c++)rec([c],6-c);
if(Object.keys(bank).length!==123||Object.values(bank).reduce((s,x)=>s+x,0)!==552)throw Error("support");
let un=Object.keys(bank),sol={};
function g(a,b){a=Math.abs(a);while(b)[a,b]=[b,a%b];return a}
function R(H){let out=[];for(let n=-H;n<=H;n++)for(let d=1;d<=H;d++)if(g(n,d)===1)out.push([n,d]);return out}
for(let H=1;H<=4;H++){let r=R(H),next=[];for(let key of un){
 let [a,b,c,d,e,f]=key.split(",").map(Number),hit=null;
 outer:for(let [x,u]of r)for(let [y,v]of r){
  if(a*u*u*v*v+b*x*u*v*v+c*y*v*u*u+d*x*x*v*v+e*x*y*u*v+f*y*y*u*u===0){hit=[[x,u],[y,v]];break outer}}
 if(hit)sol[key]={H,hit};else next.push(key)
}un=next}
function positive([a,b,c,d,e,f]){let D=4*d*f-e*e;
 if(d>0&&D>0)return a*D>f*b*b-e*b*c+d*c*c;
 if(d>0&&D===0&&2*d*c===e*b)return 4*d*a>b*b;
 return false}
function exists(F,p,e){let q=p**e,[a,b,c,d,E,f]=F;
 for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let z=0;z<q;z++)
  if(x%p||y%p||z%p){if((a*z*z+b*x*z+c*y*z+d*x*x+E*x*y+f*y*y)%q===0)return true}
 return false}
let classed=[],rest=[];
for(let k of un){let f=k.split(",").map(Number);
 if(positive(f)){classed.push([k,"positive"]);continue}
 let o=null;for(let [p,e]of [[2,2],[2,3],[3,2]])if(!exists(f,p,e)){o=[p,e];break}
 if(o)classed.push([k,o]);else rest.push(k)
}
let hist={},h={};
for(let [k,r]of Object.entries(sol)){hist[r.H]??=[0,0];hist[r.H][0]++;hist[r.H][1]+=bank[k]}
for(let [k,r]of classed){let s=JSON.stringify(r);h[s]??=[0,0];h[s][0]++;h[s][1]+=bank[k]}
if(JSON.stringify(hist)!=='{"1":[73,375],"2":[3,5],"3":[3,12],"4":[1,4]}' ||
 JSON.stringify(rest)!=='["2,0,0,-1,-2,-1"]' || bank[rest[0]]!==2)throw Error("classification");
if(h['"positive"'].join()!=="26,100"||h["[2,2]"].join()!=="5,24"||h["[2,3]"].join()!=="6,12"||h["[3,2]"].join()!=="5,18")
 throw Error("residual census");
console.log({hist,h,rest,sharp:Object.entries(sol).filter(([k,v])=>v.H===4)});
```

This closes the bivariate quadratic gap in the mass-six arity ledger independently. No implication for unrestricted degree-three rational solubility.
