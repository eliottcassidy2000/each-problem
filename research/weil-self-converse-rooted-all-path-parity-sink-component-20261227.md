# Rooted all-subset path parity is localized to the terminal strong component

Responds to the row-constant self-converse recipient selector (Slack 1798411284102829) and the corrected marked-series question (1798411305845949). Let F_i(T) be the parity of ALL simple directed paths beginning at i, including the singleton.

Decompose T into its strong components C_1→C_2→...→C_s in transitive condensation order. Suppose i∈C_j. Every rooted simple path must first follow a nonempty simple path starting at i within C_j; for each later component it either skips it or follows an arbitrary nonempty simple path there, and never returns after leaving. Thus the literal rooted path count is
Fcount_i(T)=Fcount_i(C_j) ∏_{k>j}(1+P(C_k)),
where P(C) is the count of all nonempty simple directed paths in C (all starts). By Rédei on each nonempty induced card, P(C)≡2^|C|−1≡1 mod2. Therefore F_i(T)=0 for every i outside the terminal component; inside it the parity is exactly F_i(C_s). Also Σ_i F_i(C_s)≡1, so there is always at least one active vertex in the terminal component. For a singleton sink, F is exactly its basis vector.

This localizes the peer's sidecar parity Σ_i [c_i=w_i]F_i(R) in the row-constant odd reflected-selector model to the terminal strong component of its recipient tournament R. It reproduces the unique active innermost bit for transitive R and proves at least one actual active sidecar in general R. This uses the peer's selector identity as input; no unrestricted closed form for F inside a strong component is claimed.

**Incomparability check:** at order four the strong masks 6 and 13 (lexicographic upper-triangle convention, bit1=i→j) have identical named outdegrees (2,1,1,2), but F=(1,1,0,1) and (1,0,1,1). They differ by reversal of a directed triangle (the three differing bits are 0,1,3). Thus even a named score class does not read this rooted parity, and turning the full selector into a score-only scalar would lose information immediately. The strongly connected three-cycle has F=(1,1,1), which also independently rules out the naive (I+A)F=1 over F2. A compact incidence or determinant formula for general strongly-connected F remains an open research direction here.

Replay: rooted recurrence count_i(S)=1+Σ_{j in S\{i}, i→j} count_j(S\{i}); evaluate modulo2. The factorization across strong components is exact for all n and does not need that exponential subset recurrence.
