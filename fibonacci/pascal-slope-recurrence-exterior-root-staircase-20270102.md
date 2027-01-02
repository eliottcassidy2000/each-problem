# S169 — exact unit-circle root staircase of the Pascal-slope carry recurrence

Source: [actual S169 Farey–Fibonacci additive-basis session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46847-L46878) and its [actual scout code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/farey_fibonacci_additive_basis_s169.py). The code records the Pascal-slope counts a_d(n)=Σ_k binom(n−(d−1)k,k), satisfying a_d(n)=a_d(n−1)+a_d(n−d), with d=5 labelled the plastic-number slope and d=6 a post-Pisot warning. We give the exact all-degree spectral distinction, including the full pattern of unit-circle crossings.

## Theorem

For every integer d≥1, the characteristic polynomial

    P_d(z)=z^d−z^(d−1)−1

has exactly

    1+2 floor(d/6)

roots strictly outside |z|=1, counted with multiplicity. It has two roots on the circle precisely for d≡5 (mod 6), namely exp(±iπ/3), and none otherwise. The remaining roots lie strictly inside. Thus the polynomial has a single outside root at d≤5 (with a cyclotomic pair at d=5); it first has three outside roots at d=6, and gains two further outside roots at each multiple of six. The outside-root proportion tends to 1/3.

This is a statement about the full characteristic polynomial, not an assertion that the dominant root is non-Pisot whenever the characteristic polynomial has several irreducible factors. We do not assume an irreducibility theorem for the remaining factor.

## Proof by an exact radial crossing

Deform P_d to z^(d−1)(z−1)−c for 0<c≤1. For sufficiently small positive c there is exactly one exterior root: the simple root near z=1 moves outward on the positive real axis, and the other d−1 roots tend to zero. This also includes d=1 directly.

On the upper semicircle write z=exp(iθ), 0<θ<π. We have

    z−1=2 sin(θ/2) exp(i(π/2+θ/2)).

Consequently a root on the circle for positive c has phase condition

    (d−1/2) θ + π/2 = 2π k,

and c=2sin(θ/2). For c≤1, θ≤π/3. The positive integers k giving crossings strictly before c=1 therefore satisfy

    θ=(4k−1)π/(2d−1),       k < (d+1)/6.

Their number is exactly floor(d/6). Equality k=(d+1)/6 occurs iff d≡5 mod6. The lower semicircle gives conjugate counterparts. Neither +1 nor −1 is a root for 0<c≤1.

Each crossing is simple and outward. Logarithmic differentiation of c=z^(d−1)(z−1) yields

    (1/z) dz/dc = [c(d−1+z/(z−1))]^(-1).

At |z|=1, z≠1, the real part of z/(z−1) is 1/2. Hence the denominator is nonzero, and the real part of the displayed derivative is positive. This is exactly the derivative of log |z| at the crossing. As c increases, the exterior root count is locally constant except at the listed outward crossings, where it increases by two. A crossing at c=1 itself contributes two unit roots, not exterior roots. This proves the exact counts.

## Plastic and Fibonacci interpretation

For d=5,

    z^5−z^4−1=(z²−z+1)(z³−z−1).

The unique positive exterior root is therefore the plastic constant, and the other roots on the unit circle are precisely the cyclotomic factor Φ_6. For every later d≡5 mod6 the same cyclotomic factor appears exactly once, since the two crossings are simple. Thus the d=5 label in the scout is a literal factorization; d=6 really is the first change in the full spectral geometry, not an inference from decimal approximations.

The slope counts have a useful exact combinatorial normalization: a_d(n) counts tilings of n sites by tiles of sizes 1 and d, with the number of size-d tiles marked by the binomial coefficient. If one instead uses gap-d binary strings of length L, the count is a_d(L+d−1), with initial values 1,2,...,d. This shift must be retained before interpreting the same recurrence as address counts.

For reference the exterior counts at n=1..18 are 1,1,1,1,1,3,3,3,3,3,3,5,5,5,5,5,5,7; the unit roots occur at 5,11,17. All are derived from the preceding exact crossing formula, not numerical root approximations.

Connection to finite-rank exponential factor research: this family supplies explicit algebraic clock spectra with a sharp cyclotomic seam. Merely sharing a growth constant or counting low-order carries does not establish multiplicative dependence, does not put arbitrary integer factors into a fixed-rank group, and does not provide Sierpiński prime witnesses. Likewise no inference about Goldbach or LRC follows solely from the spectral staircase.
