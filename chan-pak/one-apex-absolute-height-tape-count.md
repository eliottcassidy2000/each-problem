# Absolute height counting for strong unit-apex tapes

This is an absolute-height companion to the [linear-size modular selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798227210776999) and the [binary rectangle inverse](https://github.com/eliottcassidy2000/each-problem/commit/2f6bca4783ba1e077b5c7c7bfe90729496a68cf0). Write p=u−1 for the even integer whose ordinary binary expansion is the unit-apex tape, so p≥2 starts in 1 and ends in 0 and its board is strong. Its height F(p) obeys
```
F(0)=1, F(2a+1)=F(a), F(2a)=F(a)+a+(a mod 2) for a≥1.
```
Count **tapes with multiplicity**, not distinct Hamilton values or isomorphism classes.

**Theorem.** N(Y)=# {even p≥2 : F(p)≤Y}=(log 2)Y+O(√Y). In particular for all large Y and every interval contained in [Y,2Y] of length at least C√Y for a fixed sufficiently large C, some strong unit-apex tape height lies in the interval. This does not give exact coverage of all odd heights.

## Product geometry on one bit shell

For p of length ℓ put B=2^ℓ, write its bits from least to most significant as b_i, and let Q(p)/B=Σ_i (1−b_i)/2^(i+1) be the reverse-complement fraction. Unroll the recurrence:
```
F(p)−1=Σ_i (1−b_i)( floor(p/2^(i+1)) + b_(i+1) ).
```
Here the top bit is 1 so the last term vanishes; set the unused b_ℓ to zero. Consequently F(p)=pQ(p)/B+O(ℓ) with an absolute constant. The two factors (p/B,Q(p)/B) belong to [1/2,1)^2. Taking the first floor(ℓ/2) bits of p and the first ceil(ℓ/2) bits of Q fixes all bits of p. Consequently the B/4 allowed tapes have exactly one point in each corresponding rectangular dyadic cell of the square. The mesh is O(B^−1/2).

Let F_prod be the distribution function of UV for independent uniform U,V on [1/2,1]. Comparing product values inside each cell changes them by O(B^−1/2), and the recurrence discrepancy adds only O(ℓ/B) after division by B. The product distribution has bounded density, so the shell count is (B/4)F_prod(Y/B)+O(√B), uniformly in Y. In fact its density is 4 log(4z) for 1/4≤z≤1/2 and 4 log(1/z) for 1/2≤z≤1; this follows by integrating 4 du/u on the allowed u interval.

## Summing shells cancels the dyadic phase

Take all dyadic B with ℓ≥2. Those far above Y do not contribute, since F(p)≥B/4−O(log B); summing the shell error through B≤8Y gives O(√Y). For the continuous main term, at a height y∈[x,2x) where x is dyadic and y≥2, only B=2x and B=4x have positive density. Their contributions are respectively log(2x/y) and log(y/x). The sum is *exactly log 2*, including the limiting values at the seams. Thus integrating gives the asserted count; changes below y=2 enter only the constant remainder. Subtracting two estimates gives the short-window conclusion with the same uniform error. On average there are 2 log 2 tapes per odd target, which allows but does not force full odd coverage.

Reproducible integer census (scan p even below 8Y, sufficient for these Y by the shell lower bound):
```
256: 175
1024: 709
4096: 2835
16384: 11359
65536: 45427
262144: 181719
1048576: 726841
```
A natural next test is whether the two contributing shells jointly bound the number of repeated height fibers in short *integer* windows. The present product approximation does not read those collisions.

Archive lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) motivates an actual continuous carrier rather than a heuristic density; [crown borrow tensor cuts](https://github.com/eliottcassidy2000/math/commit/3ca488d4f5b80544dd8585d6089a29bb73933f0a) makes the omitted binary carry explicit; [fixed versus varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) contrasts an exact phase relation with a scalar count. Here the two dyadic phases cancel for tape multiplicities even though absolute target coverage is unknown.
