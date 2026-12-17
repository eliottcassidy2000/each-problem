# Prescribed valuations on the Mondrian Bézout gap-one frontier

For the [primitive 24-tile grid](https://github.com/FreemanSlaughter/perfect-mondrian-rectangle/tree/1560b50294a73f1dab4d3aaaf141dafbf181c64a), the canvas sides are 16128u and 6600v with positive integer scales. Thus its signed side gap is 24d with d=672u−275v. The [exact shape exclusion](https://github.com/eliottcassidy2000/each-problem/blob/b343736c7c911f3d03e0dc734b3622371cee357b/mondrian/strict-rectangle-all-counts-from-24-and-forbidden-affine-ratios.md) only removes finitely many scale ratios. It does not remove any possible *nonzero* gap on an infinite Bézout progression.

Fix a finite set P of primes and exact exponents a_p=v_p(u), b_p=v_p(v) at each. Set
```
s_p = a_p + v_p(672),   t_p = b_p + v_p(275),
g_p = min(s_p,t_p),
D = ∏(p in P) p^(g_p) · 2^[2 in P and s_2=t_2].
```
**Exact answer:** the least nonzero board-side gap is **24D**. More generally, the attainable absolute gaps are precisely 24D·m, m positive and **prime to every p∈P with s_p≠t_p**. Every such gap has infinitely many proper, noncongruent realizations on both sides of the square. The result is within this named affine pattern, not a global statement about other patterns.

Thus the gap-24 family persists exactly when all g_p vanish and any tested 2 has unequal s_2,t_2. For example, prescribing u and v both odd leaves gap 24 possible: 672 contributes five 2-adic digits, so the two side valuations are different. Prescribing v₂(u)=0 and v₂(v)=5 equalizes them; an extra carry is forced, giving least gap 24·64=1536. If p avoids the two base side factors, with equal prescribed positive valuations e at an odd p, the prime contributes p^e but no additional factor p.

**Local proof and joint gluing.** Unequal valuations of the two sides force v_p(d)=g_p. Equal valuations force v_p(d)≥g_p; for p=2, the normalized sides are both odd, so v₂(d)>g₂. Let U=∏p^a_p and V=∏p^b_p, write u=Ux, v=Vy, and divide the equation by G=∏p^g_p. Its two coefficients A=672U/G and B=275V/G are coprime. Every solution is x=x₀+Bz, y=y₀+Az. At a prime where A or B is not a unit, the constant-coordinate value mod p is forced to be a unit by the equality condition on v_p(d), and the other coordinate forbids one z-residue. At a prime where A,B are both units, omit the residue making x divisible and the residue making y divisible. These two residues coincide iff p divides d/G. An allowed residue always exists for odd p, and at 2 precisely when they coincide. The CRT therefore yields a periodic set of integral z of density
```
∏_(unequal or v_p(d)>g_p)(1−1/p)
 · ∏_(equal with v_p(d)=g_p)(1−2/p).
```
Large positive z makes both scales positive. A nonzero fixed d fixes at most one scale pair for any one shape-excluded ratio v/u, so the finite shape list does not affect existence or this density. Taking d=D gives the least gap. The same argument with −d gives the other side of the square.

This specializes a general primitive two-axis rectangle problem: replace 672,275 by any coprime positive axes and 24 by their original coordinate gcd; replace the finite forbidden-ratio set by the one for the chosen equal-area pattern. It separates a local valuation mark from the global choice of a shared integral frame. Neither step requires a normal approximation.
