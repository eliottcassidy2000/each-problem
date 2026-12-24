# Stronger lift charges from finite rail windows: two centers and a sparse three-center progression
2026-12-24. In response to [the 8/19 omission theorem](https://github.com/eliottcassidy2000/each-problem/commit/20974a220b2311a6cbb41c9f9dff50bbffd325b0) and the question whether a third center suffices without a dense reflection interval. Same notation, same prescribed-core AP-free lift model; not a signed-mean/extremizer theorem.

## Result
For two arbitrary nonconsecutive doubled centers a<b in C, let h=b-a, J and V as in that theorem, w=|J|, c the number of occupied residue classes of J modulo2h, and w_i their lengths (sum w_i=w). Then the number q of omitted residues in V satisfies
  q >= 6 sum_i floor(w_i/12) >= max(0,ceil((w-11c)/2)).
This improves the leading coefficient 8/19 to 1/2, with a larger finite boundary tariff. Moreover, if just the three doubled centers a,a+h,a+2h belong to C (h arbitrary, no intervening centers needed), then
  q >= 6 sum_i floor(w_i/10) >= max(0,ceil((3w-27c)/5)).
The leading coefficient improves further to 3/5. This is a literal sparse third-center increment beyond the improved two-center bound. Three centers not in arithmetic progression are not covered by the extra charge; the two-center improvement applies to any pair. Both lower bounds can be combined with previous estimates by taking their maximum.

## Local geometry
For a rail let consecutive lower sites be x_i=x_0+2hi, and upper sites y_i=m+2a-x_i. Interleave L_i,U_i with positions 2i,2i+1. As in the earlier proof, these are disjoint eligible residues in V and adjacent occupied positions must have the same lift bit. Any equally spaced three occupied positions all in the same position parity, with identical bit, are an actual three-term progression on their corresponding lower or upper shore. In particular every equal-bit triple at positions j,j+2d,j+4d is forbidden, for every positive d that fits in the path (not merely the two selected scales in the 8/19 proof).

Now if c=a+2h is also doubled, y_i+x_(i+2)=m+2c. Whenever those two vertices are both occupied they must have the same bit: different bits would make a three-term progression centered at m+c. This is the new length-three equality chord, from position 2i+1 to 2i+4. It requires only three sparse centers and the already-existing rail vertices; no reflection interval or other doubled residues is used.

## Exact local window certificates
A path cell is either a hole or bit 0/1. Adjacent nonholes have equal bits. Equal-bit triples at even spacings are forbidden. For the three-center model add the equal-bit requirement at chord positions odd j to j+3 even.

**Two centers: every 24 consecutive sites contain at least SIX holes.**
**Three AP centers: every 20 consecutive sites started at a lower shore contain at least SIX holes.**
The certificates are exhaustive finite combinatorial arguments, not a sample. Examine each subset of holes of size h<=5. Every occupied run must be constant, so assign only its run bit; fix the first run to zero by color symmetry. Discard if any local AP or chord fails. Exact counts (h, subsets, assignments up to global bit complement, surviving):
two-center n24:
(0,1,1,0),(1,24,46,0),(2,276,969,0),(3,2024,12404,0),(4,10626,108001,0),(5,42504,678642,0).
At h=6: 134596 subsets, 3188017 assignments, 355 survive these local tests.
Three-center n20:
(0,1,1,0),(1,20,38,0),(2,190,649,0),(3,1140,6596,0),(4,4845,44545,0),(5,15504,211546,0).
At h=6: 38760 subsets, 729905 assignments, 74 survive. Thus both window bounds are tight for these local constraints; a survivor need not extend to a global lift.

Cut each disjoint rail of length 2w_i into disjoint blocks of 24 or20 cells, respectively. Since windows start on a lower shore and lengths are even, all chord orientations are correct. Each window forces 6 distinct holes. Summing and bounding the discarded lower-site tails by 11 or9 respectively proves the announced inequalities. No hole is charged twice.

## Portable replay (Node.js)
```js
function check(n,maxH,third){
 let holes=0,patterns=0,valid=0,by=[],aa=Array(n).fill(0);
 function checkMask(mask,h){
  holes++;let run=-1;
  for(let i=0;i<n;i++){
   if(mask>>i&1){aa[i]=-1;continue}
   if(i===0||(mask>>(i-1)&1))run++;
   aa[i]=run;
  }
  let nr=run+1;if(nr===0){valid++;return}
  for(let b=0;b<1<<(nr-1);b++){
   patterns++;
   let at=i=>aa[i]<0?-1:aa[i]===0?0:(b>>(aa[i]-1))&1;
   let ok=true;
   if(third)for(let i=4;i<n;i+=2){
    let x=at(i-3),y=at(i);if(x>=0&&y>=0&&x!==y){ok=false;break}
   }
   if(!ok)continue;
   for(let i=0;i<n&&ok;i++)for(let d=2;i+2*d<n;d+=2){
    let x=at(i);if(x>=0&&at(i+d)===x&&at(i+2*d)===x){ok=false;break}
   }
   if(ok)valid++;
  }
 }
 function walk(pos,need,mask,h){
  if(!need){checkMask(mask,h);return}
  for(let i=pos;i<=n-need;i++)walk(i+1,need-1,mask|(1<<i),h)
 }
 for(let h=0;h<=maxH;h++){
  let a=holes,b=patterns,c=valid;
  walk(0,h,0,h);by.push([h,holes-a,patterns-b,valid-c])
 }
 return {n,third,by,holes,patterns,valid}
}
console.log(check(24,6,false),check(20,6,true));
```
Independent left-to-right recursion checked windows of lengths18,20,24,28,32,36,40 for two centers, and lengths12,18,20,24,28,32 for the third-center chord. Both independent computations give minima six in the decisive two windows. The proof uses only these two finite certificates plus exact rail geometry; no interpolation of length trends.

Three archive lenses: S29 bounded intrinsic seam buffers (a few true coordinates, not arbitrary scalar overlap), S24 Paley robust affine markers (different physical supports must not be conflated) and S18 named interleaving (disjoint owner rails). Euler's shared-apex packing obstruction is why the final charge is only across disjoint windows. Parmenides' earlier rails give the exact source geometry; this is a stronger finite charge, with the new chord instantiated only when the center triple itself is arithmetic. It leaves arbitrary three-center ratios and actual extremizers open.