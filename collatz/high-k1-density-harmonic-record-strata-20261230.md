# Harmonic record sources with very high k=1 density

Complement to the [30% low-density theorem](https://github.com/eliottcassidy2000/each-problem/commit/32f8e25ff62a2f751e859fd6b05b18cf877ca127) and the [whole-record offset and suffix tariff](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08).

**Theorem.** For any odd target v≥3, the sum of reciprocal physical record sources whose reverse word has d steps and at least 247d/250 exponents equal to 1, over all d, is bounded by an absolute constant times 1/v. A geometric depth tail holds uniformly in v. This transfers to the corresponding bad-endpoint stratum using the prior prehalving theorem. This is not an unrestricted Collatz result.

Write K=Σk_i and e=#(k_i=1). The prior record guard gives K≥7d/4 and v/u≤G/(1−c₀/3), where G=3^d/2^K and c₀<3. The proof below uses only these guards and legal reverse-word parity. The complement e/d≤3/10 is covered independently by the cited low-density theorem.

For 1/2<r<1 and z≥1, rewrite the slope as

    G ≤ [3/(2r)^(7/4)]^d r^K.

If e≥βd, multiply the word weight by z^e and undo it at cost z^(−βd). The resulting bound is in terms of weighted legal words with per-step weight r^k z^[k=1]. The final source may be nonunit, and intermediate targets must be units. Invalid physical words are only being added to the upper bound.

## 1. Unrestricted alphabet: 99% cutoff

Even without any residue restrictions, the weighted row sum is rz+r²/(1−r). Take r=49/50, z=4851. The row sum is exactly4802, so the sum of G over e≥99d/100 at depth d is at most q^d, where

    q=14406(25/49)^(7/4) 4851^(−99/100) <1.

Integer comparison (raise to power100):

    14406^100 · 25^175 < 49^175 · 4851^99.

Then multiply by the single whole-record offset factor; sum in d.

## 2. Actual ternary lanes: 98.8% cutoff

At a unit target v modulo3, legal exponents have one parity: even if v≡1, odd if v≡2. Of its three residue classes of that parity modulo6, precisely one yields a nonunit predecessor (4 has order3 modulo9); only two lanes may continue. Thus the live row is bounded as follows:

* even parity: (r²+r⁴)/(1−r⁶);
* odd parity with k=1 dead: (r³+r⁵)/(1−r⁶);
* odd parity with k=1 live: rz+(r³+r⁷)/(1−r⁶). Here the k=1 lane contributes rz plus its higher terms k=7,13,..., and among the other two lanes the maximum is the k=3 lane.

Choose r=197/200, z=1600. The last row is ≈1597.40088716; all three are strictly below L=1598, by rational comparison. The unrestricted final row has sum F=rz+r²/(1−r), an absolute constant, as in §1. Inductively the sum of tilted weights over all legal length-d words is at most FL^(d−1), since a nonunit target has no inverse continuation. For β=247/250=.988, the untwisted high-density slope sum is therefore at most (F/L)Q^d, where

    Q=4794(100/197)^(7/4)1600^(−247/250) <1.

Exact power comparison and rational row checks:

```js
let a=197n,b=200n,L=1598n,z=1600n;
let D=b**6n-a**6n;
if(!(a**2n*b**4n+a**4n*b**2n<L*D))throw Error("even");
if(!(a**3n*b**3n+a**5n*b<L*D))throw Error("odd dead");
if(!(a*z*D+a**3n*b**4n+a**7n<L*b*D))throw Error("odd live");
if(!(14406n**100n*25n**175n<49n**175n*4851n**99n))
  throw Error("99 percent");
if(!(4794n**1000n*100n**1750n<197n**1750n*1600n**988n))
  throw Error("98.8 percent");
```

All comparisons pass; Q≈.9993361343. The rational odd-live numerator uses common denominator bD. The exact row guard is independent of v and is based on literal live predecessor classes, not an independent-phase assumption.

Using the prior exact record offset bound once, we obtain

    Σ_{depth d, e≥βd} 1/u ≤ F Q^d/[v L(1−c₀/3)].

The geometric series converges. Over the harmonically summable seed bank sum the bound, and apply the prior prehalving factor1462. The sole unresolved density region left by these two particular estimates is 3/10 < e/d < 247/250, with the known separate depth cutoff. No claim of optimality or complete boundary summability follows.

A structural connection to the heptagon tree: weighting the actual ternary lanes before identifying their two continuing branches preserves the dead-lane distinction, whereas the all-word alphabet ignores it. In the Hamming-style density mark, the 99% to 98.8% improvement reflects this literal residue constraint; it is not a planar or hyperbolic descent proof.
