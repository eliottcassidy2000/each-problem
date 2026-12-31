# S612 transfer — all-height exact lower-half single-replacement decision

The [S612 source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-doubling-law-lattice-proof-s612.md) asks for a general single-swap principle. Its remaining continuum step for doubling is already closed by [S609](https://github.com/eliottcassidy2000/each-problem/commit/70f5e8f61dd01ec9a8be3a1130a361e7a4eab1e6); [S610](https://github.com/eliottcassidy2000/each-problem/commit/c1ac9cb04a41b508f8af94111ca41c09690a7bf2) gives the complete upper-half replacement theorem. Here is the complementary lower-half exact strict-safe decision, with an explicit quadratic height cap and a new unconditional infinite lane.

Let n>=4, h=1/n, 2<=a<n/2, r=n-a. Delete speed a from {1,...,n-1}. Every point strictly safe for the remaining core must have a t=k+epsilon, |epsilon|<h, k unit mod a, exactly as proved in S608. As before each w not divisible by a has phase (r_w+w epsilon)/a with 0<r_w<a and |w epsilon|<1. Thus on the positive side only the residue -1 can approach the forbidden endpoint; write

    W(k)=max{1<=w<n : w k=-1 mod a}.

The additional feature is that 2a belongs to the core. Every multiple ja with 2<=j<=floor((n-1)/a) has phase j epsilon, and |j epsilon|<(n-1)/(na)<1/a<=1/2, so the strongest lower constraint is precisely |epsilon|>h/2, from 2a. Consequently all positive-side strict-safe intervals of the deleted core are exactly

    L_k=(k+h/2)/a < t < U_k=(k+min(h,r/(n W(k))))/a.

The negative intervals are their reflections. Every such interval has positive length because r>n/2 and W(k)<=n-1. There are phi(a) positive-side intervals. No other strict-core times are missing: the proof uses the AP obstruction and every actual multiple and residue constraint.

## Exact decision for ANY replacement b>=n
Intersect each of these actual intervals with the new strict guard. There is an admissible time iff some integer j satisfies

    b L_k -1+h < j < b U_k -h.

Indeed the new allowed cells are ((j+h)/b,(j+1-h)/b), and intersection of two open intervals is exactly those two strict endpoint inequalities. The integer count inside the displayed range is max(0, ceil(b U_k-h)-floor(b L_k-1+h)-1). Thus the exact strict-safe decision costs O(phi(a)) rational comparisons once W(k) is found (the maximum representative is computed from -k^{-1} mod a and the upper limit n-1). This is independent of the replacement height in arithmetic operation count and polynomial in its bit length.

The explicit physical corridor length has the uniform lower bound

    U_k-L_k >= (n-2a+1)/(2 a n(n-1)).

If b times this width exceeds 2h, the entire interval cannot fit into a single closed bad tooth of the new guard, so a strict witness exists. In particular

    b > 4 a(n-1)/(n-2a+1)

always gives a strict full bank. For a<=n/6 this right side is strictly below n, so EVERY replacement b>=n is strictly safe in that entire low-deletion lane. For a=1 separately, the strict-core interval near zero is (h/2,h); b>=n gives phase length >=1/2 >=2h, strict escape, with the only equality n=b=4 still strictly safe on the first interval (phases 1/2 to 1). Thus all a=1 replacements are also strict.

Together with S610 (a>=n/2), this reduces the remaining general AP single-replacement classification to a finite O(n^2) replacement cap for every fixed n and a in (n/6,n/2). If the exact strict test fails and b is not a multiple of n, the original unit n-clock is a closed witness, so the bank is tight. The possibility b divisible by n in the remaining finite-width lane is not ruled out here; no unrestricted all-n single-swap theorem is claimed.

## Exact independent lower-half replay
For all n=4,...,30, 1<=a<n/2 and n<=b<=3n, compare the integer interval criterion against exact physical endpoint sweep. All 8953 comparisons agree; the only non-strict rows in this finite range are (n,a,b)=(5,2,7),(6,2,9). This is consistent with the archived small reflection sporadics, not an all-n uniqueness claim.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function strict(V,n){
 let e=[];for(let v of V){let d=n*v;for(let j=0;j<v;j++)
  e.push([j*n+1,d,-1],[((j*n-1)%d+d)%d,d,1]);
 }
 e.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
 let z=V.length,prev=[0,1],i=0;
 while(i<e.length){let x=e[i];if(z===0&&x[0]*prev[1]>prev[0]*x[1])return true;
  while(i<e.length&&e[i][0]*x[1]===x[0]*e[i][1])z+=e[i++][2];prev=x
 }return z===0&&prev[0]<prev[1];
}
function pred(n,a,b){
 if(a===1)return true;
 let r=n-a;for(let k=1;k<a;k++)if(gcd(k,a)===1){
  let w=0;for(let v=1;v<n;v++)if((v*k+1)%a===0)w=v;
  let lN=2*n*k+1,lD=2*n*a,uN=n*w*k+Math.min(w,r),uD=n*w*a;
  let xN=b*lN*n-(n-1)*lD,xD=lD*n,yN=b*uN*n-uD,yD=uD*n;
  if(Math.ceil(yN/yD)-Math.floor(xN/xD)-1>0)return true;
 }return false
}
let count=0,zero=[];
for(let n=4;n<=30;n++)for(let a=1;2*a<n;a++)for(let b=n;b<=3*n;b++){
 let V=Array.from({length:n-1},(_,i)=>i+1).filter(x=>x!==a).concat(b);
 let p=pred(n,a,b),obs=strict(V,n);if(p!==obs)throw Error("cell");
 if(!obs)zero.push({n,a,b});count++;
}
console.log({count,zero})
```
The exact marked interval compiler extends the doubling continuum theorem without conflating physical lifts with their residue chart.
