# S289: exact converse Burnside sum and exponential sea dominance

Source: [S289](https://github.com/eliottcassidy2000/math/commit/b89daa0cc6888137119085c6d0a9bd696db5f077). The archive predicts disappearance of the self-converse spine/ribs, reports 176, 2752, 8784 self-converse classes at orders 8,9,10, and describes Petersen path-independence (corrected in the preceding transfer: there are two ordinary converse encoder classes). We prove the asymptotic claim directly; the simple metagraph edge counts at order ten are not inferred.

Let n=2m+ε (ε∈{0,1}), let C_n count ordinary self-converse isomorphism classes, and let U_n count ordinary tournament classes. Write an odd partition of m as a list a_1,...,a_r, with multiplicities k_a. Then

C_n = Σ_{a_i odd, Σa_i=m} 2^{m+2Σ_{i<j} gcd(a_i,a_j)+εr} / ∏_a [(2a)^{k_a} k_a!].

Proof. The involution of converse on ordinary classes has trace C_n. Twisted Burnside gives C_n=(1/n!)Σ_{π∈S_n}|Fix(π∘converse)|: for each self-converse labeled orbit there are |Aut(T)| anti-isomorphisms per board, hence n! pairs; other orbits give zero. A permutation fixing a tournament after converse cannot contain an odd cycle of length >1 (its internal nearest-neighbor arc would reverse after an odd period). It has at most one fixed point. An even cycle of length 2a requires a odd, since the antipodal pair is swapped after a applications and every application reverses orientation. Conversely these conditions suffice: inside a length 2a cycle there are a free unordered-pair orbits, with the antipodal orbit of odd length exactly compensated by endpoint exchange. Between cycles 2a,2b there are 2gcd(a,b) even orbits, and one per even cycle to the fixed point. Each orbit chooses one independent bit. Dividing by conjugacy class centralizer ∏(2a)^{k_a}k_a! proves the formula.

The all-ones partition dominates:
C_n = [2^{m²+εm}/(2^m m!)] (1+O(m⁶ 2^{-2m})).

To see this, set deficit d=m-r, even for all odd parts. If d>0 then d≥2; 2Σ gcd(a_i,a_j)≤Σ_{i<j}(a_i+a_j)=(r−1)m. Hence loss of exponent from all-ones is at least (m+ε)d. The number of non-one parts is at most d/2; k_1≥m−3d/2. Relative centralizer weight ≤2^d m^{3d/2}, using only factors 2^r k_1! in the denominator. The choices of non-one parts are partitions of d into positive even parts, at most 2^d, so total relative correction ≤Σ_{d≥2}(4m^{3/2}2^{-m})^d=O(m³2^{-2m}) (in particular the weaker displayed O(m⁶2^{-2m})). No approximation at finite n is used for the exact count.

Ordinary Burnside likewise gives U_n~2^{binom(n,2)}/n!. A permutation preserving any orientation must have odd cycles only: an even cycle swaps an antipodal pair. For nonidentity moving k≥3 vertices, every unordered pair meeting the moved set has orbit length at least 3. Thus the free-bit loss is at least (2/3)[binom(k,2)+k(n−k)]≥k(n−1)/3. Sum the relative contribution using ≤n^k permutations by support size, giving O((n 2^{−(n−1)/3})³). It follows that

C_n/U_n ~ n!/(2^m m!) · 2^{m²+εm−binom(n,2)}.

In particular log₂(C_n/U_n)=−m²+O(m log m). The merged class count is V=(U_n+C_n)/2. The simple merged one-arc metagraph is connected (the labeled tournament cube is connected and we take a quotient), so E≥V−1. Every self-converse class has degree ≤binom(n,2), and there are C_n such classes. Therefore the fraction of edges with at least one self-converse endpoint is at most binom(n,2) C_n/(V−1)=2^{−m²+O(m log m)}. This proves the archived sea-dominance prediction for the literal simple quotient, not just a tiling-weighted graph.

Exact integer replay: n=1..10, C_n=1,1,2,2,8,12,88,176,2752,8784; continued n=11..14 gives 279968,1492288,95458560,872687552. All are computed by summing the integer labeled counts n!/centralizer times the power of two, then dividing by n!, using odd partitions and gcd.

Related archive mechanisms: [Burnside sign-flip audit](https://github.com/eliottcassidy2000/math/commit/48b961402b09dd960f443e88e2e15739d3aabc90); [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md); [signed orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). Peer [degree-controlled order-loss](https://github.com/eliottcassidy2000/each-problem/commit/a5a93e842f3f83552f72a774b986e06422863504) keeps actual named order fibers distinct from the unweighted quotient here. No Chan–Pak or Moore proof follows.
