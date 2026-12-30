# Transfer 1741 (S537): exact BLEX class counts and single-event kinetic graph

Source [S537 HYP-2021](https://github.com/eliottcassidy2000/math/commit/212cd0e3f1cba742d4f1cf7f0308f1842f1ded94) introduced binary danger-lex (BLEX): blockers beat observer, observer beats safe runners, blockers beat safe runners, and inside each equal layer the half-turn tournament is retained. Its small sampled pure counts 4,7,11,17 have an all-order geometric explanation.

## 1. Exact class space

Take n≥5, h=1/n, m=n−1 runners. At a generic nonwall time the blockers lie in the single circular arc (−h,h) around the observer, of length 2/n<1/2. Their half-turn tournament is therefore transitive in that arc order. The safe runners occupy the complementary arc (h,1−h), length 1−2/n>1/2. By the [signed-necklace theorem](https://github.com/eliottcassidy2000/each-problem/commit/1d8c9bef5a4d1a32f72616e0c1050c20234d3d44), every switching-transitive class on s safe runners occurs in this arc, regardless of the separate blocker placements. The cross-layer edges are fixed by BLEX and do not impose phase comparisons. Conversely a pointed BLEX graph determines the blocker/safe split exactly by the edges incident to observer, so two are isomorphic iff their safe-runner counts and safe half-turn classes coincide.

Write N_0=N_1=N_2=1, and for s≥3

`N_s=(1/(2s))Σ_{r|s, r odd} φ(r)2^(s/r).`

Then the number of full geometric BLEX classes is

`B_n=Σ_{s=0}^{m} N_s,quad G_n=N_m,quad 	ext{bad-only } B_n−G_n,quad	ext{mixed}=0.`

At n=4 both open layers have length 1/2 and are transitive, so B_4=4,G_4=1. For n≥5 the numbers begin

| n | B_n | G_n |
|---:|---:|---:|
|5|7|2|
|6|11|4|
|7|17|6|
|8|27|10|
|9|43|16|
|10|73|30|
|11|125|52|
|12|219|94|
|13|391|172|
|14|707|316|
|15|1293|586|

This reproduces the sampled n=4..7 counts **exactly** and predicts higher geometrical counts without a new census. All those configurations can occur at some primitive arithmetic time, by the prime-denominator rational approximation/CRT construction in the [pointed-phase theorem](https://github.com/eliottcassidy2000/each-problem/commit/7c4a6c1c3f9b97ae0035e7d8e740a47937e4b627); one large primitive clock can visit the whole open BLEX bank. This is not a universal reachability assertion.

From the odd-divisor formula, N_s=2^(s−1)/s + O(2^(s/3)·s), since proper odd divisors are ≥3. In particular as m→∞,

`B_n/N_m=2+2/m+6/m²+O(m^−3).`

Indeed sum by s=m−j, truncate j≤m/2 with exponentially small tail relative to N_m, and expand m/(m−j)=1+j/m+j²/m²+O(j³/m³). Sum geometric moments Σ2^−j=2, Σj2^−j=2, Σj²2^−j=6. Errors from nonidentity divisors are exponentially small. Thus good-only classes approach half the BLEX bank, unlike pure class labels retaining the raw pointed phase. This is a rigorous reduction in label count, not a proof that all primitive clocks hit the good portion.

## 2. Exact single-event geometric transition graph

Restrict to one event at a time: a generic moving-runner half-turn equality or collision (two phases coincide or are antipodal), or a single crossing of the threshold by one runner. No simultaneous events.

* If the safety layer is unchanged and one phase edge changes inside the safe layer, the induced class move is exactly the one-arc move of the [signed necklace XOR metagraph](https://github.com/eliottcassidy2000/each-problem/commit/0eb0ae9365f433333e999f6f249f3d1cea9d80d4). In interleaved coordinates it swaps adjacent letters, with the antiperiodic seam convention. Any such swap can be realized directly by making the two adjacent shifted positions meet at a distinct interior point and perturbing their order (for opposite letters this is an antipodal event). Blocker-only swaps only relabel a transitive layer; cross-layer phase changes are completely invisible by definition.
* If one runner crosses the threshold, exactly one vertex is added to or deleted from the safe half-turn layer, without changing any other safe pair orientation. Thus the between-layer class move is deletion or insertion of one vertex in its signed word. Every such deletion edge is geometrically feasible: in the larger graph choose a signed rotation placing the selected vertex first and complement so its bit is A. Realize its arc position at h, other A positions just above h in interleaved order, B positions near h+1/2 (still below 1−h since h<1/4). Move that selected runner across h, leaving all other threshold or half-turn signs strict. This realizes the two BLEX classes on the two sides. For the reverse deletion direction at the upper boundary, choose a signed rotation placing the selected vertex last, and complement so its letter is B. Give it shifted coordinate 1/2−h, actual coordinate 1−h, and all other interleaved coordinates in (h,1/2−h), in order. All other runners remain strictly safe while this runner exits through the upper boundary. Therefore both entry and exit can be realized as positive-motion local event types, with appropriate geometry.

The latter construction works also if there are other blockers: place them away from the boundary in their small arc, with all equalities avoided. It prices the actual deleted vertex, not just a height count. For s=0,1,2 the small graph cases reduce to direct insertion/deletion and the unique classes.

If desired, any one geometric interior crossing can be realized by an integer arithmetic clock with that wall at t=1/q for q=n p, p prime sufficiently large. At a threshold event assign the crossing runner residue p (lower side) or (n−1)p (upper side); choose all other residues, distinct and sufficiently close to the target positions, avoiding simultaneous walls and ensuring at least one residue coprime to q. Since the allowed residue restrictions exclude finitely many alignments and strict choices form an open set, enlarge p until choices are available (the units mod n have bounded gaps). Choose positive distinct representatives; at the upper event also make the other residue representative coprime to n−1 by CRT (take p>n, so gcd(q,n−1)=1). The crossing representative itself can be exactly p or (n−1)p, and a second runner chosen coprime to q and n−1 ensures primitive speeds. This only proves a single event can be physically achieved, not that a global graph path is arithmetic-realizable.

The resulting undirected BLEX event graph is a **graded union** of signed-necklace metagraphs with marked vertex deletion edges between consecutive grades. It is connected (all safe-subgraphs can delete to the empty grade), so merely showing abstract connectivity or ergodicity of this graph proves nothing about an individual speed orbit. Precisely the arithmetic coupling of successive events must still be kept by the decorated pressure/endpoint ledger.

Three archive lenses: [BLEX functor zoo](https://github.com/eliottcassidy2000/math/commit/212cd0e3f1cba742d4f1cf7f0308f1842f1ded94), [independent endpoint pair](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [deletion-contraction geometry](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e). The [S535 all-mixed raw-phase result](https://github.com/eliottcassidy2000/each-problem/commit/7c4a6c1c3f9b97ae0035e7d8e740a47937e4b627) is complementary: BLEX avoids the label tax precisely because it throws away cross-layer phase. No unrestricted lonely runner proof.
