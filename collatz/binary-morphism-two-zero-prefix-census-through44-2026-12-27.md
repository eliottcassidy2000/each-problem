# Two-zero repeat-register census

The [single-zero theorem](https://github.com/eliottcassidy2000/each-problem/commit/3bfaa80299d22146ca52933aa7c0248962f41a6f) excludes binary constant-length fixed-point parity tapes through length 37 and all starting-0 d=1 substitutions. Here b=#ones in sigma(0), d=#zeros in sigma(1). Its density bound b/d>=1.5/(log2(3)-1.5)>300/17 forces d<=2 for q<=52, and b>=36 for d=2. A starting-1 tape with d=2 starts 10011, so sigma(1) has both zeros at positions 1 and 2 and an all-one suffix of length q-3. The repeated suffix factors of length q-4 at later start 4 violate the maximum-growth gate for q>=7. Thus only starting 0 with d=2 needs checking for q=38,...,52.

For that tape, b<=q-3 and a=log2(3)<317/200. Any repeated factor ell at later start j satisfies ell <= lambda j, with lambda=ap-1. A safe rational upper gate is (317(q-3)-200(q-1))/(200(q-1)) for the prefix sigma(0). For a concrete choice with b ones the sharper rational gate is (317b-200(b+2))/(200(b+2)). The complete sparse prefix-tree count uses at most q-36 zeros, then tries every two-zero position pair in sigma(1). Reject any repeated factor longer than the permitted at any j in sigma(0)sigma(1)sigma(1), then in sigma^2(0). All arithmetic is integer or exact small integer division floors; the bound is conservative.

| q | viable sigma(0) prefixes after density gate | image pairs tested | survivors of sigma^2 gate |
|---:|---:|---:|---:|
| 38 | 0 | 0 | 0 |
| 39 | 0 | 0 | 0 |
| 40 | 0 | 0 | 0 |
| 41 | 0 | 0 | 0 |
| 42 | 0 | 0 | 0 |
| 43 | 0 | 0 | 0 |
| 44 | 38 | 35948 | 0 |
| 45 | 3065 | 3034350 | 4426 |

**All binary uniform fixed substitutions through q=44 are excluded.** The q=45 gate leaves 4426 presentations, not actual positive orbit witnesses. First pair in the replay:
```
011001011111011101101111111111101111111111110
101111111111110111111111111111111111111111111
```

Reproducible JS (no external packages):
```js
function valid(w,num,den){
 for(let j=1;j<w.length;j++){
  let l=Math.floor(num*j/den)+1;
  if(j+l>w.length)break;
  if(w.indexOf(w.slice(j,j+l))<j)return false;
 }
 return true;
}
for(let q=38;q<=45;q++){
 const num=317*(q-3)-200*(q-1),den=200*(q-1),cap=q-36;
 let prefixes=0,pairs=0,full=0,nodes=0,first=null,vs=[];
 for(let r=0;r<q;r++)for(let s=r+1;s<q;s++)
  vs.push('1'.repeat(r)+'0'+'1'.repeat(s-r-1)+'0'+'1'.repeat(q-s-1));
 function dfs(w,z){
  nodes++;
  if(w.length===q){
   let b=q-z,nu=317*b-200*(b+2),de=200*(b+2);
   if(!valid(w,nu,de))return;
   prefixes++;
   for(let v of vs){
    pairs++;
    if(!valid(w+v+v,nu,de))continue;
    if(!valid(w.split('').map(c=>c==='0'?w:v).join(''),nu,de))continue;
    full++;
    if(!first)first=[w,v];
   }
   return;
  }
  for(let c of ['1','0']){
   let z1=z+(c==='0');if(z1>cap)continue;
   let v=w+c,n=v.length,bad=false;
   // Only a newly completed first-forbidden factor needs testing.
   let j=Math.floor(n*den/(den+num));
   for(let k=Math.max(1,j-2);k<=Math.min(n-1,j+2);k++){
    let l=Math.floor(num*k/den)+1;
    if(k+l===n&&v.indexOf(v.slice(k))<k){bad=true;break;}
   }
   if(!bad)dfs(v,z1);
  }
 }
 dfs("0",1);
 console.log({q,prefixes,pairs,full,nodes,first});
}
```
This is a bounded substitution-order exclusion with an explicit next residual bank, not a proof excluding all automatic tapes or all Collatz divergence. The proof mechanism retains the marked later factor start as in the archived prefix-state tree, not only positive drift.
