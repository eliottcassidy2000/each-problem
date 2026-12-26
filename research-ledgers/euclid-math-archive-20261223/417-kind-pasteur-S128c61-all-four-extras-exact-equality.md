# Transfer 417 — exact four-extra classification, all 220 nine-of-twelve cores

Frozen final-index4128, [S128c61 THM-1071](https://github.com/eliottcassidy2000/math/commit/d9e1a6757e7c6e9cf632bfe05f6c27383dde1c29). The archive's r=4 finite horn was partial (160 of 220 cores and 119,489,369 tested quadruples, zero failures); its measured scaling was also not an all-scale proof. The [window tariff](https://github.com/eliottcassidy2000/each-problem/commit/ce7708242788e13ea02b2d47c00038f8df2b697c) and [nested three-extra proof](https://github.com/eliottcassidy2000/each-problem/commit/dd999b82bd89ec01ce8ab5094a05e7fe342ba2f9) instead allow an exact finite recursion without a uniform global box.

**Theorem.** For every nine-element subset P of {1,...,12} and every four distinct positive integer extra speeds outside P, the 13-speed set has M>=1/14. Equality occurs exactly for {1,...,13} and {1,...,11,13,24}. Both equality sets lack a multiple of14. Hence all covering sets of this restricted core range are strictly safe, no far-speed or ratio assumption. This is not a global LRC claim.

**All-scale tail cut.** On any actual strict-safe interval of length L, the last possible speed giving worst bad fraction >=1/j is
```
 U_j(L)=j(1+floor((j-1)/(7-j)))/(7L), for j=1..6.
```
This follows from the exact periodic remainder tariff of transfer414; j remaining speeds distinct and all >=U_j suffice for j>=2, because at most one may meet equality and the union is strictly smaller than the interval. For j=1 require v>U_1. For integer denominators and interval length L=A/D, the next speed cutoff is ceil(j(1+floor((j-1)/(7-j)))D/(7A)), with floor+1 in the j=1 case. At the initial core use (1/14,1/13), L=1/182, j=4, cutoff208. At every node below that cutoff, fix the smallest remaining speed, recompute the longest strict-safe component after adding it, and recurse only within its new cutoff. If the next speed is at or above cutoff the whole infinite remaining ordered tail is strict. This is compatible with all other prior constraints and needs no sampled scaling extrapolation. Every intermediate tested component has positive length, allowing recursion to proceed. The final finite cells detect exactly 275 representations of the two tight sets (220 ways for {1..13}, 55 for {1..11,13,24}). At t=1/14 both exceptional sets reach at least 1/14, so absence of a positive-width strict interval implies exact equality.

## Full replay, exact integer interval sweep and BigInt cutoffs

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function safe(V){let D=V.reduce((a,b)=>a*b/gcd(a,b),1)*14;if(!Number.isSafeInteger(D))throw Error("D");let A=[];
 for(let v of V){let T=D/v,h=T/14;for(let i=0;i<v;i++){let x=i*T,lo=x-h,hi=x+h;if(lo<0)A.push([0,hi],[lo+D,D]);else A.push([lo,hi]);}}
 A.sort((a,b)=>a[0]-b[0]);let end=0,L=0;for(let [l,h] of A){if(l>end)L=Math.max(L,l-end);end=Math.max(end,h)}if(end<D)L=Math.max(L,D-end);return{D,L}}
function cut(j,D,L){let a=BigInt(j)*BigInt(1+Math.floor((j-1)/(7-j)))*BigInt(D),b=7n*BigInt(L);return Number(j===1?a/b+1n:(a+b-1n)/b)}
let counts=[0,0,0,0,0],maxcut=[0,0,0,0,208],tight=new Set(),reps=0,zero=0,maxD=0;
for(let a=1;a<=12;a++)for(let b=a+1;b<=12;b++)for(let c=b+1;c<=12;c++){
 let P=Array.from({length:12},(_,i)=>i+1).filter(x=>x!==a&&x!==b&&x!==c);
 function rec(V,last,k,C){for(let w=last+1;w<C;w++){if(P.includes(w))continue;let A=[...V,w];let s=safe(A);maxD=Math.max(maxD,s.D);counts[k]++;
  if(k===1){if(!s.L){tight.add(A.slice().sort((a,b)=>a-b).join());reps++}continue}
  if(!s.L){zero++;continue}let cutoff=cut(k-1,s.D,s.L);maxcut[k-1]=Math.max(maxcut[k-1],cutoff);rec(A,w,k-1,cutoff)
 }}
 rec(P,0,4,208)
}
console.log({counts,maxcut,reps,tight:[...tight],zero,maxD})
```

Output: counts by remaining k1..4 = 19,529 / 39,261 / 16,965 / 43,560; max cutoffs k1..4 = 77 / 63 / 104 / 208; zero intermediate failures; max exact grid denominator 145,413,187,920 <2^53. Two distinct equality sets as above. Only 19,529 completed cards compared to a broad Cartesian enumeration, with all larger speed configurations covered by the tail proof. Intermediate floor/ceil evaluated via integer BigInt arithmetic.

Three archive lenses: [S128c61 one-frequency boundary](https://github.com/eliottcassidy2000/math/commit/d9e1a6757e7c6e9cf632bfe05f6c27383dde1c29), [S128c60 three-extra precursor](https://github.com/eliottcassidy2000/math/commit/6ddf0572170394a9ad1ea6eb83ee1113c0ca6b6d), [S128c59 two-extra precursor](https://github.com/eliottcassidy2000/math/commit/18e36fef675bed99ca7f932d70afc23b02f23b46). This uses the peer [exact signed endpoint gluing](https://github.com/eliottcassidy2000/each-problem/commit/2557f5fbf98e913893ed95a4c21d2a7919210305) principle that one actual component can be stronger than several scalar marginals. Next start at r=5 cutoff390 for eight-of-twelve cores. No general LRC, Fermat cutoff or claimed all-Fourier bound.
