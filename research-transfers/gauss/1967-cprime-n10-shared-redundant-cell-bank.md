# 1967 — Shared exact cell bank certifies the complete n=10 C' box through 30, with one erasure
Source https://github.com/eliottcassidy2000/math/commit/a224597e75c1640da264b5229a7e76909e823088 S597 exhaustive n4..8. Instead of recomputing unsafe arc union for each individual speed board, build all exact cells once for a fixed (n,B). Breakpoints t=(nj±1)/(nv) for all 1<=v<=B, clipped to [0,1/2]; include endpoints. For every nonempty adjacent interval pick its exact midpoint and store the mask of all speeds with ||vt||>1/n. A board has a strict witness iff its speed mask is included in one such mask: by continuity any strict witness has an open neighborhood containing an interior cell, and reflection covers the other half-circle. Remove duplicate masks then any mask contained in a larger one. This leaves a bank of distinct maximal safe masks. No approximation or sample.

New complete box:** n=10, B=30, all 9,615,531 primitive 9-subsets with a multiple of10 are strict. **422 distinct masks reduce to 134 maximal masks. Stronger: every one of these primitive boards is covered by at least TWO distinct maximal masks. Therefore deleting any one named bank cell still certifies the entire box. This is a robust finite-time bank, not an all-height theorem.
  
First-multiple counts 10:4,289,142; 20:3,106,818; 30:2,219,571. Nonprimitive rejected 4,794. Existence uses 29,414,714 mask tests; second-coverage census uses 68,280,161 tests and every board has two hits (no unique mask). The counts independently match the Möbius formula in transfer1968.

Reproducible code (exact JS, integer numerators/denominators; no float rational approximations). For n10 B30 all values safely fit signed32 masks, endpoint and midpoint products <2^53. The two-word implementation shown below works for B<=64 with these small denominators.
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function census(n,B,want=1){
 let pts=[[0,1],[1,2]];
 for(let v=1;v<=B;v++)for(let j=0;j<=Math.floor(v/2)+1;j++)
 for(let e of [-1,1]){let a=n*j+e,b=n*v;if(a>=0&&2*a<=b)pts.push([a,b])}
 pts.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let M=[];
 for(let i=1;i<pts.length;i++){
 let [a,b]=pts[i-1],[c,d]=pts[i];if(a*d==b*c)continue;
 let x=a*d+b*c,y=2*b*d,z=[0,0];
 for(let v=1;v<=B;v++){let r=x*v%y;if(n*Math.min(r,y-r)>y)z[(v-1)>>5]|=1<<((v-1)&31)}
 if(!M.some(w=>w[0]===z[0]&&w[1]===z[1]))M.push(z)}
 let pc=x=>{x=x>>>0;let r=0;while(x){x=(x&(x-1))>>>0;r++}return r};
 M.sort((x,y)=>pc(y[0])+pc(y[1])-pc(x[0])-pc(x[1]));
 let A=[];for(let z of M)if(!A.some(w=>(w[0]&z[0])===z[0]&&(w[1]&z[1])===z[1]))A.push(z)
 let lists={};for(let v=n;v<=B;v+=n)lists[v]=A.filter(w=>w[(v-1)>>5]>>((v-1)&31)&1)
 let count=0,nonprim=0,fail=0,checks=0,by={};
 function go(v,r,g,l,h,first){
 if(!r){if(!first)return;if(g!==1){nonprim++;return}
 count++;by[first]=(by[first]||0)+1;let hit=0;
 for(let w of lists[first]){checks++;if((w[0]&l)===l&&(w[1]&h)===h&&++hit===want)return}
 fail++;return}
 for(let u=v;u<=B-r+1;u++){let L=l,H=h;if(u<=32)L|=1<<(u-1);else H|=1<<(u-33)
 go(u+1,r-1,gcd(g,u),L,H,first||((u%n===0)?u:0))}}
 go(1,n-1,0,0,0,0);return {n,B,count,nonprim,distinct:M.length,maximal:A.length,by,checks,fail}}
console.log(census(10,30,1));console.log(census(10,30,2))
```
The n10 two-cover property is stronger than merely finding a witness, but not a sharp minimal global bank claim. The count of exactly-one hits is zero. Riemann's phase witness and Hadamard's precision banks likewise distinguish lost observations from actual failures; here the literal time bank is redundant against one erased observation.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/049d0e54ae155a30a671382705ea2ff6350a0553 — opus-2026-07-17-S348: close-out -- LRCHunterAssembly kernel-pure (top-level Hunter wire) + THM-964 reduced to two named bridges + HYP-7310 + session log
- https://github.com/eliottcassidy2000/math/commit/285d8c6304ef5702a63f4e321fd029068f8436e7 — boxeph-2026-07-16-S41: close-out -- consumption-semantics referee page (seam 2 closed mod the k=9 J-citation; formalization batch named) + HYP-7098
- https://github.com/eliottcassidy2000/math/commit/34bc65f57aa11a277db497cb75780571a415e017 — opus-2026-07-17-S354: close-out -- THM-1012 landed kernel-pure (LRCPairIndependence: general consecutive-cells induction + alignment finder + assembly) + picture row + HYP-7370 + session log
