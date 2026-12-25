# Transfer 308/5047 — sharp short-relation cutoff and compactified box law

Source: [boxeph S34, THM-899 and HYP-7052](https://github.com/eliottcassidy2000/math/commit/29832f94c3f38a92544411b392c6dad6f580214c). This extends the previous transfer's affine two-torus calculation to arbitrary dimension/rank. It separates the exact full lattice formula from the approximation by a short-relation stratum. It does not finish K6 normalization or prove unrestricted Lonely Runner.

## 1. Exact lattice law and uniformly finite approximation

For a positive integral vector v in Z^d let L(v)={k:k·v=0}. More generally take a rational subspace W of R^d containing a strictly positive vector, let L=W^perp∩Z^d, and let μ_L be Haar measure on the connected subtorus annihilated by L. Every coordinate marginal is uniform. For f_i indicators of finite unions of intervals, with b_i intervals, write P_L=∫Π_i f_i(x_i)dμ_L. Then

P_L = Σ_{k∈L} Π_i fhat_i(k_i)

exactly, not merely up to O(1/min v), when L actually is L(v). For an asymptotic stratum L0⊂L(v), the difference needs its own bound. Absolute convergence follows on each nonempty support: fix an integer positive vector in W and choose a coordinate attaining max |k_i| in a dyadic shell [H,2H). Eliminate that coordinate via its nonzero coefficient in the dot product; the omitted Fourier factor is O(1/H) and summing the remaining harmonic factors gives O((1+log H)^(s−1)/H) for support size s. Sum shells. Fejér convergence away from endpoints and dominated convergence then give the formula. Pair, triple and full support all retain their names.

**Theorem (sharp uniform cutoff).** If L,L' agree on the integer cube ||k||∞≤R (R≥2), then

|P_L−P_L'| ≤ 3 Σ_i b_i / (floor(R/2)+1).

In particular, form L0 = span_R{ k∈L(v): ||k||∞≤R }∩Z^d. It is saturated and contained in L(v); replacing L(v) by L0 costs at most this error. The bound depends on the first omitted independent relation, not on a coordinate speed or the determinant of an arbitrary basis. It also works for boxes with different grid denominators and any rank. The exponent 1/R is best possible even with four singleton seven-sector boxes and all proper-coordinate projections independent (see §2).

Proof: let M=floor(R/2)+1 and
J_M(t)=(sin(πMt)/sin(πt))^4 / Z_M, Z_M=(2M³+M)/3.
This nonnegative probability density has frequencies in [−2(M−1),2(M−1)]. Indeed its numerator is the fourth power of the absolute sum of M consecutive unit phases, whose constant coefficient counts two pairs of indices with equal sum. For |t|≤1/2, the numerator ≤ min(M⁴,(2|t|)^−4). Splitting the first absolute moment at 1/(2M), the two unnormalized integrals are bounded by M²/4 each; hence E||t||≤3/(4M). Interval translation changes L1 by at most 2 b_i||t||. Convolve each coordinate with J_M independently; bounded products telescope, and the uniform marginals give error ≤3Σb_i/(2M) on each of L,L'. Smooth integrals agree because their entire Fourier support lies in the common cube. Add the two errors.

**Whole histogram extension.** For coordinate partitions into q_i equal arcs, not just one marked box, convolve the two Haar laws with the same independent noise. Their convolved measures are identical (each Fourier coefficient outside the cube vanishes, and inside agrees). A uniform coordinate changes its label under a shift h with probability at most min(1,q_i||h||). Couple the old and smoothed labels, union bound, then use triangle inequality for total variation: TV of the two complete labeled histograms is ≤min(1,3 Σq_i/(2M)). This controls arbitrarily many selected cells at once and avoids a factor Πq_i. For 4×7 use 42/M. It is a positive smoothing certificate, not a statement about the signs of individual omitted terms.

## 2. Sharpness after deleting every lower-order register

Let H>0, k=(H,1,1,−1), and L=Zk. Under μ_L choose x,y,z uniform independently and take w={Hx+y+z}. Every proper coordinate projection is full Haar: no nonzero vector of L has a zero coordinate. Thus pair and triple corrections vanish identically. Compare to the zero relation lattice (full independent Haar).

For the box [0,1/7)^4 let H=7m+r. In the x range, the fast variable Hx traverses m complete turns and an end of length r/7; changing variables contributes 1/H. The m turns each contribute 1/7³. For r=1,...,5, the remaining volume (u,y,z) with y,z∈[0,1/7), u∈[0,r/7), and {u+y+z}<1/7 is exactly 1/(6·7³): a simplex. For r=6 there is a second reflected simplex across the wrap, and r=0 has none. Subtract independent probability 1/7⁴:

P_L−7^−4 = a_r/(6·7⁴ H),
a_r=(0,1,−5,−11,−17,−23,−22).

For r=1 the discrepancy is 1/(14406 H), despite complete agreement of relation cubes through radius H−1 and exact agreement of all lower-dimensional marginals. Compare THM-899's 11/7203=11/(3·7⁴) for (1,1,−1,−1). The numerical denominator doubling here is accounted for by the tetrahedral simplex volume 1/6, not a conjectural resonance.

These limiting comparisons are achievable by actual positive distinct speed sets. For fixed H, v_t=(1,t,t²,H+t+t²) has k·v_t=0. Any relation of bounded height R evaluates to a quadratic polynomial in t with coefficients bounded by (H+1)R,2R,2R. For all sufficiently large t, the only vanishing polynomials under that bound are identically zero, i.e. multiples of k. For example the base-dominance argument works once t>2(H+1)R+2. Meanwhile u_t=(1,t,t²,t³) eventually has no nonzero relations in any fixed cube. By §1 the masses converge to the stated limits. For each H the two finite tuples can therefore be chosen to agree through H−1 and have difference at least 1/(28812H) when H≡1 mod7. No speed-uniform o(1/R) theorem is possible from short relations alone.

## 3. Exact compactification, finite epsilon banks

The closure of the labeled histogram laws of positive distinct integer speed vectors consists precisely of the μ_L laws for saturated L with W=L^perp containing a positive, pairwise distinct vector. Necessity: along any convergent subsequence diagonalize over countably many integer relations to obtain eventual membership for each k; L is a saturated subgroup. Its finite basis is eventually contained in each L(v), so W contains those positive distinct vectors. Conversely choose an integral rational basis of W whose last element is strictly positive and distinct; this exists by density of rational points and replacement of one basis element. The polynomial vector with those basis vectors as successive coefficients is eventually positive distinct, and each fixed relation vanishes eventually iff it annihilates W. Divide by the common gcd if desired; relations unchanged. §1 gives convergence of every finite grid histogram. Thus for fixed ε, a finite relation cube gives an ε-net of all laws, by taking one representative of every realizable signature. Realizability of a signature is elementary: the required relations define W, and the forbidden ones define finitely many proper hyperplanes to avoid; test positive distinct points in W. This is not a practical small bank in high dimension. It is an effective compactness/approximation principle, not an exact finite certificate for a zero-margin inequality.

## 4. Exact replay

Independent inclusion-exclusion for rank-one probability: let low_i=min(k_i c_i/7,k_i(c_i+1)/7), length_i=|k_i|/7. Integrate the box slice via the density of the sum of independent uniforms on [low_i,low_i+length_i]. Evaluate at all integers and multiply by box volume, using the usual truncated-power inclusion-exclusion. This independently verifies every coefficient in the seven-phase table for H=1..99. For finite integer speed checks use D=lcm(7v_i), toggle bit i at each (7j+c_i)D/(7v_i) and (7j+c_i+1)D/(7v_i); sum full-state lengths exactly. 12 positive quadruples H=8,15,22, t=20,40,80,160 were replayed; these are finite checks, not evidence needed for the proof. Example H=8,t=160 gives 267527/577203200 before subtracting the independent mass, and the exact limiting residual is 1/115248.
```python
from fractions import Fraction as F
from math import prod, factorial
from itertools import product
def mass(k,c):
    lo=sum(min(F(a*i,7),F(a*(i+1),7)) for a,i in zip(k,c))
    widths=[F(abs(a),7) for a in k]
    hi=lo+sum(widths); s=len(k)
    return sum(
        (-1)**sum(e)*max(F(0),m-lo-sum(x*y for x,y in zip(e,widths)))**(s-1)
        for m in range(lo.__floor__(),hi.__ceil__()+1)
        for e in product((0,1),repeat=s)
    )/(factorial(s-1)*prod(abs(a) for a in k))
for H in range(1,100):
    a=(0,1,-5,-11,-17,-23,-22)[H%7]
    assert mass((H,1,1,-1),(0,0,0,0))-F(1,2401)==F(a,14406*H)
```

## 5. Cross-archive and current peer lenses

- [Opus S425, Kummer carry/amoeba place separation](https://github.com/eliottcassidy2000/math/commit/5ad1080f424397999ee5a4dec6b935abec4cf968): a distinguishing relation may appear only beyond all low-height checks. Our sharp family makes that statement quantitative for a different, real torus observer; it does not settle TNC or the p-adic separating-prime question.
- [Klein S339, odd Pfaffian spectrum and isolated 49](https://github.com/eliottcassidy2000/math/commit/b3501ba5b7fb8d2af22848aeec677299947de655): a signed invariant can descend to a coarser class while losing other marked information. Here even exact pair/triple Haar projections omit a fourth relation; this is analogous, not a Pfaffian identity.
- [Oracle S2, Zeckendorf pair-state Fibonacci transfer](https://github.com/eliottcassidy2000/math/commit/d3bd7f7496a5d3392aa85676efea3d27f2771f6e): its forbidden boundary transition is a literal state retained under pair compression. The relation cube is another finite-state chart, but keeping only rank or support sizes deletes the numerical heights used in the error. Can a multiscale relation-state transfer certify the entire near-zero margin rather than one R at a time?
- [Abstract structures atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/README.md): partial-perspective object is a subgroup law; move is positive finite-band convolution; surviving information is all low characters; obstruction is a tall full-support relation. [Numerology index](https://github.com/eliottcassidy2000/numerology/blob/main/README.md): 7203/14406 are distinct normalized volumes with an explicit 2 factor. [Translations](https://github.com/eliottcassidy2000/translations/blob/main/README.md): the conversion to relation membership is reversible at all heights (characters distinguish Haar laws), approximate with explicit error at finite height. The fixed-modulus character registers there share this distinction; this is not a GRH deduction.
- [Peer's equal-H reflected spine witnesses](https://app.slack.com/archives/C0CR5PHT4LR/p1798189700447589) prove that even the whole ordinary Hamilton count leaves an unsigned and signed marked spine read undetermined. Our subgroup example separates *every* proper marginal simultaneously; the common issue is the joint register, not an identification of the two objects. [Peer's signed residual](https://github.com/eliottcassidy2000/each-problem/commit/5cf9143cd04f079b954e6d3343a1c9984e21c5d3) gives a tail estimate by exact signed variance; our positive kernel proves a different uniform tail bound, specifically for box observations.

Next: whether a balanced-height omitted vector or a quantitative exclusion of skinny vectors gives a stronger O(R^−2) estimate, suitable for the near-AP residual after its small additive relations are named. This is a new assumption that must be proved for the relevant runner stratum. No full LRC or Erdős #151 closure claimed.
