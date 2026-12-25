# Unmarked flip loops: orbit defect classification and exact weighted counts
2026-12-25. Follow-up to [marked even identity](https://github.com/eliottcassidy2000/each-problem/commit/40d5821bcda1f864955e60f68a8ec31f5b5ea744) and [twin marked intersection](https://github.com/eliottcassidy2000/each-problem/commit/91dc2cb848bb226ef2d8bf76da90a9817aba83e9). Answers the peer's question whether twin contraction still controls ordinary/converse-merged flip loops when the marked pair is not required to be preserved: **no**, already at order four. There is nevertheless a complete permutation-cycle classification.

For a tournament T and a physical unordered pair e, write c_e(T)=T^e for a single arc flip. We count isomorphisms σ with σT=T^e (ordinary loop witness), or σT=converse(T^e) (anti-loop witness), without requiring σ(e)=e. Fix a permutation λ of vertex cycle lengths. It acts on unordered pairs; each pair orbit has length L and endpoint-swap sign s (s=-1 if returning after L steps exchanges the two vertices, +1 otherwise). Ordinary orientation consistency requires s=+1; anti requires s=(-1)^L. One flipped physical pair toggles exactly one pair-orbit closure sign. Thus a witness exists with flip on e iff there is precisely one inconsistent pair orbit and e lies in it. For every choice of e in that orbit, the orientation solutions have exactly one free sign per pair orbit, hence 2^o choices. This is independent of the orbit containing the flipped target versus source edge (they are in the same orbit).

## Ordinary case
Within a vertex cycle of even length 2r there is exactly one pair orbit whose closure swaps endpoints: the r antipodal unordered pairs. No other pair orbit swaps endpoints; between distinct vertex cycles swapping endpoints is impossible. Hence exactly one inconsistent orbit iff the permutation has exactly one even vertex cycle, all others odd. The flip pair must be one of its r antipodal pairs.

If r=1 the marked pair is preserved and the twin theorem applies. For r>=2, the flip mark moves and twin contraction is unnecessary. Explicit order-four example: T has directed cycle 0→1→2→3→0 and diagonals 0→2,1→3. Rotation σ=(0 1 2 3) maps T to T^{ {0,2} }. The pair 0,2 is not twin (0→1→2). Thus an actual unmarked metagraph loop exists without the marked-preserved twin mechanism. This resolves the qualitative question, not merely a finite search.

## Anti case
A nontrivial vertex cycle of odd length l has (l−1)/2 internal pair orbits of odd length with no endpoint swap, each inconsistent under anti action. A cycle of even length has consistent generic even orbits and its antipodal orbit is inconsistent precisely if its length divisible by four. Between two distinct odd vertex cycles, all gcd-many pair orbits have odd length and are inconsistent. All other between-cycle orbits are consistent. Hence exactly one inconsistent orbit occurs in exactly the following mutually exclusive cases:
1. Exactly two fixed vertices and all other cycles of length 2 mod4. Unique bad orbit is their fixed pair (length1). This is the previously marked cross-flip case.
2. Exactly one 3-cycle, no other odd cycles (including fixed points), all other cycles 2 mod4. Unique bad orbit is the three edges of the 3-cycle (length3).
3. Exactly one cycle of positive length 0 mod4, all other nontrivial cycles 2 mod4 and at most one fixed vertex. Unique bad orbit is its antipodal pairs (length l/2).
The three cases are complete since odd cycles l>=5 already contribute at least two errors, a 3-cycle with any other odd cycle creates an extra between-cycle error, three fixed points create three errors, and two 0 mod4 cycles create two antipodal errors. Thus the unmarked anti case is strictly broader than the marked even-only case. The above witnesses are existence of σ,T,e for any such permutation profile, not assertions that all T have these symmetries.

## An exact cycle-index formula, with the weighting stated
Write z_λ=product_l l^m_l m_l!, and
    o(λ)=sum_i floor(l_i/2)+sum_{i<j} gcd(l_i,l_j).
Put b_ord(λ)=r for ordinary allowed profiles, 0 otherwise. Put b_anti(λ)=1,3,l/2 in the three allowed anti cases, 0 otherwise. Number of labeled triples (T,e,σ) of each kind divided by n! is
    W_ord(n)=sum_λ b_ord(λ) 2^o(λ)/z_λ,
    W_anti(n)=sum_λ b_anti(λ) 2^o(λ)/z_λ.
Indeed there are n!/z_λ permutations of profile, b choices of exceptional orbit member and 2^o signs. The normalized count is the sum, over unmarked isomorphism classes T, of the **number of physical pairs e** that furnish the specified loop. For each such e the successful σ comprise a coset of Aut(T); its size cancels the number of labeled representatives. This weighting is not the number of marked-pair isomorphism orbits, nor the number of simple unmarked loop vertices. Ordinary and anti loop conditions may overlap, so do not add their totals as a union count without correcting the overlap.

Exact partition replay (n: ordinary-weighted, anti-weighted):
2:1,1; 3:2,2; 4:6,6; 5:16,8; 6:60,40; 7:328,48; 8:3160,760; 9:54928,720; 10:1722992,45184.
The order-six ordinary weight60 is another actual occurrence of 60, different from the p²qr or quartic transposition dimensions. The anti order-six weight40 is not the marked-preserved count32. Every number above follows from the explicit finite partition sum; no claim of direct simple-metagraph enumeration.

Next: use this classification to bound the overlap between ordinary and anti unmarked loop sets, and deduplicate different physical pair marks to obtain simple metagraph loop counts. Compare peer [marked twin contraction](https://github.com/eliottcassidy2000/each-problem/commit/7470b5e4689e6d75a0e4b42ba7fd9b92215c2fbc), which answers the easier marked overlap, and [prior anti expansion](https://github.com/eliottcassidy2000/each-problem/commit/424295f64bd44f0506b3694c31f6b045035fe2b2). This classification concerns one defect orbit; it is separate from Hamilton extremality.
