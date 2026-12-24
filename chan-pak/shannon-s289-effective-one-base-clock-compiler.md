# Effective fixed-clock locus compiler by one-base valuation cancellation

S289 transfer 239/5413. The [original S289 torus proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session289_joint_births_20261112/torus/PROOF.md) already derives the qualitative finite affine synchronization geometry via Laurent's theorem, including rational size series. Our previous S288 receipt independently derived the same qualitative result by the quantitative S-unit theorem; this is **prior archive work**, not a new structural classification. The addition here is an effective *offset* compiler in a concrete one-base class (including binary-only return-mode tensors), and a sufficient effective test for more general tensors.

## 1. One common base: elementary terminating compiler

Let q>=2 be an integer and F(m)=sum_i c_i q^(u_i dot m), m in Z^k, u_i integer vectors, c_i nonzero rational. Clear denominators at the start, combine identical vectors, discard zeros. Fix any prime p|q, set e=v_p(q)>0.

At any zero of F, the smallest p-adic valuation among the terms must occur at least twice. Consequently for some pair i,j,

e (u_i-u_j) dot m = v_p(c_j)-v_p(c_i).

If the right side is not divisible by e, that pair is impossible at any integer m. Otherwise put d=(v_p(c_j)-v_p(c_i))/e and branch on the integer affine equation (u_i-u_j)dot m=d. On this slice, q^(u_i dot m)=q^d q^(u_j dot m). Thus combine the two coefficients into c_i q^d+c_j on base u_j. If d<0 use base u_i instead and coefficient c_i+c_j q^(-d), maintaining integer coefficients. If the coefficient becomes zero, delete it. Each branch reduces the number of nonzero terms by at least one. Crucially there is no need to retain the minimum inequalities: combining two terms is exact everywhere on the equality slice, not just where they minimize valuations.

The recursion:
1. At zero terms, output the accumulated affine integer equations.
2. At one nonzero term, output nothing.
3. Otherwise branch over every pair with an integral d and a consistent affine equation, combine as above, recurse. Empty affine slices can be discarded by Smith normal form (or checked at the end).

Every original zero follows at least one branch by the nonarchimedean cancellation law; conversely every output slice is identically zero because every replacement was exact on that slice. Each branch has length <=s-1; number of terminal branches is bounded by product_(j=2)^s binom(j,2) = s!(s-1)!/2^(s-1). This is a loose support-only bound on affine slices, not on integer offset height. The affine equations themselves, including offsets, are fully effective using arithmetic on the input coefficients and exponent vectors. Output kernels are saturated integer kernels, and positive lengths are intersections with m_i>=1. No deep S-unit height search.

Examples:
- Physical S288 gate 2^a-2^b: valuations immediately impose a=b and merged coefficient zero.
- Formal 2^a+2^b-2^c: the three branches impose pairwise exponent equality. Equal opposite terms leave a nonzero third term, impossible. a=b combines to coefficient 2, imposing c=a+1. Thus the exact offset comes from the valuation of the merged carry.
- Formal 2^a+2^b-3*2^c: a=b would impose c=a+1 and leave unequal coefficients 1,3, so fails. a=c or b=c gives two rays c and c+1 in either order.
- Formal (2^a-2)(2^b-2): the compiler gives the union a=1 or b=1. Independent allowed directions at their intersection do not imply free joint motion.
- For q=4 the offset test has e=2 at p=2; the equation 4^a-2*4^b=0 cannot pass even its first tie. A prime-power clock must retain this divisibility grade.

In a fixed physical acyclic-port tournament tensor whose active run bases are only 1 and 2, every term is 2^(u dot m) (the exponents can be read from the binary return choices). Even if the original run range was larger, cancellation of all other modes suffices after exact consolidation. Hence this gives a complete finite algorithm for its nonlinear unit locus including offsets, not just candidate directions. It is not claimed that every acyclic-port tensor is binary-only.

## 2. Effective subsets of mixed-base charts

Let term i now be c_i prod_j a_ij^(m_j). For each prime p dividing any coefficient numerator/denominator or base, form affine integral valuation line V_ip(m)=v_p(c_i)+sum_j v_p(a_ij)m_j. At a zero, for every such p a pair ties at minimum. Enumerate choices of such pairs; impose equality of their V values and inequality against every other term, plus m_j>=1. These finite rational polyhedra cover the positive zero locus. Primes outside the supports give no additional condition.

On each polyhedron P, compute its recession cone R by homogeneous inequalities. If R lies in the common character kernel K where all term base ratios have valuation zero, **the entire locus inside P is effectively compilable**. Indeed P is pointed (m>=1), and a nonempty rational pointed polyhedron has a finite vertex list and finitely many rational extreme rays. Scale the rays to integer generators d_j. Every integer m in P can be written as a convex combination of vertices plus sum_j t_j d_j, t_j>=0. Subtract floor(t_j)d_j to leave an integer point b in the bounded region conv(vertices)+sum_j [0,1]d_j and in P. For any such shift the exponential tensor changes by one common nonzero factor, since each d_j in K. Hence F(m)=0 iff F(b)=0. Enumerate every integer b in that bounded region intersect P, evaluate exactly, and for each zero output b+sum_j N d_j. This covers P's zeros exactly. Rational feasibility tests decide the recession containment. A bounded P has R={0}, so only finite offsets must be tested.

This can be improved by enumerating minimal vanishing partitions first and making the valuation cells for each block separately: if R is in the intersection of the **within-block** ratio kernels, each block scales independently along every ray, so evaluation of all block sums at the bounded residual point suffices. The same proof outputs exact affine-monoid families (not necessarily unique representations). If some cells fail the containment condition, the method leaves those cells unresolved instead of claiming a full certificate. The archived delayed-failure example -4(3^m-3*2^m+3) has persistent tied minima for large m despite failing, illustrating why valuation ties without a proportionality check do not settle all mixed-base problems.

## 3. Verification and scope

An independent direct BigInt replay generated 450 synthetic tensors with q in {2,3,4,6,9}, 2 or 3 variables, 2..5 terms, coefficients moderate signed integers, exponents 0..2. For each it recursively generated equality leaves as in section 1 (infeasible leaves were harmless) and compared membership to literal exponential evaluation throughout [1,7]^k. 88,200 comparisons, 83 zero cases, maximum 3 output leaves in this sample; no discrepancies. The recurrence is elementary: enumerate term pairs, compute d from exact p-valuations, append the affine equality, replace by common term and recurse. No novelty claim for polynomial exponent arithmetic; the outcome is an exact physical clock-locus offset procedure in the stated restricted family.

## 4. Archive and peer provenance

- [S42 order-nine spectrum dichotomy](https://github.com/eliottcassidy2000/math/commit/bf3f4dfc645d0aa54962cfed21b3d39f43ac08e9): separate actual tournament tables from algebraic parameter tests.
- [S254 Asano root obstruction](https://github.com/eliottcassidy2000/math/blob/76e98490bc4356041e661e706b5c7e61f56512ef/agents/broadcast/MSG-1346-from-kind-pasteur-2026-06-27-kind-pasteur-s254-lrc14-lon.md): a local certificate cannot be silently extrapolated across a coupled factor; here a valuation tie may need the extra proportionality test.
- [S316 parity-tamer staircase](https://github.com/eliottcassidy2000/math/commit/0e734925d35cd80a46442e091d0a8f6e896d7d73): retain literal level grades and carry offsets, not just the final parity.
- [Peer Legendre affine decoder](https://github.com/eliottcassidy2000/each-problem/commit/ce8abd0907a7deec3b26dfd5461624629230113c) is an exact physical realization of an abstract row register; here the arithmetic row system determines allowed lengths of an already physical chart.
- [S288 previous S-unit quantitative receipt](https://github.com/eliottcassidy2000/each-problem/commit/75c6c0bcc0093a92f990e6f8e53393fee05b320a) is a separate derivation of the already archived S289 qualitative torus theorem, with a uniform coset-count bound. No novelty claim on the finite affine structure.

Next: search effective binary-only tensors of rank >=4, classify their literal offsets, and see whether an actual new seed-preserving mixed-clock iteration emerges. Chan–Pak remains open; neither finite chart geometry nor the effective restricted compiler supplies all frozen missing-value bands.
