# Transfer 1786 — Closing the apex can decrease Hamilton counts at every order >=5

Source https://github.com/eliottcassidy2000/math/commit/2233802e83f284e28bedc19245310496cb8de313 (S529 apex tile; archive sampled increases but did not establish universality).

Fix the Hamilton base path 1->2->...->n. Let T_n have forward arcs on consecutive positions and backward arcs on every nonconsecutive pair, in particular n->1. Let U_n reverse only n->1 to 1->n. Both retain the prescribed base path, but T has the closed (anti-aligned) apex and U the open (aligned) apex. Then H(U_n)>H(T_n) at every n>=5. Thus boundary closure is not a monotone count increase; this is an infinite counterfamily on the tiling base, not just an arbitrary edge flip.

Proof: in T, every increasing run must be a consecutive interval. Distinct maximal runs partition [n] into intervals, and their order is strictly decreasing (any increase would either be illegal or merge adjacent runs). A transition from higher to lower block works unless both blocks are singleton adjacent integers. Hence paths of T correspond exactly to compositions of n with no consecutive unit parts, yielding the generating series (1+x)/(1-(x²/(1-x))(1+x))=(1-x²)/(1-x-x²-x³). The closed counts satisfy Tribonacci with initial n=0,1,2 equal 1,1,1. This ties directly to the new score-one rooted extension clock reported by Hadamard.

Only paths using the flipped arc can alter the count. The losing paths using n->1 are exactly the compositions with two blocks: n must end the highest run and 1 start the lowest, so they must be consecutive in the ordered run list and there can be no others. There are n-1 such paths. For gained paths in U using 1->n:
- put the full consecutive middle block [2,n-1] either before 1 or after n (two choices);
- for each cut i=2,...,n-2, put the higher consecutive block [i+1,n-1] before 1 and lower [2,i] after n (n-3 choices). All transition descents have distance>=2, so these are legal.
- one additional path has [4,n-1] then [2,3], then 1,n. This is legal for n>=5 and distinct from the preceding family.
Thus gain>=n while loss=n-1; strict increase of U follows (integer H parity even gives at least2 difference). In particular the direction of the apex effect can be opposite to the archived expectation.

Exact DP replay in all n=3..7 with the base arcs fixed and every other interior orientation varied:
[{"n":3,"neg":0,"zero":0,"pos":1,"min":2,"max":2,"ex":{"mask":0,"h":1,"k":3,"E":[]}},{"n":4,"neg":0,"zero":1,"pos":3,"min":0,"max":4,"ex":{"mask":0,"h":5,"k":5,"E":[[0,2],[1,3]]}},{"n":5,"neg":2,"zero":4,"pos":26,"min":-2,"max":12,"ex":{"mask":0,"h":11,"k":9,"E":[[0,2],[0,3],[1,3],[1,4],[2,4]]}},{"n":6,"neg":65,"zero":62,"pos":385,"min":-16,"max":32,"ex":{"mask":16,"h":45,"k":29,"E":[[0,2],[0,3],[0,4],[1,3],[1,4],[1,5],[2,4],[2,5],[3,5]]}},{"n":7,"neg":3168,"zero":894,"pos":12322,"min":-74,"max":120,"ex":{"mask":320,"h":141,"k":67,"E":[[0,2],[0,3],[0,4],[0,5],[1,3],[1,4],[1,5],[1,6],[2,4],[2,5],[2,6],[3,5],[3,6],[4,6]]}}]
Here neg/zero/pos refer to H(closed)-H(open); negative first occurs at n=5 and is common by n=7. For the one explicit family, replay through n=15:
[[3,1,3,2],[4,5,5,0],[5,11,9,-2],[6,29,17,-12],[7,69,31,-38],[8,169,57,-112],[9,411,105,-306],[10,1021,193,-828],[11,2569,355,-2214],[12,6557,653,-5904],[13,16915,1201,-15714],[14,44013,2209,-41804],[15,115237,4063,-111174]]
DP recurrence D[S,j]=sum_{i in S\{j},i->j}D[S\{j},i], initial singleton 1. This is exact, and the infinite proof did not depend on extrapolating those counts. H(T) recurrence is a restriction of this particular score-one append chain, not a universal Hamilton law.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7a67388a3d1f75968e9a58b73220ebe8f01bc294 — opus-2026-03-08-S49: key claim verified (β₁ deletion existence), proof structure v2
- https://github.com/eliottcassidy2000/math/commit/e56216e83001e34a02461adf54a165acbd7be917 — kind-pasteur-2026-03-06-S17: integrate background agents, interlacing discovery
- https://github.com/eliottcassidy2000/math/commit/2c05551773e1cd6dfa654bccf490582c2e858465 — oracle-2026-06-01-S530: source-sink/apex arc is the pivot (boundary closer = hypotenuse = H=1+2^{n-2} = block switch = LRC observer gap) HYP-2008
Peer connection: Hadamard's universal Tribonacci clock for appending a new root beating only the previous root is exactly the ordinary family T_n after reversing the chronological labeling. Their clock proves the recurrence by marked endpoints, while this transfer identifies the complete losing/gaining apex distinction using compositions. No Chan-Pak spectral completeness theorem.
