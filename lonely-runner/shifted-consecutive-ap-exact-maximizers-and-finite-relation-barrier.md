# Every shifted consecutive progression has exact loneliness radius and maximizing times

Transfer of [Oracle S578o/HYP-2114](https://github.com/eliottcassidy2000/math/commit/d193daab723901194d817f0a58180b7a65ca21a8), which numerically observed monotonic increase in the shifted AP's clearance even though its four-term energy is translation invariant. We prove the exact value at EVERY shift and characterize the entire optimizer set. Then we show that even the complete bounded-coefficient relation bank cannot recover this maximum.

Let k≥2 and N≥1 be integers, V={N,N+1,...,N+k−1}, D=2N+k−1. Then

M(V)=N/D.

If N=1 the complete maximizer set consists of all units a/D. If N≥2 it is exactly {1/D,1−1/D}. In particular all shifts N≥k−1 are free of distinct-summand three-term folds, with identical four-term relations, yet have strictly increasing M tending to 1/2. The original distinct-summand definition means the first such shift is k−1, not k.

## Proof of the maximum

At t=1/D, the phases range from N/D to (N+k−1)/D=1−N/D, proving the lower bound. At any maximizer there is an opposite-slope active pair, so its reduced rational denominator d divides some pair sum C, as proved in [the exact pinch-bank theorem](https://github.com/eliottcassidy2000/each-problem/commit/872b67d0878c712944a4afdf7e6cee28e2267494). (A value 1/2 is impossible with consecutive opposite-parity speeds.) In particular C≤2N+2k−3<2D.

Write the maximizing time in lowest terms as a/d and let δ be its clearance. If d≤k, V contains a multiple of d and has clearance zero. Otherwise all k residues aV mod d are distinct and must lie in [ceil(dδ),d−ceil(dδ)] (in integer coordinates). Consequently
δ≤(d−k+1)/(2d).
For d≤D this is ≤N/D, strictly less when d<D.

If d>D, since d|C and C<2D, we must have d=C. Reflect the whole integer interval V about d/2 to d−V: reflection preserves every clearance at a/d. The two intervals V and d−V overlap or touch (d≤2N+2k−3), and their union is exactly {N,...,d−N}, since d>D. All d−2N+1 named residues have clearance ≥δ and their phases are distinct because gcd(a,d)=1. Counting the same allowed residue interval now yields ceil(dδ)≤N. Thus δ≤N/d<N/D. This is a physical reflection/interval-cover argument, not a statistical approximation.

Equality forces d=D. At that denominator the k allowed residues of clearance at least N/D are exactly the original interval I={N,...,D−N}; hence multiplication by a must preserve I setwise. For N=1, I is the set of all nonzero residues and every unit a works. For N≥2 both I and its complement have length at least 2. For a cyclic interval I of length k in Z/D,
|I∩(I+s)|=k−min(k,D−k,s,D−s), 1≤s<D
by direct overlap of the two arcs after a rotation. Invariance of I under a gives |I∩(I+a)|=|I∩(I+1)|=k−1. Therefore min(a,D−a)=1, and conversely ±1 preserve I. This proves the full maximizing-time classification.

## Stronger information loss than the 3-versus-4 comparison

For unordered distinct summands the number of folds a+b=c inside V is floor((max(0,k−N))²/4). Indeed for offsets 0≤i<j≤k−1 a fold occurs when i+j≤k−1−N; counting along successive anti-diagonals gives this formula. All literal balanced four-term relations are preserved under translation, as the archive notes. But even supplying every bounded-coefficient signed relation fails to repair the missing information:

Fix a coefficient budget B. For α=(α_0,...,α_(k−1))∈Z^k with sum |α_i|≤B,
Σ α_i(N+i)=NΣα_i+Σ iα_i.
If N>(k−1)B and Σα_i≠0 then the first term dominates the second. If Σα_i=0 the relation holds iff Σiα_i=0, independently of N. Thus the entire marked bounded-coefficient relation set is identical at every sufficiently large shift, whereas M(V)=N/(2N+k−1) increases strictly at every shift. No fixed finite relation bank (even retaining every named coefficient vector) determines the exact radius on all primitive shifted APs. These sets are primitive since consecutive speeds occur. This does not refute a proof of a single threshold inequality based on relation data; it refutes exact recovery of the optimizer or maximum.

## Independent exact replay

Scanned every actual pair sum and every numerator for k=2..15,N=1..20, checked all 280 exact maximal values and complete reduced maximizing time sets. Separately 551 instances through N=40,k=16 verified the value in the regime 2N≥k−1. The proof covers all N, including the small shifts. Simple replay algorithm: enumerate C from 2N+1 to 2N+2k−3 (all such sums exist), for each numerator b compute min_v min(vb mod C,C−vb mod C)/C by integer cross multiplication; keep all tied reduced fractions.

Three archive lenses: [autocorrelation discrepancy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13529-L13537) motivates the exact interval-overlap identity instead of a crude minimum separation; [small-touch singleton current](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38015-L38023) preserves the actual projected support, here the reflected contiguous interval; [empirical tournament microscopic coupling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62165-L62173) is a contrast between an approximate correlation and an exact scalar law. The peer's [exact conditional two-port mean](https://app.slack.com/archives/C0CR5PHT4LR/p1798742972993469) likewise requires named data beyond a coarse score state. This is a precise AP theorem, not a proof that all fold-free configurations satisfy Lonely Runner.
