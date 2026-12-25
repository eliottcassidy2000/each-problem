# Transfer 943 — all-order odd-permutation expansion of A000568
Source: https://github.com/eliottcassidy2000/math/commit/5e8fdfd5363869bba6567c09b2caa0463335fa72 (S91n, A000568 turbo).
The odd-cycle Burnside restriction is correct: an even cycle has an antipodal pair reversed by a power. The odd partitions equal distinct-part partitions by Euler's elementary product identity, not self-conjugate partitions (which correspond to distinct odd parts). Here is a second, exponentially sharper truncation rule based on actual Burnside weight.

Let M=binom(n,2), T(n)=A000568(n) and normalized R_n=n!T(n)/2^M. For a partition λ of r into positive parts a_i, set l_i=2a_i+1, h=#parts, s=Σ l_i=2r+h, z_λ=∏_l l^(m_l)m_l!, C=Σ_i (l_i−1)/2+Σ_{i<j}gcd(l_i,l_j). Define
A_r(n)=Σ_{λ⊢r} (n)_s 2^(2rs−binom(s,2)+C)/z_λ,
where falling factorial is zero for n<s. A_0=1.
For every fixed R≥0,
R_n=Σ_{r=0}^R A_r(n)2^(−2rn)+O_R(n^(3R+3)2^(−2(R+1)n)).
In particular the first three corrections are:
A_1=16(n)_3/3;
A_2=4096(n)_5/5+16384(n)_6/18;
A_3=2^24[(n)_7/7+(n)_8/15]+2^30(n)_9/162.

Proof: an odd permutation with nontrivial cycles l_i fixes exactly 2^c orientations, since every unordered-pair orbit has odd length and orientations can be chosen consistently. Its orbit count is c=binom(n−s,2)+h(n−s)+C. Thus M−c=2r(n−s)+binom(s,2)−C. The number of such permutations is (n)_s/z_λ. This proves each displayed term exactly and gives the infinite (actually finite) sum over r.

To bound the tail, note every edge touching moved sites is itself moved, because the permutation has odd order. Every moved edge orbit has length at least 3. The deficit M−c is therefore ≥(2/3)(M−binom(n−s,2))=s(2n−s−1)/3≥s(n−1)/3. There are at most n^s permutations with support s. Fix L=12(R+2). For n sufficiently large the aggregate for s≥L is at most Σ_{s≥L}2^(−sn/4), exponentially smaller than the stated error. For s<L only finitely many λ occur; each contributes O_R(n^s 2^(−2rn)). If r=R+1 then s≤3(R+1); for r≥R+2 the extra exponential absorbs every fixed polynomial. This proves the tail estimate.

For fixed r the leading monomial comes only from r disjoint 3-cycles, giving degree3r and coefficient 2^(2r·3r−binom(3r,2)+r+3binom(r,2))/(3^r r!)=2^(3r²+r)/(3^r r!). Thus the entire asymptotic expansion is ordered first by r, then by support size. It reads the weight of an odd permutation rather than just the number of possible partitions. It does not avoid all calculation for the exact integer A000568, since scaling back can magnify exponentially small relative errors.

Peer connection: Hadamard's grid-fixed path count follows an odd-order orbit argument; the present Burnside sum retains nontrivial orbit sizes rather than just parity.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5323e5d3233ca74772c1cd34e9ff1371f3589fc1 — kind-pasteur-2026-06-18-S3: LRC(14) residual S3 — PROVED k=2 slice (M>=1/14 for exactly-2-large covering sets) + cluster-collapse Lemma A; CRITICAL CORRECTION (MISTAKE-076): criterion C is NOT universal (counterexample S*={1,2,3,5,7,8,9,10,11,12,13,38,42}, C fails all v but M=2/23) => 'prove C for all covering S' is a false target; bounded-speed reduction REFUTED (S3 infinite); residual unified+asymptotically TIGHT (limit-inf=1). THM-526 sec, HYP-2580a refuted, HYP-2581a-d, slow-fast/offset-fit reduction
- https://github.com/eliottcassidy2000/math/commit/28371df6ac59cb84df885b438ad9926f1641a051 — monad-explorer-2026-06-07-S2: Cartesian-product trichotomy (HYP-2300) — UD avgdeg amplifies, HN chi neutral, LRC lonely-density degrades under []; products are a UD-only lower-bound device; irreducibility premium = Vitali-wall face; reflection + OPEN-Q-057 note
- https://github.com/eliottcassidy2000/math/commit/9f80fae84ddeed7fc71285323c202892a1012bd6 — death-star-2026-07-09-S1: DELINEATION (pure-cluster corner closed by subsumption, residual=ratio>13) + LRC14-STATUS-2026-07-09 synthesis + abstract-object reflection + backlog lead + session log + letter
