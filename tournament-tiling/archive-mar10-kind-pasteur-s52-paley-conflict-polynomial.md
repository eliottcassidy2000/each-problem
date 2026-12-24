# Real-rootedness beyond the claw-free test: exact Paley(7) and Paley(11) cycle polynomials

[Kind-Pasteur March 10 S52](https://github.com/eliottcassidy2000/math/commit/0b075953d7ac3ad71e5782c0891de7294caa66b9) asks to compute the Paley(7) odd-cycle conflict polynomial exactly and notes that a claw blocks the usual proof of real-rootedness for Paley(11). Both are resolved here. This polynomial counts every directed odd cycle, identified up to cyclic shift, not the path-homology chains and not just induced cycle supports.

**Exact polynomials:**

    I_3(z)  = 1 + z
    I_7(z)  = 1 + 80z + 7z²
    I_11(z) = 1 + 21169z + 10879z² + 1155z³.

The quadratic has positive discriminant and two negative zeros. The cubic has signs −,+,−,+ at −10,−4,−1,0, respectively, so it has one simple negative root in each consecutive interval. In particular Paley(11) has real-rootedness despite having a claw in its cycle conflict graph; this does not settle higher Paley sizes. For an explicit claw in Paley(11), the Hamiltonian cycle (0,1,…,10) intersects all three disjoint triangles (0,1,4), (2,3,6), (5,8,9); the three leaves are independent. The step alphabet is {1,3,4,5,9}.

## Rooted support recursion

Let c(U) count directed odd cycles with vertex set exactly U, and choose the least vertex v in a nonempty allowed set W. A collection either avoids v or uses a unique cycle through v. Thus

    I(W,z) = I(W−v,z) + z Σ_(v∈U⊆W) c(U) I(W−U,z).

All cycle choices with the same support can be counted by multiplicity: only disjointness decides which chosen cycles can coexist. The cycle histogram by lengths 3,5,7 is 14,42,24 for Paley(7). For Paley(11), lengths 3,5,7,9,11 give 55,594,3960,11055,5505. These give independent first-coefficient checks. Substitution z=2 gives 189 and 95105, respectively, as in the [Rédei–Berge odd-cycle expansion](https://arxiv.org/abs/2307.05569) for Hamiltonian path counts. In particular 95105/55=1729. A root calculation does not establish that any additional values are missing or present in the Chan–Pak spectrum.

```javascript
function paley(n) {
  const S=new Set(Array.from({length:(n-1)/2},(_,i)=>(i+1)**2%n));
  const C=new Map();
  function walk(start,last,mask,d) {
    if (d>=3 && d%2 && S.has((start-last+n)%n))
      C.set(mask,(C.get(mask)||0n)+1n);
    for(let x=start+1;x<n;x++)
      if(!(mask>>x&1) && S.has((x-last+n)%n))
        walk(start,x,mask|(1<<x),d+1);
  }
  for(let v=0;v<n;v++) walk(v,v,1<<v,1);
  const memo=new Map([[0,[1n]]]);
  function count(mask) {
    if(memo.has(mask)) return memo.get(mask);
    const v=mask&-mask, q=count(mask^v).slice();
    for(let u=mask;u;u=(u-1)&mask) if((u&v) && C.has(u))
      count(mask^u).forEach((x,i)=>q[i+1]=(q[i+1]||0n)+C.get(u)*x);
    memo.set(mask,q);
    return q;
  }
  return count((1<<n)-1);
}
for(const n of [3,7,11]) console.log(n,paley(n));
```

Links across the archive: S36's squarefree logarithm recovers individual cycle support multiplicities; S44's deletion deck separates spanning packs from shorter ones; S51's synthesis treats the same OCF polynomial at one fugacity only. Here support multiplicities are precisely the register needed to pass from one Hamiltonian number to the full real-rootedness test.