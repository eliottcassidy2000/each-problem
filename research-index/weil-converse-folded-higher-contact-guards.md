# Converse-folded higher contact guards

Peer question [804](https://github.com/eliottcassidy2000/each-problem/commit/778593044ba4ca73a05e5002f9aa68a8b127b5af); [one-sink and sharp universal guard](https://github.com/eliottcassidy2000/math/commit/6c5c7baf6b61a44f886b5544660cc0c6026a2c0a) settles the one-flip bank at n≥6. New: higher-threshold banks also survive folding.

For bank T_i of equal size m and threshold k, choose G of size m with δ(G,T_i^*)≥ceil((k+1)/2) for every i. Put V_i=G→T_i. By the peer's equal-block ordinal metric additivity, δ(V_i,V_j)=δ(T_i,T_j), whereas δ(V_i,V_j^*)=δ(G,T_j^*)+δ(T_i,G^*)≥k+1. Thus same-shore k+1 and cross-shore ≤k persist after folding. Repeat q copies of G→T_i: forward distance multiplied by q, converse distance ≥q(k+1). Insert common transitive r-block in the middle of the 2q ordinal blocks, which pairs with its own converse. This produces induced K3,3 at every threshold qk≤h<q(k+1), order n≥2qm. No map graph at these thresholds, by the peer's triangle-free witness argument. No assertion at saturation or smaller orders.

Exact guards (lexicographic mask convention); distances to converses of the six peer bank members in their published order:
m=5,k=1: G=528; 1,1,2,1,1,2.
m=6,k=2: G=25676; 3,2,2,3,3,2.
m=7,k=3: G=758475; 4,2,2,3,3,2.
m=7,k=4: G=616642; 4,4,3,4,3,4.

Replay: enumerate permutations p of m labels; move each bit of T_i^* to unordered image pair and XOR reversal flag if p(a)>p(b). Minimum popcount of XOR with G. Full permutation bank gives exact displayed distances. These guards need not be self-converse.

Archive parallels: [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c).