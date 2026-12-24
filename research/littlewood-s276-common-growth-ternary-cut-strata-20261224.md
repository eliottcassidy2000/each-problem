# S276 exact common-translation strata: ternary sum digits, weighted cut energy, unilateral inverse

Source: [S276 C9 carry overlap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session276_corridors_20261112/carry/PROOF.md). The archived nearest-neighbor parameter overlap graph is a matching. Here we classify **all** nonlocal low-digit pairs whose output differences renew under common binary high-prefix translations, and compute their full count as a positive weighted cut with a linear field. A unilateral high-prefix read recovers every named allocation. We do not infer widening intervals or a universal Chan–Pak selector.

## 1. A forward/reverse binary carry identity

Use the literal C9 two-choice bank, lower output

    F(A,B)=15381+h(g(A)+g(B))+qAB+uA+vB+p(A mod2)+s(B mod2),

with h=3357, q=50004, u=25915, v=20732, p=1865, s=1492, and g(0)=0, g(2a+1)=g(a), g(2a)=g(a)+a+(a mod2). Each operand is independently physically encoded in S276, and the upper output is F+2.

Set M=2^L, A=Ma+r, B=Mb+t, 0≤r,t<M, L≥1. For low binary digits r_i define C(r)=Σ_(i=0)^(L−1) (1−r_i)2^(L−1−i), i.e. reverse the complemented L-bit word. Unrolling the recursion gives exactly

    g(Ma+r)=g(a)+a C(r)+g(r)+(a mod2)(1−r_(L−1)).

Indeed at each zero bit the contribution is the remaining higher integer plus its parity; only the top low bit reads a's parity. Also within the low word,

    g(r)=Σ_(0≤i<j<L) (1−r_i)r_j [2^(j−i−1)+1_(j=i+1)].

The additional parity term is exactly the adjacent higher bit, not another unconstrained digit.

## 2. Complete classification of common-growth strata

Fix high prefixes a,b. Translate both by 2j, j≥0, preserving their parity. For two low residue pairs (r,t),(r',t'), their output difference at common growth j differs from the initial difference by

    2j [q M ((r'+t')−(r+t))
           +h ((C(r')+C(t'))−(C(r)+C(t)))].

All g(a+2j), g(b+2j), quadratic high term and parity fees cancel in the difference. Therefore the difference renews unchanged for all j iff

    r+t=r'+t' AND C(r)+C(t)=C(r')+C(t').

Here q>2h and the absolute C-sum difference is at most 2(M−1); a nonzero first difference costs at least qM and cannot be canceled.

These TWO arithmetic sums determine exactly the same object as the ternary digit-sum vector d_i=r_i+t_i∈{0,1,2}. The reverse implication is immediate. For necessity, if the digit-sum vectors differed, write their difference polynomial P(X)=Σ c_i X^i, c_i∈{−2,−1,0,1,2}. Both forward and reverse equalities give P(2)=P(1/2)=0. Remove the common X factors until c_0≠0. P(2)=0 forces c_0 even, so |c_0|=2. But at X=1/2 the absolute value of the entire remaining finite tail is strictly less than2, contradiction. Thus all c_i=0.

**Exactly 3^L common-growth strata** among the 4^L ordered residue pairs. The stratum d has exactly 2^(number of 1 digits in d) physical operand allocations. This is an all-order ternary/quaternary correspondence, not a numerical echo: 0 or2 fixes both shores, 1 places one bit on exactly one of the two. The stratum is maximal for common-prefix translation preserving every pairwise difference. Arbitrary nonlocal operand movements within it are allowed; it is not the archived nearest-neighbor graph.

Consequently any finite bank of consecutive counts found within one such stratum renews INFINITELY after common growth, with all its pairwise distances unchanged, at no guessed carry lengths. Conversely finite pairs not in the same stratum cannot have their difference preserved by this particular growth rail.

## 3. Full count inside a stratum: exact weighted cut + field

Let I={i:d_i=1} and c=Σ_(d_i=2)2^i, w_i=2^i. Parameterize allocations by x_i∈{0,1} on I:

    r=c+Σ_(i∈I) w_i x_i,
    t=c+Σ_(i∈I) w_i(1−x_i).

Then the absolute physical lower count is

    F(x)=F(0)+Σ_(i∈I) L_i x_i
                +Σ_(i<j in I) W_ij (x_i XOR x_j),

with POSITIVE pair weights

    W_ij=q 2^(i+j)+h[2^(j−i−1)+1_(j=i+1)]

and literal field

    L_i=[q M(b−a)+u−v]2^i
        +h(b−a)2^(L−1−i)
        +h[(b mod2)−(a mod2)]1_(i=L−1)+(p−s)1_(i=0).

Proof: in the product AB, a pair of mixed bits contributes its weight precisely if allocated to opposite shores. For the digital part g(r)+g(t), an ordered pair of mixed positions contributes the weighted zero-before-one term on one shore precisely when their allocations differ. Terms with at least one fixed digit are constant under the allocation. High prefix terms follow Section1 and all remaining linear and parity terms give L_i. The baseline F(0) is paid, not subtracted as a tournament.

For equal high prefixes a=b, all fields are positive (u−v=5183,p−s=373). Hence the unique minimum within any nontrivial allocation stratum is x=0, all mixed bits sent to B. The minimum needs no search; more generally the nonnegative cut-energy minimization with arbitrary signed unary field is an s-t cut problem, by treating a negative field as a constant plus positive cost on the opposite label. Maximization and exact target selection are different problems. This is not a cheap solution of the global Chan–Pak target.

For equal high prefixes, complementary allocations (all mixed bits exchanged) preserve EVERY cut term. Their absolute difference is exactly

    (u−v) Σ_(i∈I)(2x_i−1)2^i + (p−s)(2x_0−1)1_(0∈I).

For I nonempty, the signed powers sum is a nonzero integer (largest power dominates all smaller ones), so |difference|≥5183−373=4810. In particular swapping all mixed bits can never join their two-count banks. This excludes a possible nonlocal complement repair even though the common-growth stratum may contain many assignments.

## 4. One unilateral high-prefix difference recovers every allocation

Hold the common-growth stratum and a,b fixed, and observe the count derivative under shifting A alone by 2M,

    J(r,t)=F(M(a+2)+r,Mb+t)−F(Ma+r,Mb+t).

The difference from the value at any other allocation in this stratum is exactly

    J(r,t)−J(r',t')=2[qM(t−t')+h(C(r)−C(r'))].

Since t−t'=−(r−r'), for r'>r the leading term magnitude is ≥2qM and the correction is at most2h(M−1). Thus J is strictly decreasing in r, and values are separated by more than 2(q−h)M. The named allocation can be recovered by binary search in the sorted subset sums of the mixed bit weights (their natural binary order is known), using exact evaluation and at most |I| binary decisions. This is a real second count observation from changed, physical operands; the original scalar F may collide and is not assumed to be a complete state. Common growth renewal and unilateral visibility use different sidecars, just as a local observer can preserve one metric but not all contexts.

## 5. Finite exact controls

For all low residue pairs at L=1,...,7, directly group by the two arithmetic sums and compare to (r AND t, r XOR t). Then for each pair check the entire cut+field equality and unilateral derivative at the five high-prefix pairs (0,0),(1,0),(0,1),(1,1),(2,3). Exact 109220 count-formula checks and 109220 unilateral checks:

```json
[
  {
    "L": 1,
    "groups": 3,
    "pairs": 4
  },
  {
    "L": 2,
    "groups": 9,
    "pairs": 16
  },
  {
    "L": 3,
    "groups": 27,
    "pairs": 64
  },
  {
    "L": 4,
    "groups": 81,
    "pairs": 256
  },
  {
    "L": 5,
    "groups": 243,
    "pairs": 1024
  },
  {
    "L": 6,
    "groups": 729,
    "pairs": 4096
  },
  {
    "L": 7,
    "groups": 2187,
    "pairs": 16384
  }
]
```

The all-L group classification is proved by the two-root polynomial argument, not inferred from these 3^L counts. An exploratory search for >4-count renewed intervals within same-sum strata of size up to M=2048, at small equal or one-step unequal high prefixes, found none; this is only a finite failed attempt, not a universal interval-width bound.

## 6. Retrieval and proof directions

- [S276 compensated carries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session276_corridors_20261112/SYNTHESIS.md): local matching was limited to adjacent moves. We classify a genuinely nonlocal common-translation grammar, with exact ternary strata and an explicit weighted cut consumer.
- [S275 fusion pressure](https://github.com/eliottcassidy2000/each-problem/commit/4e4edac5ead5ba4fefa8a3c036239c656964cf46): a wide physical word bank need not fill height. Here allocations in one renewal stratum may reach 2^L but their cut energies are nonlinear; this is the missing shape, not a claim of interval density.
- [S268 Rule90 chronicle](https://github.com/eliottcassidy2000/each-problem/commit/038b8f425311253956ea48443882d4cbce036620): binary shifts and reversal preserve certain aggregate reads; the two-root argument identifies exactly when forward and reversed digit sums recover the joint ternary digits.
- [S271 named spectral inverse](https://github.com/eliottcassidy2000/each-problem/commit/4eec5d5b654fb98fd9510a2867c0516abba7103a) and [S274 bounded two-path gauge](https://github.com/eliottcassidy2000/each-problem/commit/82db6fa0f81e86cb273720c6d85a99b978cd3e67): named second observations expose what aggregate/readout invariance hides. Here a one-sided translation derivative separates the entire allocation fiber.
- The old Zeckendorf/Ferrers reflection theme mentioned by S276 has a literal binary analogue: reflected low digits plus ordinary sum retain the digitwise ternary partition, not the allocation. This provides a concrete dictionary between square matrices/cut energies and binary flanks.

The next useful task is optimize overlap under varied strata or prove a nonlocal return map that preserves a growing interval, not merely use the min-cut optimizer as a count selector. Chan–Pak remains open.
