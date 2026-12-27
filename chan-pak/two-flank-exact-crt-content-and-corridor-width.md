# Exact two-flank CRT image for a central tournament corridor

The [one-flank theorem](https://github.com/eliottcassidy2000/each-problem/commit/3479aa0799ee0fdd5a25bfe61b86c3dcc4b17174) uses gcd(h,U−h)=1. The [complete through-nine census](https://github.com/eliottcassidy2000/each-problem/commit/557a6b15908d63d4a519e09b4655a2c9d3f2aad8) naturally raises a stricter question: which residue classes remain missing when BOTH flanks, their parity marks, and a whole central corridor are allowed?

Let h,Q be the root-deletion Hamilton and ordered two-cover counts, and use the literal [two-flank formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session276_corridors_20261112/digits/PROOF.md):
```
F_H(A,B)=H+h(g(A)+g(B))+bA+aB+QAB-e(A mod 2)-c(B mod 2),
a=U-h, b=V-h, c=d-h, e=e_root-h, g=f-1.
```
Put D=gcd(h,a,b,Q), necessarily odd. Fix the flank parities A≡r,B≡s mod 2. For N=2^k M with M odd the exact set of output classes is all odd classes on the dyadic shore and, on the odd shore, the single congruence
```
F_H(A,B) ≡ H-e r-c s    mod gcd(D,M).
```
There are no other restrictions or higher-lift obstructions. A single H is therefore universal with these flanks iff D=1, or D=3 and both c,e are nonzero mod 3.

## Why the four congruences are exact

Take A=2w+r and B=2z+s with w,z divisible by 2^q, q≥max(k,2). The [positive CRT compiler](https://github.com/eliottcassidy2000/each-problem/commit/0dd3606fe733997ef699ad1089f3bf03781e6a5f) lets us steer (w,g(w)) and (z,g(z)) independently mod M, while retaining any chosen even g(w),g(z) mod 2^q. Since g(2w+r)=g(w)+(1−r)(w+(w mod2)), this is precisely independent control of A,B,g(A),g(B) mod M, and on the dyadic shore A,B are fixed to r,s and g(A),g(B) retain arbitrary even values. The dyadic constant is odd by the literal formula at A=r,B=s, and h is odd, so every odd dyadic class occurs.

On a prime power p^ell on the odd shore, remove the constant mark, and divide by p^t, with t=min(ell,v_p(D)). If t<ell at least one reduced coefficient in h,a,b,Q is a unit. When it is h, choose the digital count. Otherwise if a or Q is a unit, choose A so the coefficient of B is a unit (at most one residue of A is forbidden when Q is a unit). If neither is a unit, b is, so set B=0 and choose A. Hence the full compatible prime-power coset is attained for the SAME fixed flank parities by CRT. Conversely divisibility by p^t is automatic. With both parities available the only four marks mod D are 0,−c,−e,−c−e; since D is odd these cover iff D=1 or the stated D=3 case.

The flanks have h=1 and preserve the central difference exactly. For a strong center, each nonempty left flank reaches all its own nonroot vertices from the root and feeds the center by the forward ordinal arcs; the converse right flank receives from the center and returns to the root. Thus all witnesses are strong (empty flanks are identities).

## Whole corridor, and two actual examples

If the central choices are H0+2j, 0≤j<w, the full output is universal precisely when w is at least the largest cyclic gap between the distinct marks
```
{0, -2^(-1)c, -2^(-1)e, -2^(-1)(c+e)}  in Z/D.
```
This just normalizes the union of four cyclic intervals of length w (mod D); checking M=D supplies necessity and every other modulus follows by projection. It is a *selectable member* result, not a theorem that the lower end of the entire run can be specified mod D. In particular the actual order-seven 135/137/139 triple (D=3, c≡e≡0) already supplies a three-choice common interface with a selectable member at every odd residue modulo every modulus, even though its base is stuck mod 3. The same applies to the ten documented order-nine triples.

A genuine new pair where BOTH plain one-sided consumers fail mod 5 is the strongly connected rooted pair
```
(158,508,440,112,224,449,389,8,153)
(174,508,440,112,225,448,389,8,153)
H=857,859; (h,Q,K,U,V,d,e_root)=(95,2552,0,2065,985,33,95).
```
Here gcd(h,a)=gcd(h,b)=5 but D=1 because Q=2552. In fact fixing the single even left word A=2 produces H_lower=2827+95g(B)+7074B for even B, and gcd(95,7074)=1, so this repair is already achieved with one fixed left pad and one steerable right flank. Both matrices still differ by exactly 2E14. The masks were found by an independent exact replay of the through-nine census; four oriented pair profiles there have this two-side-only property, all with h=95 and Q=2552.

The parity-only D=3 branch is also realized: the four-site strong diamond with masks (2,4,9,3) has H=5, h=3, Q=12, (a,b,c,e)=(3,6,−1,−2). Its even-only flank slice stays fixed mod 3; the two parity marks alone free all three residues. This is a singleton center, not a same-interface pair claim. Direct rooted DP and literal two-flank extension agreed on 896 checks against the inherited formula across several small and nontrivial cores.

Three archive comparisons:
- [Bilinear residue misses](https://github.com/eliottcassidy2000/math/blob/78c462fb63aa16ec3193b977f984be4d7c04424b/04-computation/experiments/chanpak_exploratory_20261104/f1_miss_residues.c): price the product coefficient on the same physical branch rather than treating both flank projections independently.
- [Cyclic interval repair](https://github.com/eliottcassidy2000/math/blob/a070108c4337feddbe81aa8626ac75d116183415/05-knowledge/results/shannon_mixed_gain_cycles_cyclic_interval_carry_exact_spectrum_20261211.md): once the exact cosets are known, a maximum cyclic gap, not the number of classes, controls the needed width.
- [Dyadic selector seed check](https://github.com/eliottcassidy2000/math/blob/ea8dc047f5ff92244ab3612d575fd716aa5a61e1/05-knowledge/results/session192_surprising_approaches_20261105/dyadic/seed_check.py): the arithmetic selector is only useful after the literal masks and the physical continuation are checked.

No exact absolute count filling, primitive-width enlargement, or full Chan–Pak proof follows.
