# A third jet removes the logarithm, and a sharp finite-type window

Inputs: [Xiangyu Wang, v2, §§2–3](https://arxiv.org/html/2611.41762v2), in particular Lemmas 2.2 and 2.3 as stated. Starting point: the [centered-slab argument](https://github.com/eliottcassidy2000/each-problem/commit/718a378efd1409f33d3c1c5cdae450512b10caa3) following the fixed-gap count. The collision lemma below is elementary and independent of decoupling. The exponential-sum corollaries use Wang's analytic inputs. No claim to a global optimal exponent pair or a new lattice-point exponent.

## 1. A sharp geometric bound

Let d≥4, k=d+1, J≥2. On an interval I of length M≥1 suppose f is C^k and

    c J^(−k) ≤ |f^(k)| ≤ C J^(−k).

Write A_i=f^(i)/i!. Count ordered pairs n,n' of integers of I with

    |Δ A_d| ≤ J^(−d),  ||Δ A_{d−1}|| ≤ J^(1−d),  ||Δ A_{d−2}|| ≤ J^(2−d).

Here Δ is the difference at the two points; double bars mean distance to the integers. Even without any lower-jet bounds, the off-diagonal count is

    O_{c,C,d}( J² + M J^(2−d) ).

Consequently Wang's full collision count is O(M+J²). For arbitrary subsets of I replace just the diagonal M+O(1) by the subset size.

**Proof.** Take n'=n+h, h>0. The top constraint gives h≪J by fixed sign. Put g_i(x)=A_i(x+h)−A_i(x) where defined. We have

    |g'_{d−1}| ≍ h J^(−k),   g'_{d−2}=(d−1)g_{d−1}.

The first derivative has constant sign. Thus g_{d−1} encounters O(1+Mh J^(−k)) integer windows of radius J^(1−d), each on an interval of length O(J²/h). This is the previous two-jet geometry.

On the interval belonging to integer m, **subtract the integral tangent**:

    u(x)=g_{d−2}(x)−(d−1)m x.

At integer arguments this does not change the third test. Now |u'|≪J^(1−d), so the total oscillation is O(J^(3−d)/h), hence only O(1) integer translates remain. Also |u''|≍h J^(−k). For each translate the sublevel set of width J^(2−d) has at most two intervals, each of length O(J^(3/2)/√h). Indeed constant-sign curvature splits the graph into at most two monotone pieces; the second difference at the endpoints and midpoint of a subinterval bounds its length squared by a constant times width divided by minimum curvature.

The total is therefore bounded by

    Σ_{1≤h≪J} (1+Mh J^(−k))(1+J^(3/2)/√h)
        ≪ J² + M J^(3−k).

The harmonic loss disappears because the per-window cost goes from 1/h to 1/√h with the matching power of J. No signs of f^(d) or f^(d−1) were assumed.

**Sharpness of the additive term.** For f(x)=(x/J)^k/k!, every pair of integers in [0,J] passes even all lower tests, since A_i(x)=x^(k−i)/(i!(k−i)! J^k). Hence no uniform o(J²) additive error is possible.

## 2. A length-sensitive estimate

Put Q=dk and μ=14 for d=4, μ=d(d−1) otherwise. Suppose cλ ≤ |f^(k)| ≤ Cλ with λM bounded by a fixed constant. Take J comparable to λ^(−1/k), rounding down, and suppose J≥2. For M≥J,

    |Σ_{n∈I} e(f(n))| ≪ε M^ε [
        M λ^(1/Q) + M^(1−1/μ) + M^(1−2/μ) λ^(−2/(kμ)) ].        (1)

Constants can also depend on the fixed parameters. The last term covers the trivial M≤J regime too. Bounded J is immediate. For large J, center the top coordinate of the shifted sum by putting its constant into the Weyl coefficients. Use O(1) subintervals if necessary so that the centered slab radius is ≤1/4, with admissible radius D≪max(Mλ,J^(1−d)), D≥J^(1−d). Wang's Lemmas 2.2 and 2.3 give

    J + J^ε [M^(1−2/Q)(D B)^(1/Q) + M^(1−2/μ) B^(1/μ)].

For M≥J² take B≪M and D≪Mλ. For J≤M≤J² take B≪J² and D≪J^(1−d), so the first term inside brackets is at most a constant times M^(1−2/Q) ≤ M^(1−1/μ). Finally the last term of (1) absorbs J for M≥J. The small-cap input still has its epsilon loss even though the geometric count has none.

## 3. The highest derivative may vanish to high order

Let 0<t≤d. On [1,2] take a real F with |F^(k)|≤C. For r≥1 assume every band δ<|F^(k)|≤2δ is a union of O(1) intervals, and {|F^(k)|≤δ} is covered by O(1) intervals of length O(δ^(1/r)), uniformly for 0<δ≤C. These conditions hold in particular for F in C^(k+r) with |F^(k+r)|≥c>0: Rolle's theorem bounds the number of level crossings, and the r-th finite difference on an interval on which |F^(k)|≤δ gives the length bound. For r=0 require |F^(k)| bounded away from zero.

Uniformly over subintervals of [N,2N],

    |Σ e(N^t F(n/N))| ≪ε N^(1−σ+ε),
    σ = min{ (k−t)/Q, 1/μ, 2t/(kμ), t/(k+r) }.                (2)

**Proof.** For r=0 apply (1). Otherwise put R=N^(1−t/(k+r)). Discard |F^(k)|≤(R/N)^r at a cost O(R). Sort the rest into dyadic bands with physical length bounded by a constant times M=N δ^(1/r), R≲M≲N. On each,

    λ=N^(t−k) (M/N)^r,    J ≍ N^((k+r−t)/k) M^(−r/k).

Thus Mλ≪1 and at M=R we have J≍R. Use (1) with M as length upper bound; very short components are controlled trivially if shorter than J. All three terms are powers of M up to constants. The first two increase with M, and the last takes its maximum at N or R. The endpoint R contributes O(R) for that last term, the endpoint N gives the other three entries in (2). Sum O(log N) bands, shrinking ε initially.

**A concrete boundary.** At d=4,t=3, σ=min(1/14,3/(5+r)). The 13/14 exponent persists through r=37, even if the fifth derivative has a zero of order 37; no control of F^(4) is needed. At r=38 it cannot persist uniformly. For F(u)=(u−3/2)^(5+r) and even N, the first c N^(1−3/(5+r)) sites to the right of 3N/2 have phase in [0,1/12] for sufficiently small fixed c. Their real parts already give a matching lower bound in this short interval. In particular the uniform bound for r=38 is sharp up to ε at exponent 40/43, strictly larger than 13/14. This is a boundary for this finite-type family, not a statement that the other three terms are always optimal.