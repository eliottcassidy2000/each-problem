# Complete all-order AP-prefix apex slice and exact sieve-blind maximum (S563)

Source [codex:2026-06-02:S563](https://github.com/eliottcassidy2000/math/commit/3f08eb22025e2f0314323e3eba126841f172241b), HYP-2074, includes blind_lcm_2_14 and blind_lcm_2_24 rows, and a finite denominator bank. The earlier S552 source requested an all-order proof that the doubled apex is the unique second-smallest maximum on the one-parameter slice. This now follows with one exact divisibility split.

## Theorem

For arbitrary integers k>=2 and U>=k, let V={1,...,k-1,U}, with max clearance M(V). Then:

- If k does not divide U, M(V)=1/k. The complete maximizer set is the primitive k-grid t=j/k, gcd(j,k)=1.
- If U=rk, r>=1, M(V)=r/(kr+1). Its maximizer set is the primitive (k+1)-grid when r=1 (the full AP). For every r>=2 it is exactly t=±r/(kr+1).

Proof of nonmultiple branch: the base speeds 1,...,k-1 can never exceed 1/k. Otherwise the k points 0,t,...,(k-1)t would be pairwise separated by more than 1/k, impossible since cyclic gaps sum to one. Equality forces those points to be the regular k-grid in some order, hence t=j/k with gcd(j,k)=1; conversely those times all attain equality. Since k does not divide U and j is invertible mod k, each of those times has nonzero U residue and distance >=1/k. This proves the exact maximum and complete equality set. The r=1 case is exactly the same packing argument on the k+1 orbit points. For r>=2 apply the [independently reviewed integer apex theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/f320d16785e1c5721ddc20f9ad67d516f3a944b5), whose marked insertion proof gives both global upper bound and uniqueness.

In particular, as U ranges over all distinct admissible final speeds (not just B-bounded), the unique smallest M is 1/(k+1) at U=k; the unique second-smallest M is 2/(2k+1) at U=2k. All other U are either larger integral multiplies, with strictly increasing r/(kr+1), or nonmultiples at the limiting value 1/k. This completely solves the archive's AP-prefix slice version of the spectral gap. It is not the corresponding unrestricted spectral gap.

## Exact blind-LCM family

Take U divisible by lcm(1,...,Q,k). Every grid q<=Q is killed by U itself, so no such denominator can be a lonely witness. Nevertheless the true global maximum is exactly

    U/[k(U+1)],  at t=±U/[k(U+1)].

For U large this is well above the required h=1/(k+1) and tends to 1/k. More precisely at U>=2k the strict surplus over h is >=1/[(k+1)(2k+1)]. Thus arbitrary sieve depth can be blind on an explicitly solved family, with fixed first k-1 speeds and no common gcd. The source's particular fine witness at 2/27 is not the global maximum of its LCM rows (n=14,k=13); the equation above is.

At the two maximizing times, the reduced denominator is U+1 because U/k is an integer coprime to U+1. This concerns denominators of *global maxima*, not the first threshold witness (which may have much smaller denominator, as in S563's tested rows). These are different complexity registers.

## Exact finite replay

```js
for(let k=2;k<=12;k++)for(let U=k;U<=5*k;U++){
 let v=[...Array.from({length:k-1},(_,i)=>i+1),U];
 let r=U/k, pred=U%k ? [1,k] : [r,U+1];
 let best=[0,1];
 for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){
   let q=v[i]+v[j];
   for(let a=1;a<=q/2;a++){
     let d=Math.min(...v.map(w=>{let z=w*a%q;return Math.min(z,q-z)}));
     if(d*best[1]>best[0]*q)best=[d,q]
   }
 }
 if(best[0]*pred[1]!==best[1]*pred[0])throw Error("slice")
}
```

Archive lenses: [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [primitive divisor-clock isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Compare the peer's [shape-preserving common-grid obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a85047f1faed783738ec847a35df30be53449600), which keeps arbitrary shapes and can enforce pairwise coprimality. Here the fixed AP-prefix family has a closed scalar maximum, not just a lower bound. Nothing here improves the global asymptotic LRC lower bound.
