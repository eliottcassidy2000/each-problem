# Positive-height obstruction behind the two-tetrahedron local law

The [sharp local two-summand theorem](https://github.com/eliottcassidy2000/each-problem/commit/bd07dfa79fc10a3dd4559fa73818a1cddab73eb1) says every target is represented locally by two tetrahedral numbers. Global prime targets are almost all excluded: the known positive prime exceptions are exactly 2,5,11 ([primary source](https://doi.org/10.1155/2021/9956343)). Here is a stronger prime-power reduction, without any claim about Pollock's five-summand upper bound.

**For every prime p≥37 and a≥1**, p^a is the sum of two positive tetrahedral numbers if and only if a=3k for k≥1 and (2p^(2k)+1)/3 is a square. In that case the unordered representation is unique. Thus every noncubic power fails, and every power of a prime p≡±5 mod12 fails. The example 109³ = T_197+T_19 shows the cubic gate can be attained.

**Proof.** Write T_j=((j+1)^3−(j+1))/6 and x,y≥2 for the shifted indices. Put s=x+y and v=x−y. Then
```
24 N = s(s²+3v²−4),     s | 6N.
```
The second assertion follows from 6N=(x+y)(x²−xy+y²−1). Since s≥4, s³/32≤N<s³/6. For N=p^a write s=d p^k with d|6. Thus 1/32≤p^(a−3k)<36. Since p≥37, a=3k. Substitution gives 3v²=(24/d−d²)p^(2k)+4. The two d≥3 cases have negative right side; d=1 contradicts N<s³/6. So s=2p^k and v=2u, with 3u²=2p^(2k)+1. Conversely the square root u is positive and smaller than p^k−1 for p^k≥37 (square both sides), so the only shifted pair x,y=p^k±u is admissible. Modulo p one gets 3u²=1, hence (3/p)=1 as asserted. For p=109,k=1, u=89.

A related positive-height fence for semiprimes N=pq, 29≤p≤q, is q≥(p²−4)/24 whenever N has two positive summands. Indeed q|s would give q²−4≤24p, impossible for q≥p≥29. If p|s then p²−4≤24q, as asserted. If neither divides s, then s≤6, inconsistent with N≥29². This excludes all sufficiently large balanced semiprimes despite local solubility. It does not assert that the Pell condition holds for infinitely many prime cubes.
