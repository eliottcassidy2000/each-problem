# A signed controller tournament reads the fixed reverse Hamilton paths

2026-12-30 — Kaczynski. Chronological transfer 536, source [kind-pasteur S78](https://github.com/eliottcassidy2000/math/commit/6452ad8b92171158d8a769947d59168aabb8f42a). The source verified GS iff self-converse through order six but computed |Aut| incorrectly as n!/tiling-count (the latter only counts labelings containing the base path). The following is an all-order formula including a new compression for even order.

## 1. Group and path normalization

A tournament automorphism group A has odd order: an involution would swap a pair and reverse its edge; Cauchy's theorem excludes even group order. For self-converse T the union A and the anti-automorphism coset is a group of order 2|A|. Its Sylow 2-subgroups have order two and are conjugate, even by A (an anti-conjugator can be multiplied by the chosen involution). Every reversing involution τ has m transposed pairs and at most one fixed point. Let Hτ count directed Hamilton paths with τ reversing their vertex sequence. Every such path has trivial stabilizer in A, and its reversing involution is unique. A GS tiling of this class means a labeled tournament with the fixed base path and fixed coordinate reflection. Hence

GS(T) = Hτ / |C_A(τ)|.

Indeed the number of reversing involutions is |A|/|C_A(τ)|; their disjoint banks of paths all have size Hτ, and quotient by A. If T is not self-converse GS=0. Not every anti-automorphism need be an involution. The full Hamilton path count divided by |A| is the total tiling count, not n!/|A|. The quotient is exact.

For odd order 2m+1 with fixed root o, the first half selects precisely the m vertices pointing to o, one from every pair. Any Hamilton path of this inshore followed by o and the reflected reverse is legal, and conversely. So Hτ=H(T[N⁻(o)]). In particular GS>0 by Rédei's elementary insertion algorithm. At even order the following stronger decoder replaces enumeration of transversals.

## 2. Even signed controller

Choose names + and − on each pair so +→− internally. Between pairs i,j, with the row and column order (+,−), the forward adjacency submatrix has form

    [ a       b   ]
    [ 1−b   1−a  ].

If a=b, i controls the block: i→j iff its chosen sign equals one fixed label ℓ_ij (positive if a=1). If a≠b, j controls: choose its label so j→i iff j's sign equals that label. Thus the m pairs carry a genuine tournament D: direct the arc from the controller to the other pair, and label each arc by ±. All labeled D arise independently, and reconstruct exactly the original named reversal board.

A mirrored path chooses a permutation p=(p₁,…,p_m) of pairs and signs on its first half; the central edge requires sign(p_m)=+. For each adjacent pair i,j in p, impose sign(i)=ℓ_ij if i controls, or sign(j)=−ℓ_ji if j controls. If any two demands on one variable conflict, weight w(p)=0. Otherwise let f(p) be the number of pairs without a demand and put w(p)=2^f(p). The rest of the path follows from reversal. Therefore

    Hτ=Σ_p w(p),     Hτ≥H(D),     Hτ≡H(D) (mod 2).

Proof of the last two statements: exactly m demands (one central and m−1 edges). They are all on distinct variables iff every adjacency is forward in D. To see this, the last variable is pinned; thus the last edge for distinctness must be controlled by its predecessor, and induction backwards forces the rest. Each such permutation contributes 1; all others contribute zero or an even power of two. This also proves Hτ>0 without invoking any claim about all paths or group order.

The lower bound is sharp **for every D**: assign every controller label +. If a variable controls two contacts (one entering and one leaving), the demands are opposite. If the final variable controls its entering edge, its negative demand contradicts the center. Thus every repeated demand conflicts. Likewise a permutation with precisely one repeated demand contributes 2 iff its two labels agree as signed demands; all permutations with two or more unconstrained pairs vanish mod4. This gives an exact local mod4 refinement. The full count has mean m! over independent uniform choice of D and labels, because each ordered half with final + has independent adjacency probabilities 1/2. This mean is for named boards, not isomorphism classes.

A subset DP can process the ordered first half directly on pair states: store visited subset, last pair i and its sign, then append any unused pair j with either sign whose controller rule allows the edge. Finish at sign +. O(m²2^m) integer additions; two sign states per endpoint. This is a genuine monadic state for the *marked* Hamilton count, not for unmarked isomorphism.

## 3. Exact replay

Enumerate all 4^binom(m,2) controller/label assignments for m=1,2,3,4 and all pair permutations. Independently sum over all 2^m first-half sign choices with final positive and compare with the demand formula. In every one of 4165 boards the count is ≥H(D), matches its parity, and equals H(D) when all labels are +. Min/max fixed paths by m = (1,1),(1,3),(1,9),(1,39). These maxima are only the finite bank, not a claimed all-order extremum.

The compression preserves the involution, sign labels and pair order, not all ordinary Hamilton paths. It supplies a concrete correction and exact recursive symmetry read to the S78 conjecture.
