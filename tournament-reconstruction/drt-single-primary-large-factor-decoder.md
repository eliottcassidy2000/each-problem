# One large prime-power bank recovers a doubly regular tournament up to converse

Let \(n=4m-1\) and let q be a full prime-power factor of n. If \(q^2>n\) and \((q-1)^2>n-3\), then the rooted q-primary vertex marks by themselves determine the labeled doubly regular tournament up to whole-graph converse. In particular this holds for \(n=3q\) (q must be 1 mod 4, hence q≥5). One named arc fixes the remaining choice. This extends the [integral boundary norm](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) and answers the single-primary distance question; it is not an efficient decoder.

The marked q-kernel consists of \(z\in\Lambda\) with \(L^\top z\) constant mod q, where \(\Lambda\) is the integral sum-zero lattice. This follows from \(L^{-1}=L^\top/(nm)\), \(m\) a q-unit, and the dual lattice condition at q that coordinate differences be divisible by q. Test tournament-column vectors (diagonal \(k=(n-1)/2\), exactly k negative unit entries, else zero) for membership in that kernel. The actual columns belong. The converse columns belong as well, since \(L^\top L^\top=L^\top(nI-J-L)\) is constant mod n on the coordinate columns. Let z be a candidate minus the true column at j, and let d be its number of positive entries (also its number of negative entries). Its j-th coordinate is zero. For candidate minus the actual column, the positive entries are true incoming neighbors of j (entries of the actual column are −1 there), and the negative entries are true outgoing neighbors of j. Then \((L^\top z)_j=-d\) and every coordinate of \(v=L^\top z\) is congruent to \(-d\pmod q\). Thus writing \(v=-d\mathbf1+q\ell\) and using sum zero and the norm identity yields \(q\mid d(d+2m)\), as in the seminar trade test. Since q is an odd prime power and \(2m\) is a q-unit, \(d\equiv0\) or \((q-1)/2\bmod q\).

The additional literal identity is
\[
 \sum_{i:\,z_i\ne0}|v_i|=nd .
\]
In fact v has the same sign as z on its nonzero support: at a positive site, \(v_i\ge k-(d-1)\ge1\), and vice versa. Summing over the two d-site signed shores, same-shore incoming edges total \(2\binom d2\), and cross-shore edges contribute positively to the absolute sum with total \(d^2\), giving \(2kd-2\binom d2+d^2=nd\). Meanwhile \(\|v\|^2=2nmd=dn(n+1)/2\).

**First residue, \(d\equiv0\bmod q\), \(d>0\).** The 2d magnitudes on the support are multiples of q and average n/2. Since n/q is odd, the two neighboring q-multiples have distance q/2 on either side. The chord of x² between them is a lower bound on the q-grid, so the support's squared sum is at least \(d(n^2+q^2)/2\). The exact squared sum above forces \(q^2\le n\). This excludes d=q at n=3q without any special triangle count.

**Second residue, \(d\equiv(q-1)/2\bmod q\).** On either sign shore each magnitude has distance at least 1/2 from n/2: the positive and negative magnitudes are in the grids with offsets +1/2 and −1/2 about n/2. Their mean is n/2, so the signed support contributes at least \(d(n^2+1)/2\) in squared norm. At the marked zero coordinate j the squared contribution is \(d^2\); at all other zero coordinates it is at least \((q-1)^2/4\) by the congruence. Comparing with the norm leaves
\[
 (n-2d-1)\big((q-1)^2-2d\big)\le0.
\]
Unless \(d=k\), this forces \(2d\ge(q-1)^2\). In that case \(2d\le n-3\), impossible under the stated bound. Thus the only candidates are the true column and the full reversal. A choice for one column fixes every other column by its named arc to that vertex, so there are exactly two compatible labeled presentations, including the converse.

For smaller primary factors these arguments still bound deviations: a nontrivial zero-residue trade needs \(q^2\le n\), and a non-converse trade in the other residue needs \(2d\ge(q-1)^2\).
