# S577 transfer: staircase Hamilton count has exact logarithmic growth scale, hence no constant-coefficient recurrence

Source [S577 actual hypothesis](https://github.com/eliottcassidy2000/math/blob/e36530a7fe8c3a3a460ee51649861860682e03bd/05-knowledge/hypotheses/HYP-2095-allzero-staircase-k7-k8.md) asks for a linear recurrence at higher order and extension at k=9. The actual tournament is transitive order A_1,...,A_k,B_1,...,B_k except reversed matching arcs B_i -> A_i. A Hamilton path may be read as an increasing word interrupted by named backward matching arcs.

## All-order growth result
Let H_k count directed Hamilton paths. Then
    log H_k = 2k log k - 2k log log k + O(k).
In particular no nonzero constant-coefficient linear recurrence of any finite order can hold eventually. This does not exclude recurrences with variable coefficients.

Upper bound: if the path uses exactly r backward arcs, choose their labels in binom(k,r) ways and their order in r! ways. They delimit r+1 increasing runs. Each of the remaining 2(k-r) vertices can be assigned to one run, where its internal order is forced by rank. Some assignments are invalid, but all genuine paths are encoded injectively. Hence
    H_k <= sum_(r=0)^k binom(k,r) r! (r+1)^(2(k-r)).
Bound the sum by (k+1)2^k max_(0<=r<=k) (r+1)^(2k-r). For r+1<=k/log k the desired logarithmic upper bound is immediate. Otherwise write x=(r+1)log k/k>1. For large k, log(r+1)>=(1/2)log k and r>=(r+1)/2. Thus
    (2k-r)log(r+1)
    <= 2k log(k/log k)+k(2log x-x/4),
whose last parenthesis is uniformly bounded above. This proves the upper bound.

Lower bound: take a=floor(k/(2log k)), for k large enough that a>=2. Select the a smallest and a largest matching labels as backward arcs. Use a fixed order with all small labels first, all large labels last. The k-2a central unmatched labels each give A_h and B_h. Independently put each A_h in any of the a-1 internal runs between consecutive small-label descents, and each B_h in any of the a-1 internal runs between consecutive large-label descents. Insert vertices in increasing rank inside each run; all other runs have no extra vertices. Each A run is valid since its previous small A_i precedes A_h and its next B_j follows every A. Each B run is valid since its previous large A_i precedes every B, and its next large B_j follows B_h. The two kinds of extra vertices never meet inside a run, so the forward matched exclusion A_h -> B_h causes no error. Consecutive selected descents with empty middle run have A_i -> B_j since their labels are distinct. The initial and final vertices are the first B and last A of the selected descents. Every assignment is a distinct Hamilton path. Therefore
    H_k >= (a-1)^(2(k-2a)).
Its logarithm is 2k(log k-log log k)-O(k), as required. Even the simpler k! lower bound (all matching arcs used, any order of the blocks) excludes constant-coefficient recurrences, since every such recurrence grows at most exponentially by a fixed companion-matrix bound.

The directed triangle count is exactly k(k-1): every triangle must contain one backward arc, never two because these are disjoint edges; for each B_i -> A_i, exactly the k-1 vertices with ranks strictly between A_i and B_i close a directed triangle. The published score range is wide rather than nearly regular; this is not a regular Hamilton extremal family.

## Exact numerical extension
Independent Held-Karp replay in rank order A,B, using one bit mask of live out-neighbours per vertex, reproduces k=7,8 and yields
|k|H|
|--:|--:|
|7|562685|
|8|11222321|
|9|262755369|
|10|7110764837|

Replay recurrence P(S,v)=sum_(u in S minus v, u->v) P(S minus v,u), P({v},v)=1, sum P(V,v). These tested counts and all DP entries are exact integers below 2^53 (the largest full count is 7,110,764,837; partial entries may also be bounded by the full board's count using extension of paths in a tournament, or simply use integer arithmetic in the replay). No conjecture about a closed norm representation is needed.

Archive lenses: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [no-revisit vs independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). This resolves the constant-coefficient recurrence question in all orders while separating the physical run constraints from the crude rank-counting gauge. It is not a proof of LRC or of Hamilton extremality.
