# Transfer 1899 — S585 exact affine summand-completion tower and fold phase transition

Source [S585 actual session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57122-L57129) observes width recursion w→2w−3. The full radius and visible-fold incidence of that recursive family can be read without repeated maximin searches.

Let I_0={a,a+1,…,b}, with a≥1,w=b−a+1≥3. Let I_(r+1) consist of sums of DISTINCT elements of I_r. For any integer interval [u,v], those sums exhaust [2u+1,2v−1] (increment one member or the other, with the middle sum realized by distinct extremal choices). Hence every I_r is consecutive, with exact endpoints

a_r=2^r(a+1)−1, b_r=2^r(b−1)+1,
w_r=2^r(w−3)+3, a_r+b_r=2^r(a+b).

By the [actual all-order consecutive AP maximin theorem](https://github.com/eliottcassidy2000/each-problem/commit/32e7b143aeefbe420edff637ddc7e916c136147f), M([u,v])=u/(u+v), attained at t=1/(u+v). Consequently

M(I_r)=(a+1)/(a+b)−1/[2^r(a+b)],

with actual witness t_r=2^(-r)/(a+b); the radius error to its limit halves at each iteration. Width 3 is an invariant-width branch approaching radius 1/2; w>3 grows dyadically and its limiting radius stays strictly below 1/2. A width-two interval has only a singleton restricted sum and does not follow the indefinite tower.

For visible folds x<y, x+y∈I_r, write x=a_r+i,y=a_r+j. Count i<j and i+j≤D_r=b_r−2a_r. If D_r≥0, D_r≤w_r−1 and exact count is floor((D_r+1)^2/4) by summing D_r,D_r−2,…; otherwise zero. Since

D_r=2^r(b−2a−3)+3,

the fold tower has three sharp regimes: b−2a<3 gives eventual zero folds; b−2a=3 gives exactly four folds at EVERY depth; b−2a>3 gives asymptotic fold count 4^r(b−2a−3)^2/4. This is the precise visible-to-hidden phase transition inside the source's convolution recursion, even while the restricted sumsets themselves remain intervals. The normalized fold count [number]/w_r² for w>3 tends to ((b−2a−3)_+/(2(w−3)))². Unlike a claim about arbitrary extremal sets, all of these are exact for this explicit tower.

Independent 192 depth-level checks: direct sumset construction, literal fold count, and exact pair-sum maximin for depths 0…2:
```js
let tests=0;
for(let a=1;a<=8;a++)for(let w=3;w<=8;w++){
 let b=a+w-1,V=Array.from({length:w},(_,i)=>a+i);
 for(let r=0;r<=3;r++){
  let ar=2**r*(a+1)-1,br=2**r*(b-1)+1,wr=br-ar+1;
  if(V[0]!==ar||V.at(-1)!==br||V.length!==wr)throw Error([a,w,r]);
  let folds=0,sum=new Set;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let s=V[i]+V[j];sum.add(s);if(s>=ar&&s<=br)folds++}
  let D=br-2*ar,pred=D<0?0:Math.floor((D+1)**2/4);if(folds!==pred)throw Error("fold");
  if(r<=2){let best=[0,1];for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let d=V[i]+V[j];for(let t=1;t<=d/2;t++){let z=Math.min(...V.map(v=>Math.min(v*t%d,d-v*t%d)));if(z*best[1]>best[0]*d)best=[z,d]}}if(best[0]*(ar+br)!==ar*best[1])throw Error([a,w,r,best,ar,br]);}
  V=[...sum].sort((a,b)=>a-b);tests++
 }
}
console.log(tests)
```

Archive lenses: [Lucas/Mersenne separate clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) keep the dyadic time witness apart from the evolving integer support; [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) motivate the quadratic visible-fold count; [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) preserves the interval endpoints across completion. The [hidden virtual-sum pressure](https://github.com/eliottcassidy2000/each-problem/commit/5ab273bb3dc6db25959db85633b78b254f78a2cc) is complementary: hidden nodes can alter conditional safety while the visible count follows this sharp arithmetic transition. No classification of noninterval extremal sets is asserted.
