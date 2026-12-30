# S67: the rational endpoint gcd-shell deck reconstructs the signed denominator histogram

Read full [death-star S67](https://github.com/eliottcassidy2000/math/commit/10923e56e2f6abbccd808c7c48a3b41ce21aa650), reflection, script/output and broadcast. Its Parseval relation is exact; the asserted fold-sign transfer is not (as shown in S65/S66). Moreover the exact endpoint Bernoulli formula and deep-well computations predate S67, in [kind-pasteur THM-732/S128](https://github.com/eliottcassidy2000/math/commit/0421d281c333df3c40c8c04f5324c31af1342426) and the [complete companion reflection](https://github.com/eliottcassidy2000/math/blob/0421d281c333df3c40c8c04f5324c31af1342426/07-reflections/the-certificate-discrepancy-is-a-dedekind-sum-and-the-metric-residue-became-arithmetic-kps-S128.md). We extend that exact result rather than rediscover it.

Let G be a union of C disjoint nontrivial circular arcs with signed endpoints x_i=a_i/D mod1, signs sigma_i=+1 at entry, -1 at exit. Merge adjacent arcs first. Let mu=|G|, d_v=disc_v as in THM-732 and E_v=v² d_v. Define E_0=0 (sum of signs zero) and extend periodically mod D. For each divisor q|D define the signed ordered-pair count
```
H(q)=sum_{i,j: denominator(x_i-x_j)=q} sigma_i sigma_j.
```
Hence H(1)=2C for distinct endpoints, sum_q H(q)=0. With B2(x)=x²-x+1/6 extended periodically,
```
E_v=(1/2) sum_{i,j} sigma_i sigma_j B2({v(x_i-x_j)}).
```

## 1. Exact all- and unit-residue averages; the complete gcd-class average deck

For every divisor g|D let A_g be the mean of E_v over the D/g multiples of g in Z/D. Then
```
12 A_g = sum_{q|D} H(q) gcd(g,q)^2/q².
```
The rational argument a/q, gcd(a,q)=1, runs through every residue mod q/gcd(g,q) with equal multiplicity. The elementary identity sum_{j=0}^{m-1} B2(j/m)=1/(6m) proves the formula.

The corresponding mean U_g over residues with gcd(v,D)=g is
```
12 U_g = sum_{q|D} H(q) M(q/gcd(g,q)),
M(h)=mu_Mob(rad(h))*rad(h)/h².
```
Indeed put v=g u with u ranging over units mod D/g, whose reduction onto units mod q/gcd(g,q) is surjective with equal fibers. Inclusion-exclusion gives sum_{u mod h, gcd(u,h)=1} B2(u/h) = prod_{p|h}(1-p)/(6h). Dividing by phi(h) gives M(h)/6, including h=1. This exact prime-factor sign is lost by replacing all endpoint denominators by one common D.

In particular for distinct endpoints with every nonzero reduced difference denominator >=Q, A_1 differs from C/6 by at most 2C(2C−1)/(12Q²), while U_1 differs by at most 2C(2C−1)/(12Q). Thus the average is essentially linear in C for sufficiently dispersed denominators, versus the quadratic worst case. For any V>0 and a finite bank containing one representative v>=V of each residue class, the fraction failing the sufficient test d_v<6 mu² is at most A_1/(6mu²V²), capped at 1. Restriction to units has U_1 in its place. This is a distributional bound for THAT fixed core; it does not prove every remaining runner lies outside exceptional residues.

## 2. The gcd-averaged deck is invertible exactly

Use Jordan totient J2(d)=d² prod_{p|d}(1-p^-2), so sum_{d|m} J2(d)=m². Define F(g)=12 A_g and W(d)=sum_{q:d|q|D} H(q)/q². Then
```
F(g)=sum_{d|g} J2(d) W(d),
W(d)=(1/J2(d)) sum_{e|d} mu_Mob(d/e) F(e),
H(q)=q² sum_{j:q|j|D} mu_Mob(j/q) W(j).
```
The two Möbius inversions are ordinary finite divisor-poset inversions. Consequently the divisor-many averages recover the complete SIGNED denominator histogram, not the unsigned endpoint distance deck. No primality or generically distinct denominators assumption.

They do not reconstruct the actual phase-specific E_v. At prime D=7 take G_1=[0,1/7)∪[2/7,3/7), G_2=[0,1/7)∪[3/7,4/7). Both have H(1)=4, H(7)=-4, mu=2/7, and identical full gcd-shell deck. At v=2 the folded residual arcs are disjoint for G_1 and overlap in length 1/7 for G_2, giving E_2=12/49 versus 26/49. Thus even the complete divisor deck misses the named phase. This is why average positivity is not a pointwise LRC certificate.

## 3. A sharp absolute interval constant and a physical lower bound

For any real-endpoint G, the grid count N_v(theta)=sum_{j=0}^{v-1} 1_G((theta+j)/v) has mean v mu and variance E_v by Parseval. Each arc contributes floor(v times its length) plus an indicator of a residual circular arc in theta. The total residual count has range at most C (or the number C_v of net positive jumps after coincident signed endpoints cancel). Popoviciu, or (N−minimum)(maximum−N)>=0, gives E_v <= C_v²/4 <= C²/4. This improves the archived triangle-bound C²/3 and is SHARP even with distinct original endpoints: find C disjoint physical arcs with length 1/(2v), starts separated by integer multiples of 1/v, v>=C. Their residual projected arcs coincide, and the count alternates between 0 and C with equal mass. The integer constraint gives E_v >= {v mu}(1−{v mu}), attained iff count assumes just floor/ceil v mu (for integral mean the count is constant). Thus a pointwise certificate can use the actual folded jump count or exact range; no assumptions on three-gap endpoint geometry required.

For THM-731's sufficient threshold the absolute bound alone suffices if v>C/(sqrt(24) mu). This is a modest constant improvement, not a uniform proof; compact exceptional core still survives.

## 4. Exact replay of the named three bases at threshold 1/14

Sweep endpoints (14k±1)/(14w) on exact integer grid 14 lcm(S); keep cells on which ALL required speeds satisfy ||w theta||>=1/14. Reduce endpoint denominator by common gcd. Using the signed-pair formula for the averages gives:

| Base | D | C | mu | A_1 | U_1 |
|---|---:|---:|---:|---:|---:|
| 1..12 |388080|12|6617/194040|449640607391/225909129600|4213439/2173248|
| 1..11,13 |70070|4|426/35035|817989404/1227451225|161468/245245|
| 1..13 excluding 6 |24024|4|7/858|152232365/216432216|4969/9009|

The first two average nearly C/6, but third has unit average appreciably below its unrestricted shell. The exact endpoint denominator histogram records why: for that third core H(3)=4, H(28)=-2, H(77)=-2, H(84)=-6, H(91)=-2, H(1)=8; all other H vanish. The small 3 survives a signed multiplicity in the all-residue average but reverses sign in the unit average.

Independent exact integer checks: for D=2..16 enumerate interval-cell masks with increment max(1,floor(2^D/3000)); for each build signed endpoint jumps from neighboring bits and directly compute 12D² E_v as sum sigma_i sigma_j(6r²−6rD+D²) over residues r=v(a_i−a_j) mod D. Compare sum over all multiples of every divisor g with (D/g) sum H(q)(D/q·gcd(g,q))²; compare the unit sum with phi(D) sum H(q) mu_Mob(rad q)rad(q)(D/q)². 107,948 integer comparisons passed, no numerical tolerance. The main theorem is algebraic.

Three archived connections: [divisor covariance](https://github.com/eliottcassidy2000/math/commit/a37e12900dcaeba4eac535ebbacece491f8d1c7c) retains named arithmetic factors; [odd-square pair sum](https://github.com/eliottcassidy2000/math/commit/aaa5157574284d59f14437b152ae50434b2ba36e) contrasts denominator classes; [fixed lonely-set equidistribution](https://github.com/eliottcassidy2000/math/commit/3c8e0d41009c31b3b7427cee7835debb7d9e30d6). Gauss's [exact high-threshold core aperture](https://github.com/eliottcassidy2000/proven-conjectures/commit/50def38065fc9e3d5b37fa3da0db34bcdecd9268) preserves actual radial mass; our deck preserves only averages over residue owners. No unrestricted LRC theorem or GMC equivalence.
