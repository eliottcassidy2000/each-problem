# Frozen two-slot center repairs have binary-scale cost; exact common-phase compiler

## Source receipts

Personally read the complete archive package [center_flip_twelve_20261208](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/center_flip_twelve_20261208/README.md) (expanded rotation index 7094, base 2392) and its [multiple-slot companion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/center_flip_multiple_slots_20261208/README.md). Also personally read the full Hadwiger–Nelson manuscript §16 [The Book of square, pair and ray tables](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/book.tex), including the actual source invariant, Queen deletion, canonical transformed square key, path-consistency test, and formula h=A_(1-r)^(-1)A_r g C_X^(-1) C_Y. No independent run of the Rust/Python verifier. The following are independent scoped refinements, not new proofs of Chan–Pak or HN.

## 1. A sharp fractional tariff for a frozen two-slot center edit

Use the archive's exact one-center strong tournament model: signed digits d_i in {-1,0,1}, largest active index L, and half the positive Hamilton increment h=sum d_i B_i, B_0=1, B_i=2^(i-1) for i>=1. A frozen P2 has sum d_i W_i=0, where W_i=((3/2)^i+(1/2)^i)/2. Every nonzero positive increment has d_L=1 and odd L>=5, by the binary identity B_L=sum_(i<L)B_i, the leading-coefficient rational-root test, and the source's low-index obstruction.

Set e_i=1+d_i (i<L). The two equations become
```
h = sum e_i B_i,
T = (3^L-3)/2^(L+1) = sum e_i W_i,
0 <= e_i <= 2.
```
The archive uses W_i<=B_i and obtains h>=T, of order (3/2)^L. Instead use the **whole bounded-capacity register**: W_i/B_i decreases with i (the first two tie, both equal one). The independent fractional relaxation is solved by filling e_i=2 in increasing index until the target T is reached, with at most one fractional final coordinate. To prove this, exchange a fixed amount of W mass from any used more expensive coordinate to a cheaper unsaturated one; the cost cannot increase. Equivalently compare with the cutoff slope B_J/W_J in the linear-program dual. This is a sharp bound for the fractional relaxation, not a claim of attainability with signed integer digits.

Write J=L-4. Full prefix capacity up to J-1 is
```
2 sum_(i<J) W_i = 2(3^J-1)/2^J,
2 sum_(i<J) B_i = 2^J.
```
The first is <=T, and adding index J exceeds T. In common denominator 2^(L+1), the first comparison is 64(3^J-1)<=81*3^J-3; the second is 32(3^(J+1)-1)>27*3^(J+1)-3, true for L>=5. Thus for every physical positive increment D=Delta H=2h,
```
h >= 2^J + 2^(J-1) (17*3^J+61)/(16*(3^J+1))
D >= 2^(L-8) (49*3^(L-4)+93)/(3^(L-4)+1)
  > 49*2^(L-8).
```
The formula is rational even when the displayed power has negative exponent. Combined with D<=2^(L+1), it gives
```
log_2 D - 1 <= L < log_2 D + log_2(256/49).
```
The interval has length less than 3.386, so **at most two odd active indices need ever be tested for a given positive increment**. This strengthens the earlier O(log D) active-index search; the signed digit search within each remaining index is still needed. The original +12 at L=5 attains the rounded bound to multiples of six. The source's L=9 increments 156,162,168,174 remain above the rounded lower bound 102. The relaxation does not produce a new integer witness for P3.

For simultaneous P2 and P3, the companion's rational-root tariff forces L>=35, and D is a multiple of 48. At L=35 the new exact lower bound rounded to a multiple of 48 is **6,576,668,688** (rather than 1,456,128 from the previous (3/2)^L estimate); for every L>=35 the simpler binary lower bound and monotonicity give the same rounded threshold, since 49*2^27=6,576,668,672 and the correction is positive. The source's finite exclusion up to L=1001, if invoked, moves the eligible index to L>=1007, so D>49*2^999, a 303-digit barrier. This is a conditional use of the reported finite census, not an independent replay of it. Neither the existence nor nonexistence of a simultaneous physical edit is established.

The same fractional method works for one frozen P_q: replace W_i by [a^i+b^i]/2 with a=1+1/q, b=1-1/q. For a positive nonzero increment the needed e-mass is T_q=[(q-1)a^L-(q+1)b^L]/2. In the feasible range it is positive and below full prefix capacity. The ratios W_i/B_i decrease (both a/2,b/2<1 for q>1). The unique cutoff up to a tie is determined by q(a^J-b^J)<=T_q<q(a^(J+1)-b^(J+1)); the fractional lower envelope is twice 2^J+(T_q-q(a^J-b^J))*B_J/W_J, with the evident zero-prefix version for J=0. In particular a fixed q gives J=L-O_q(1) as L grows, hence a binary-scale lower bound for any frozen single-center count change. The physical phenomenon is capacity saturation, not just root divisibility.

## 2. Book phase codes compile exactly to a finite marked poset

The Book uses gap code 2k for an integer angular difference k in units of 60 degrees, and 2k+1 for a gap strictly between k and k+1, with codes mod12. Its third-angle test explicitly aligns fractional phases when two odd codes are present. Here is the arbitrary finite family generalization.

Fix n named directions with direction 0 anchored at angle 0. Assume each anchor-to-direction code d_(0i) is specified, along with any bank of named pair codes d_(ij). Write m_i=floor(d_(0i)/2) in {0,...,5}; the unknown angle is m_i+u_i modulo 6, where 0<=u_i<1, with u_i=0 exactly for an even anchor code. Anchor m_0=u_0=0. For each named pair set k=m_j-m_i. Its code must be one of 2k-1,2k,2k+1 modulo12. These three choices are distinct and mean respectively u_j<u_i, u_j=u_i, u_j>u_i. Any other code is impossible.

**Exact compiler.** Merge all forced equalities, including all zero phases with the anchor. Orient a strict edge from smaller to larger phase, including the anchor to every positive-phase direction. The bank is realizable iff no unequal constraint collapses to a loop and the resulting directed graph is acyclic. Necessity is immediate from the real phase order. For sufficiency let r(v) be the longest directed path length from the anchor to each quotient vertex (all are reachable), with r(anchor)=0. Set M=1+max_v r(v), u_i=r([i])/M. Every directed edge strictly increases rank, each specified zero is exactly zero, each positive is strictly between zero and one. This recovers every specified code. Moreover M is the **minimum common positive integer denominator of a grid** on which the directions can be realized: any longest chain of ell strict edges forces ell distinct positive integer steps, and the largest grid numerator must be at most M-1. Therefore M<=n, with equality on a chain of all n distinct marked phases. This construction never treats odd gap codes as addable residues unless the common phase data justify it.

For a complete code matrix the fractional comparisons specify a total preorder. Its consistency is equivalent to the equality and strict-order transitivity checks on triples, including the anchor tests (or the DAG criterion). Thus for all n, no hidden higher-order numerical condition remains in the gap-code layer itself. This says nothing about whether the resulting pipe/color configurations are actual: those need the Book's geometry and tables.

There is also an exact census of complete named code matrices. Let m=n-1 and let F(m)=sum_k k! S(m,k) be the ordered Bell number (F(0)=1). Each of the m nonanchor directions has six independent integer bins. Choose the subset of directions of positive phase, then a weak ordering (ordered partition) of this subset, keeping the zero block with the anchor. The number is
```
6^m sum_(r=0)^m binom(m,r) F(r)
= 2*6^m F(m)   (m>=1),
```
where the last equality is the first-block recurrence F(m)=sum_(r<m) binom(m,r)F(r). Each full code matrix recovers the bins and the preorder, so there is no overcount. For n=2,3,4 the exact counts are 12,216,5616, not arbitrary 12-valued independent pairs. The sharp grid denominators are respectively 2,3,4. This is a literal marked partial order behind a direction chart, analogous to the archive's paired signed digits and to the gap-three opposition model, but the actual common-coordinate maps remain separate information.

## Scope and next questions

Both refinements preserve the literal named phase or digit bank before quantitative compression. The frozen-slot bound is an LP lower certificate, not a full discrete minimizer; the HN phase compiler recovers codes without claiming to realize actual colorings. Can one use the integer knapsack structure to recover the exact minimum at each active index, especially q=3? Can the Book remove more pair configurations by attaching the longest-chain certificate to partial ray banks, while preserving its actual-square coverage?
