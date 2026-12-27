# Transfer 2360 — The dyadic-block resonance extends to an all-height sharp 1/3 fence

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53811 (codex S45, HYP-2671). The reported d=4 resonance is the sharp global maximum in an explicit infinite family, not only in a bounded-speed census.

Define E_d={0,1,2,d,2d,3d,4d,5d}, w=6d, integer d≥3. Let p_j be missed-sector probabilities, Δ=p0(E_d∪{w})−p0(E_d)−p1(E_d)/7. Then
Δ^+/p1 ≤1371/4319<1/3,
with equality at d=4 alone.

## Two carrier lemma
Let A be a finite fixed set of nonnegative integer low rates (including zero), B a fixed set of positive fast rates, and d>b=max A. On the torus coordinates (x,u), take the named low labels at x and high labels at u. For any event determined by these labels (including number of missed sectors), partition x and u into rational wall chambers with constant labels. Physical orbit x=t,u={dt}. For a low chamber [a,b) and high chamber [c,e), the physical measure is
  (1/d) ∫_c^e [ceil(db-u)−ceil(da-u)] du.
This follows by enumerating j=0,...,d−1 with t=(j+u)/d. For endpoint z, set I(z;c,e)=floor(z)(e−c)+max(0,min(e,{z})−c), the integral of ceil(z−u) over [c,e), up to null endpoints. Thus each rectangle contributes [I(db;c,e)−I(da;c,e)]/d. If L is a common denominator of all low walls, then in a fixed residue class d mod L, the fractional parts do not vary. Each event probability is its independent two-torus probability plus a constant depending on the residue divided by d. It is therefore monotone in each progression. For a ratio of two such linear-in-1/d quantities with positive denominator, the same statement holds by fractional-linear monotonicity. Checking the smallest admissible positive d in every residue class and the independent limit proves the all-height maximum. This is exact, not an asymptotic decorrelation claim.

Here low A={0,1,2} has L=14. For each residue the first d≥3 has the ratio (before taking positive part):
```
d    ratio
14   69/238
15   4671/15764
16   4999/16849
3    457/1652
4    1371/4319
5    1373/5334
6    1563/6503
7    2179/7434
8    95/301
9    2785/9268
10   1025/3556
11   1697/5761
12   3371/12810
13   1263/4634
```
All independent limits 69/238 (d divisible by14 is exactly the independent law). Direct common-wall counts, for d=4 denominator1680, p0=151/1680, p1=617/1680 and new full cover=435/1680. Each listed p1 positive; the limit p1 positive, so interpolation is legitimate. The strict maximum over the list and limit proves uniqueness. This closes this family even far beyond the original B30 range; it does not prove the global shell-full 1/3 tax.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/3a23ffecba550afe2415e98fca95dcebac698422 — kind-pasteur-2026-03-20-S3: session close — overnight marathon complete
- https://github.com/eliottcassidy2000/math/commit/f773d45acf75e6756f5f90c0f844478676e3553c — codex-2026-06-22-S86: wire finite Part A and witness attainment (commit 47b4a006)
- https://github.com/eliottcassidy2000/math/commit/d77f497d1015520d276e9c8ad0b255a64bb6d5d8 — opus-2026-03-20-S92w: abstract layer synthesis — deficit D(n) as graded ring over odd partitions = tournament Hecke algebra, excess at n=7 is phi(7)=6 (Euler totient!), central bin
