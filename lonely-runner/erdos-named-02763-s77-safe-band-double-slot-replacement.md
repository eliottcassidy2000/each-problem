# S77 transfer: exact double-slot complement and marked replacement family

Source: [Mac-mini S77, July 1, 2026](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1516-from-mac-mini-2026-07-01-mac-mini-s77-covering-min-cha.md). The original HYP-3792 distinguishes the residue-band mechanism from the still-unproved all-covering-set lower bound. It gave a sample rather than a universal deep-witness isolation theorem. We give the full mask, an exponential family of distinct primitive covering sets with the exact same marked local maximum, and a separate bounded test for which of these retain that global maximum.

## Exact whole mask

Let n>=4, d=n−1, q=n(n−1)+1=d(d+1)+1, t=n/q, r=n/q. Here covering means every denominator 1..d divides at least one speed. In the full positive representative range 1<=v<=q−1, the bad slots at this marked t are exactly

    B={jd,jd+1 : 1<=j<=d}.

Proof: n inverse modulo q equals −d. A bad nonzero residue is ±j with 1<=j<n. Its inverse image is ±jd; the positive representative of −jd is q−jd=(d+1−j)d+1. All 2d slots are distinct since d>=3. The safe count is (q−1)−2d=d(d−1). The first and last safe blocks have length d−1 and the d−1 interior blocks have length d−2. This is a literal two-slot Ferrers deletion in a d-row grid, not a statistical assumption. At the final patch v=nd=q−1 the distance is n, precisely the edge of the band.

For any denominator m<=d, the exact number of safe positive multiples of m below q is

    floor((q−1)/m) − floor(d/(m/g)) − J_m,
    g=gcd(m,d),

where J_m=0 if g>1 and otherwise J_m counts j in [1,d] congruent to −d^{-1} modulo m. For m=1 use J_1=d. This follows by counting the two distinct forbidden slots separately. In particular only one multiple of d is safe, namely nd. This proves the forced maximum-speed cap among covering sets with this particular marked band; it does not assert the band is forced for every covering set.

## Exponentially many primitive covering boards carry the same deep LOCAL maximum

For each k=2,...,n−2 independently choose v_k=k or v_k=nk. Keep 1 and nd. All speeds are distinct (the expanded ones exceed n, with distinct k), primitive (contain 1), and there are n−1 speeds. Each k<=d divides its named speed, so these are covering boards. At t, the residue v_k for the unexpanded choice is safe. Expanded nk has v_k mod d = k; since 2<=k<d, it lies outside the double slots. The maximum speed nd and speed 1 are both binding, with opposite nonzero slopes. Therefore t is an exact strict local maximum with value r on **every one of the 2^(n−3) boards**. By symmetry 1−t also is. The value and the reduced denominator q are precisely identical across the exponential family, even though the global maximum can differ.

Thus a marked deep local well is not synonymous with the extremal global well. This is compatible with the archive's deep-global-witness observation.

## Exhaustive bounded global check

All 32,766 boards across n=4..17 were evaluated by exact open interval intersection at r=n/q. Only the untouched core (all k unexpanded) fails to have an open common safe interval, so in this finite family it is the unique board with M=r. Every other board has a strictly greater global maximum, despite sharing the marked deep local well. The computation does not prove the family statement beyond n=17, nor the all-covering-set conjecture.

Replay JS (each endpoint is an exact rational pair, and cross products are well below 2^53 at these caps):

```js
function above(S,n) {
  const q=n*n-n+1; let I=[[0,1,1,1]];
  for(const v of S) {
    let J=[],i=0,k=0,D=q*v;
    while(i<I.length && k<v) {
      let [a,b,c,d]=I[i],u=q*k+n,w=q*(k+1)-n;
      let A=a*D>=u*b?[a,b]:[u,D],B=c*D<=w*d?[c,d]:[w,D];
      if(A[0]*B[1]<B[0]*A[1]) J.push([...A,...B]);
      if(c*D<=w*d)i++;else k++;
    }
    I=J;if(!I.length)return false;
  }
  return true;
}
for(let n=4;n<=17;n++) {
  let total=1<<(n-3),eq=[];
  for(let mask=0;mask<total;mask++) {
    let S=[1];
    for(let k=2;k<=n-2;k++)S.push(mask>>(k-2)&1?n*k:k);
    S.push(n*(n-1));S.sort((a,b)=>a-b);
    if(!above(S,n))eq.push(mask);
  }
  if(eq.length!==1||eq[0]!==0)throw Error(n);
}
```

The strict-open intersection is decisive: any t in it witnesses M>r, whereas an empty open intersection establishes M<=r. In every board the marked t already gives M>=r, so this distinguishes equality exactly. Related peer mechanism: [marked AP near-top entropy and phase periodicity](https://github.com/eliottcassidy2000/each-problem/commit/f96cfa5eada8d328b8b7734e8c539e4896d3ff72) uses actual binding slopes; here they remain unchanged while the global extremum can move. [Earlier arithmetic denominator-depth obstruction](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) separates the denominator from a global certificate. [Named prime-grid valuation trees](https://github.com/eliottcassidy2000/each-problem/commit/1e1065bf78bb38c7aa0f7a3d7eeda09dc6cb9adf) likewise retain physical residue positions.

No proof of unrestricted Lonely Runner, exact covering minimum at all orders, or global isolation from sampling.
