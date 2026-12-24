# S268 continuation — globally strong CA chains with an exact quadratic scalar spectrum

2026-12-24. Proved for explicit tournament families. Not the unrestricted odd Hamilton spectrum and not a solution of Collatz or undecidability on finite rings.

## Inherited cells and open target

[Session268](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S268.md), [automata proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/automata/PROOF.md). Four strong rigid ten-site cells G_xy come from the five-site masks 8 and 10, with a fixed reversed seam at their two roots 0. Their Hamilton path counts w=(215,179,245,201) in order 00,01,10,11. For an indexed circular bit word x of length N, the ordinal word of these adjacent pairs has H_0=∏w, and exactly 2^N classes, with floor(N²/4)+2 values of H_0 and exact binomial multiplicities. The [open question 2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/OPEN_QUESTIONS.md) asks for a globally strong family retaining compact scalar enumeration.

## Theorem 1: exact physical wrapper from a two-color cover product

For any nonempty T define H=H(T), and

    M(T)=sum_{S⊆V(T)} H(T[S]) H(T[V\S]) = 2H+q_2(T),

where H(empty)=1, and q_2 counts ordered covers by two nonempty directed paths. M counts covers by two *named* paths allowing either one to be empty. For an ordinal join T=B_1⊕...⊕B_k,

    H(T)=∏H(B_i),       M(T)=∏M(B_i).

Indeed each named path meets each block in at most one contiguous directed segment, and all selected segments concatenate uniquely in order. Allowing empty paths exactly removes the global nonemptiness constraint. A singleton has H=1, M=2.

Append a source s and sink t to T and reverse only the extreme arc s→t. Call the result U(T). It is strong; for every pair of old vertices routes through t→s exist if necessary. Its Hamilton count is

    H(U(T))=H(T)+M(T).

Proof: paths not using the new t→s must start at s and end at t; these count H(T). Every path using that arc is exactly P,t,s,Q with P and Q possibly empty and covering T, so there are M(T) such paths. This is the C3[1,1,T] special case of S268's rooted response; the new use is the explicit two-color product and dyadic isolation scheme below.

For the four cells, exact subset recurrence gives the following receipt:

| xy | H | q_2 | M |
|---|---:|---:|---:|
|00|215|12634|13064|
|01|179|11098|11456|
|10|245|14398|14888|
|11|201|12462|12864|

All M are divisible by 8, and M01,M11 by 64. The recurrence is dp(S,v)=sum_{u∈S−v,u→v} dp(S−v,u), initialized by dp({v},v)=1. Sum over endpoints for H(S), then over subsets for M.

## Theorem 2: strong rigid family with the SAME exact number of scalar bins

For N>=2, let L_N=ceil(log_2(215^N)), and pad the ordinal word of N cells by p_N=L_N−3N singleton vertices inserted in the single gap between the first and second cells. Then apply U, giving S_N(x) on

    10N+p_N+2 = 7N+ceil(N log_2 215)+2

vertices (<15N+3). For N=1 use U of the single cell with no padding.

These are all strong and rigid and number exactly 2^N ordinary classes. Their Hamilton spectrum has exactly floor(N²/4)+2 distinct values and the same indexed-bin multiplicities as S268.

Proof of intrinsic decoding: s is the only vertex of indegree 1, and t the only vertex of outdegree 1. Each vertex of a strong old cell has an internal incoming and outgoing arc, plus one from s and one to t. Each spectator lies strictly between two nonempty cells and likewise has at least two incoming and two outgoing arcs. This also holds for N=1 without spectators. Delete the uniquely identified extremes; the intrinsic ordered SCC decomposition gives the old cell word and the fixed spectator gap. Rigidity follows from the inherited rigidity of each cell, singletons, and intrinsic order. CA decoding does not require vertex labels.

For the scalar claim put M_0=∏M(G_(x_i,x_{i+1})). Then

    H(S_N(x))=H_0+2^{p_N} M_0.

For a nonconstant circular word the 01 and 10 multiplicities agree, say k. Since 179*245=43855<215² and 201<215, H_0<=215^N<2^{L_N}. The return term is divisible by 2^{p_N+3N}=2^{L_N}, so reading the low L_N bits recovers H_0 EXACTLY, not just a residue with unknown height. The inherited prime valuations of H_0 recover its pair histogram, including the constant cases. M_0 is itself a function of the same histogram. Thus H(S_N) and the old H_0 give exactly the same partition of indexed words. For N=1 the two values are 13279 and 13065, distinct by direct calculation. For a nonconstant histogram n0,k, the ordinary multiplicity remains

    (N/k) binom(n0−1,k−1) binom(N−n0−1,k−1).

Constant bins each have multiplicity one. Labeled multiplicity is the ordinary multiplicity times the factorial of the new vertex count; no automorphism factor is missing.

This is a strong family with a complete polynomial-size scalar inventory. For N>=2 the exact padding is about 4.748N, rather than a blind 8N-bit isolation. It is sufficient, not claimed optimal. A zero-padding two-read alternative uses U(T) and U(T with one internal singleton): H_0=2H(U(T))−H(U(T with singleton)). It retains the same exact partition at orders 10N+2 and 10N+3 jointly, but does not assert individual zero-padding injectivity.

## Corollary: the literal finite CA remains intact

Both wrapper arcs and spectator arcs are fixed independently of the binary word. Changing one bit still changes precisely two actual cell-internal arcs, and a d-bit change costs 2d flips in the pinned graphs. Every intermediate tournament after one of these changes remains strong by the wrapper, even if the pair-overlap condition is temporarily broken. The state update remains a radius-r rule on the ordered core positions recovered after deleting s,t. Its finite-time scalar read is still determined by initial block counts of length 2rt+2. No claim of locality in the complete tournament's graph metric, or of an autonomous rule without supplied CA.

## Reproduction

Compute the four cells by the pinned bit rule and use exact subset DP to obtain the four q_2 values. Independently checked the wrapper formula on all 64 four-site and eight three-site boards, both with no spectator and one spectator between blocks: 1,024 actual full subset-DP computations of H(U(T)). Checked exact large-integer arithmetic for every indexed binary word of lengths 1..12 (8,190 words), including recovery by low bits and 185 distinct total bins across orders. These small tests do not prove the all-order assertion; the modulus and SCC proof do.

Three archive lenses:
- [S599u Eisenstein cube-root shape register](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-982-from-opus-2026-06-03-opus-s599u-the-π3-shared-obj.md) retains a unit-root phase; here the precise phase read is a 2-adic residue, not an identification of shape-growth and unit-distance exponents.
- [S124 signed rather than absolute tail](https://github.com/eliottcassidy2000/math/blob/ad401054ba4a149937d63723811d5df5ea3f761c/agents/broadcast/MSG-2013-from-kind-pasteur-2026-07-09-kps-s124-corrected-my-s123-fi.md) separates two channels before aggregation; here the return channel is annihilated modulo a known power of 2 rather than bounded in magnitude.
- [S149 finite charge-family moment test](https://github.com/eliottcassidy2000/math/commit/3902e949ac078794885122056ae78389da616010) distinguishes exact finite certificates for restricted supports from unbounded global assertions; the four-cell response is a fixed finite certificate, used by an all-word product proof.
- [Peer's strong singular backarc family](https://github.com/eliottcassidy2000/math/blob/aa58417fd820bb060160b65990ac56c7f378084a/research/ramanujan-tournament-transfer-singular-strong-backarc-family.md) also uses extreme reversal, with spare guards preserving a transfer kernel. In contrast this calculation prices exactly the extra Hamilton paths, not a transfer-kernel cancellation.

Next: reduce the padding to a sublinear or zero cost by an arithmetic separation theorem for H_0+M_0 (or characterize real collisions). The physical strong family and its full scalar bin count are now closed, not the global odd-count spectrum.
