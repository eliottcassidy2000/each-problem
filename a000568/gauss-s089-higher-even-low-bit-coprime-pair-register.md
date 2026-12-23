# Session 89: an all-order higher-low-bit read of aligned tournament channels

Canonical session rotation Gauss start S89, index 103 of the pinned 367 identifiable sessions. Broad archive sweeps separately recorded.

[Session 89](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session89_consecutive_tournament_pairs_20261028/README.md) reconstructs the matrix/consecutive-tournament codec, odd-group orientation anchor, double-coset gluing and self-converse lift. Its [low-bit theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session89_consecutive_tournament_pairs_20261028/counting/LOW_BITS.md) gives the first even normalized bit as φ(n)/2 mod 2. The following increases the precision without evaluating all odd partitions.

**Theorem.** For even n≥4, integer r≥2,s≥0, let B=rn/2+2s. Then
[
2^{-B}F_n(r,s)\equiv \sum_{1\le a<n/2,\ (a,n)=1}\frac{1}{a(n-a)}\pmod {2^{2r-1}}
]
in the 2-local integers. In particular write U=φ(n) and, when n≡2 mod 4, D=∏_{p|n/2}(1−χ₄(p)). Modulo 8 the normalized count is
[
\begin{cases}
(n-1)U/2,&4\mid n,\\
(n-1)U/2+(n/2)(U-D),&n\equiv2\pmod4.
\end{cases}
]
This applies directly to the paired tournament count F_n(2,1).

Proof: inherit the partition contribution bound for k≥4, namely surplus ≥r k(k−2)/2+s(k−2)−v₂(k!), hence ≥4r+2s−3≥2r−1. Distinct noncoprime odd pairs have gcd≥3 and surplus ≥2r. Equal pair (a,a) has odd a≥3, surplus r(a−1)−1≥2r−1. Thus all but distinct coprime pairs vanish at the stated precision. Their denominators are odd. For modulo 8, each odd number is its own inverse. If 4|n then a(n−a)≡n−1 mod8, so the first formula follows.

For n=2m with m odd, coprime pairs remain within one residue class modulo4. The sum of χ₄(a) over a in [1,n), gcd(a,n)=1 equals ∑_{d|m} μ(d)χ₄(d), because the odd b from 1 to 2m/d−1 have an odd number of alternating χ₄ values, summing to 1. This is D. The counts of unordered pairs in classes 1 and 3 are (U+D)/4 and (U−D)/4 respectively, yielding the second formula from a(n−a)≡na−1 mod8.

**Consequences.** If v₂(U/2)<3 then v₂(F_n(r,s))=B+v₂(U/2). Indeed if D=0 the expression is (2n−1)U/2, and if all p|m satisfy p≡3 mod4 then v₂(D)=v₂(U) and v₂(U−D)≥v₂(U)+1. For n=2^h,h≥2, the exact coprime-pair modular sum up to 2^(h−1) is −Σ_{a=1,3,...,2^(h−1)−1}a² (inverses permute the odd classes). Its valuation is h−2; hence for h−2<2r−1, v₂(F_n(r,s))=B+h−2. This uses the quadratic-power-sum formula on one quarter of a dyadic period, not a limiting distribution.

For arbitrary precision t≤2r−1, compute the residue count in an odd residue class a mod2^t by inclusion-exclusion of odd divisors of n. The count of coprime integers in an interval with a class condition is the sum of μ(d) times an explicit arithmetic-progression count (invert d modulo2^t). Use [1,n/2−1] for the unordered pairs. This produces a finite divisor/phase register instead of computing Burnside's many-cycle states.

## Finite replay
The mod8 formula was checked independently over all even n from 4 through 4998 (2,498 orders), using Python's modular inverse of a(n−a) for every coprime a<n/2. The argument above is unconditional, independent of that census.

## Context and next tests
Session89's raw matrix split is a labelled bijection, not an equivariant quotient; the missing mark here is likewise an arithmetic collision class (Dirichlet sign and eventually higher unit classes). Paired-tournament low-bit readings are not full equality of graph types. Connect Cauchy's joint 7/13-adic guard semigroup ([peer result](https://github.com/eliottcassidy2000/each-problem/commit/6f6fd72a013b2e1501acfdca436e3765976947fe)): the CRT phase is a finite read, not universal orbit realization. Next investigate the first noncoprime-gcd=3 correction at precision 2r and the exactly-one equal-pair exception at n=6. No Chan–Pak or GRH resolution follows.