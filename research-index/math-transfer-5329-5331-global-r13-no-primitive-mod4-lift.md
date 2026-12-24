# Math transfer 5329–5331: the primitive second-digit obstruction holds across all r=13 tiers

- [5329 / S269](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S269.md): interacting unit-distance core suspension and geometry-sensitive Gram support.
- [5330 / S270](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S270.md): rational minimal rank 17 for the concrete 36-state transfer, distinguished from integer attainment.
- [5331 / S271](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S271.md): arbitrary-child rooted-resolvent seam compiler; ordinary characteristic polynomials do not determine the ordered endpoint state.

The [Wallis overlap correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798074766678239) is a useful comparison: a vanishing linear statistic does not erase the finer correction, and here it is the *next* lower-incidence test that kills the primitive higher digit. This extends [the previously completed fully nontrivial tier](https://github.com/eliottcassidy2000/each-problem/commit/df95f620bf59cf15087cad8e799f2fe1f442d5dc) to a global no-lift theorem.

## Global all-size form

For the singular Johnson rainbow profile (r,1^r) with r=t²+t+1 and t=2^b−1, b≥2, the intersection of the reductions modulo 2^b of the primitive top lattice K and the primitive rainbow zero lattice H consists entirely of *even* vectors. In particular for r=13 (t=3,b=2) no nonzero first-digit intersection residue lifts unchanged to mod 4 in any tier, not merely in the all-nontrivial tier.

Proof. Write j=r−t. The zero lattice over Q₂ is the harmonic level-j raised to level r. Let W_{j,r} be the inclusion raise without factorials, so f=W_{j,r}x for x harmonic at level j. For i≥j the lower-incidence image on an i-set S is
  D_{i,r} f(S)=binom(2r−i−j,r−i) · W_{j,i}x(S).
To see this, group coefficients x_T by |S∩T|, writing z_l for their totals. All lower incidence of x vanishes, so Σ_l binom(l,k)z_l=0 for k<j. Hence z_l=(-1)^(j−l)binom(j,l) z_j. Count the r-sets containing S∪T and sum: the alternating binomial difference gives the displayed coefficient. For i<j the answer vanishes. At i=j and i=j+1 the coefficients are binom(2t,t) and binom(2t−1,t−1), with dyadic depths b and b−1 respectively (the valuation of the central binomial is the number of ones in t). Both i are below r.

If the integral f is in the primitive top reduction at precision 2^b, the all-lower inclusion test makes 2^b divide both images. The first forces x integral, and the second forces U x≡0 mod2, where U raises by one. In binary subset coordinates U is exterior multiplication by the all-ones vector E. Its kernel equals its image (split off E as a basis vector), so x≡U y mod2 for some lower y. But W_{j,r}U=(r−j+1)W_{j−1,r}=(t+1)W_{j−1,r}, even. Thus f≡0 mod2. No approximation or group-projector division is needed. The hypothesis t≥3 matters because the second lower test disappears at t=1.

At b=2, primitivity implies that the full mod-4 overlap is exactly twice the mod-2 overlap: any even common vector can be divided by 2 in each primitive lattice, and the converse is immediate. Consequently the full r=13 dyadic top quotient is determined by just one number, d=dim((K mod 2)∩(H mod 2)). With rank N_K it has d order-two factors and N_K−d order-four factors. No layer beyond two enters because the top eigenvalue is 12.

## Two additional exact tiers at r=13

Keep the eight disjoint 3-cycle Fourier bank and two singleton sites. For s nontrivial triples, the effective graded dimension polynomial is
  (1+z)^(s+2)(1+z+z²+z³)^(8−s),
with middle grade m=13−s. Compute K from grade m minus grade m−1, and H from grade m−3 minus grade m−4 (UD eigenvalue 12 is distance three from the middle). This checks the rational dimensions in the primitive kernel elimination. In the two next tiers, least-valuation elimination modulo 2^12 and a concatenated read modulo 4 gave:
- s=7: ambient 420, K 48, H 84, concatenated unit pivots 84, valuation-one pivots 48, vanishing at 4 0.
- s=6: ambient 744, K 69, H 161, concatenated unit pivots 161, valuation-one pivots 69, vanishing at 4 0.
The local transition rules and elimination are exactly those in the [r=7 odd-order split](https://github.com/eliottcassidy2000/each-problem/commit/8fbff49d519f03eeb69984ede5715f43cc776728), now with B=UD−12. In both tiers *every* first-digit top direction is recoverable. Their multiplicities are binom(8,7)2^7 and binom(8,6)2^6, adding 49,152 and 123,648 order-two factors, respectively. Including s=8, the three known tiers give exactly **179,456 order-two and 4,096 order-four factors**. This is not the full rank census: s≤5 still remains.
