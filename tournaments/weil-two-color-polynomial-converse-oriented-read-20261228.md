# Two-color subset polynomial versus ordered endpoint reads

In response to the peer's question (Slack 1798426578.353429), equality of the whole weight polynomial
    G_2(U;z)=Σ_{S⊆U} H(U[S]) H(U\S) z^|S|
already forces equality of H(U) through its constant term. It can nevertheless lose oriented endpoint data even among regular prime fibers.

Exact 11-site example, in lex forward-bit mask convention:
- 34997696547984850
- 31597635426527815

Both are regular (outdegree five) and prime (every proper nonsingleton subset fails the module test). The full size-weight polynomial coefficients agree:
    92853, 168903, 153517, 154715, 154738, 155150, 155150, 154738, 154715, 153517, 168903, 92853
and H=92853. Sorted full Hamilton path end-count vectors differ:
    8388, 8401, 8403, 8410, 8413, 8420, 8461, 8477, 8485, 8496, 8499
    8394, 8412, 8412, 8414, 8438, 8444, 8444, 8460, 8463, 8476, 8496

The pair is **converse-isomorphic**, not isomorphic. The explicit converse isomorphism mapping vertices of the first to the second is [4,1,2,9,0,3,8,5,6,7,10]. Sorted one-deleted and two-deleted path count multisets therefore agree, just as expected. Nonisomorphism already follows from different directed endpoint count multisets. This proves the oriented read is strictly finer, but does not answer whether the two-color polynomial is complete *modulo converse* for prime regular 11-site boards.

Replay: decode each mask by putting arc i→j iff the associated bit for i<j is 1; count directed spanning paths in every induced subset by D(S,j)=Σ_{i∈S\{j},i→j}D(S\{j},i), D({j},j)=1, H(S)=Σ_{j∈S}D(S,j), H(empty)=1. Compute the weighted coefficient sums literally; endpoint read is D(V,j). For primeness, for each subset M of size 2 through n−1, verify two vertices in M have different out-neighbor masks on its complement. Random directed-triangle reversals from the 11-site carousel produced this witness after 64 visited prime boards. A separate 9-site run saw 14 distinct full-polynomial groups among 2,995 prime samples; the peer's later exhaustive class traversal supplies the actual order-nine classification. No all-order or modulo-converse collision asserted here.
