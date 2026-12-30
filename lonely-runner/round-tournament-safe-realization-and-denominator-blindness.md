# Every marked circular tournament admits a strict lonely-runner realization

Source: [opus S551](https://github.com/eliottcassidy2000/math/blob/60498f8e01937042f084066dcf8db0985716167c/07-reflections/lrc-n14-sieve-has-no-finite-completeness-witness-denominator-unbounded-s551.md). It argues that the safe band selects a near-regular round slice. The geometric class is restricted, but the loneliness condition imposes **no further class restriction** at n≥5, even with the observer included as a named vertex.

## All-order strict compiler

Use the forward convention i→j when (x_j−x_i) mod 1 lies in (0,1/2); reversing every arrow gives the archive's convention. A circular half-turn tournament has distinct positions with no antipodal pair. Rotate the named observer to 0. Reduce every other position modulo 1/2 and sort these distinct reduced positions, with observer first. Write b_i=0 or 1 for its original half-circle (b_0=0). For i<j, i→j iff b_i=b_j. This is exactly switching a transitive order by the sign word. Conversely every such word gives a circular half-turn tournament by choosing any strictly increasing representatives in (0,1/2) and adding b_i/2. For a switching-transitive input and arbitrary named root, rotate its signed order past the root, complementing moved prefix signs, then globally complement if necessary so b_0=0. This preserves every arc.

For n≥5 put m=n−1, k=ceil(n/[2(n−4)]), q=4nk. Assign literal integer speeds
```
v_i = 4k+i+(q/2)b_i, 1≤i≤m.
```
At t=1/q all m runners are strictly safe: 4k < 4k+i < q/2−4k, since m<2k(n−4). Both halves of this strip are strictly inside [1/n,1−1/n]. The projected order is unchanged; distinctness, no antipodal pairs and every arc (including at the observer) are automatic. The bank is primitive: among the first three consecutive indices, either neighbors have the same bit and their speeds differ by one, or the bits alternate, in which case the first and third speeds differ by two and the adjacent difference is odd because q/2 is even. Thus gcd=1. At n≥8 k=1, so q=4n; at n=14 every marked switching-transitive shape occurs at 1/56 with maximum speed below 56. For n=4 the entire closed safe band has width 1/2; no strict runner C3 can be realized, so the small threshold matters.

This is a shape-realization statement, not a uniform witness denominator for a **given** speed bank. In particular a near-regular histogram from a sample of small-denominator witnesses cannot prove geometric exclusion.

## Unbounded blindness in EVERY marked shape

Fix any Q. Starting with the preceding strict realization, approximate its nonzero positions by distinct residues a_i/p for an arbitrarily large prime p>Q. Exact margins for safety and pair orientation are positive and finite, so sufficiently fine rounding preserves all. Set L=lcm(2,...,Q) (L=1 if Q<2). Choose v_1=Lh with h nonzero mod p and Lh≡a_1 mod p. Choose v_2≡a_2 mod p and v_2≡1 mod v_1 using CRT (p∤v_1), positive; choose each other v_i≡a_i mod p positive. Distinct residues force distinct speeds, and gcd(v_1,v_2)=1. All q'≤Q divide v_1; no rational of those denominators is safe. Yet 1/p is strictly safe with exactly the prescribed named tournament. Thus unbounded minimum denominator is compatible with every geometric shape, even the transitive one.

S551's particular loaded family can be upgraded separately. For n≥3 and L>n−2, the interval [1/n,(n−1)/(n(n−2))] ensures every speed 1,...,n−2 is safe (each phase lies between 1/n and 1−1/n). Its length is 1/[n(n−2)]. If L≥n(n−2), its image under L contains a half-integer; pick that rational time to make the loaded runner safe. Taking Q large enough ensures the stated LCM bound; choosing any larger divisible L works for arbitrary Q. No extrapolation of the five old numerical trials is needed.

## Source corrections and connections

- A safe observer gap need not be the largest one: n=5, speeds 21,22,73,74 at 1/100 give the observer gap 47/100 and interior gap 51/100; all safely distinct and non-antipodal. At the tight AP n=14, t=1/14, six antipodal runner pairs remain undefined by the strict half-turn rule, so the literal board is not a tournament until tie directions are additionally specified.
- [Circular star peeling](https://github.com/eliottcassidy2000/math/commit/491463ec867df4e6549bd30bde475c8ebc096c1e): the named cyclic order survives reduction; [protected five-cycle reads](https://github.com/eliottcassidy2000/math/commit/e1c096b9f5352a4f7144f74e9373304393ed43ba): keep a root before collapsing geometric widths; [two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md): the fine CRT load and the coarse orientation can be chosen independently.
- [Finite Cayley one-arc theorem](https://github.com/eliottcassidy2000/each-problem/commit/8cf9a169b0608163f30c5bcf6f6e8333d4b89cbf) distinguishes switching-transitive stratum I from exceptional four-fiber strata. The compiler realizes precisely I for strict circular boards, not those exceptional strata. The [round path-chain contraction](https://github.com/eliottcassidy2000/each-problem/commit/f2b0f83c0d5cc9a2872377b75e9286cdf43dc6b8) applies to the resulting geometric boards. The new bridge is that even arbitrary modulus blindness cannot shrink this marked stratum.

## Exact replay

```js
let count=0,pairs=0;
for(let n=5;n<=16;n++){
 let k=Math.ceil(n/(2*(n-4))),q=4*n*k,m=n-1;
 for(let b=0;b<2**m;b++){
  let v=[0,...Array.from({length:m},(_,i)=>4*k+i+1+((b>>i)&1)*q/2)];
  let g=(a,b)=>b?g(b,a%b):a;
  if(v.reduce(g,0)!==1)throw Error("gcd");
  for(let i=1;i<n;i++)if(n*Math.min(v[i],q-v[i])<=q)throw Error("unsafe");
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let d=(v[j]-v[i]+q)%q,si=i===0?0:(b>>(i-1))&1,sj=(b>>(j-1))&1;
   if(d===0||d===q/2||(d<q/2)!==(si===sj))throw Error("arc");
   pairs++;
  }
  count++;
 }
}
console.log({count,pairs});
```

Output: 65,520 signed banks and 6,946,752 pair checks; all exact. Proof is all-order. The separate divisibility-loading conjecture for fixed given speeds is not proved here, nor is unrestricted LRC.
