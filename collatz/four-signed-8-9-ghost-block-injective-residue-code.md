# Four signed 8/9 ghost blocks form an exact partial injection

Corpus C115 (index 114, lines 45601–46000) connects the octagonal/nonagonal common clock, signed Collatz ghost axes, the winding lift, barycentric loss and the distinction between mixed-product and recovery registers. The following mathematical deduction keeps the signed arithmetic block as a physical address rather than treating all four ghost copies as arbitrary independent trajectories.

Use the odd accelerated map T_ε(x)=(3x+ε)/2^{v₂(3x+ε)}, ε=±1. In one two-odd-step block both signs agree, and the halving exponents are (1,2) or (2,1). There are four possible block labels c=ε(3+2^a)∈{−7,−5,5,7}, with affine map A_c(x)=(9x+c)/8. Allow the sign to be chosen afresh at each *block boundary* (this is a larger mixed-sign system, not ordinary Collatz).

## Exact local addresses

On positive odd integers, a valid block with both exact halving valuations and odd endpoint exists iff the source x has the listed residue mod16:

| c | first/second halving exponents | x mod16 | A_c(16t+x mod16) |
| :--- | :--- | :--- | :--- |
| −5 | 1,2 | 5 | 18t+5 |
| −7 | 2,1 | 7 | 18t+7 |
| 7 | 2,1 | 9 | 18t+11 |
| 5 | 1,2 | 11 | 18t+13 |

Necessity follows from 9x+c≡8 mod16; substitution verifies both intermediate and final valuations. Thus no two block labels are eligible at one odd source. Conversely the image label is recoverable from 8z≡c mod9, four distinct residues (and odd z). If a label is recoverable from z, the unique predecessor (8z−c)/9 is positive and odd; its exact mod16 source condition follows from odd z. This is a partial injective map: indegree and outdegree ≤1.

Every x>7 with a valid block strictly increases, since A_c(x)−x=(x+c)/8>0. Only 5 and 7 are fixed in the positive domain; 1,3 are outside it. Hence the only directed cycles of this mixed-sign restricted graph are those two fixed vertices. This does not rule out infinite forward rays.

## All-depth residue-code bijection

For a word c=(c_0,...,c_{k-1}), the composition is

z=(9^k x+C(c))/8^k,   C(c)=Σ_{j=0}^{k−1} c_j 9^{k−1−j}8^j.

The word defines precisely one odd source residue class mod 2·8^k, by requiring 9^k x+C(c)≡8^k mod 2·8^k. Conversely this congruence guarantees every intermediate state is integral and odd: reduce the numerator mod each 8^j to infer prefix integrality, and then the next block's odd constant forces oddness of its input; the last oddness is explicit. On sufficiently large positive seeds all maps are positive; in fact every valid local positive source gives a positive endpoint. The word source classes are disjoint, since at the first label disagreement the current state has only one valid label.

The target of that progression is one odd residue class mod 2·9^k, because stepping x by 2·8^k steps z by 2·9^k. These classes too are disjoint: modulo 9, C(c) identifies the last label, as 8 is a unit and the four c have distinct residues. Subtract the last term and divide by 9; induction identifies the entire suffix and then all preceding labels from C(c) mod 9^k. Therefore the 4^k mixed-sign block words give BOTH an exact binary source code on the octal clock and an injective ternary endpoint code. Among positive odd integers their domain density is exactly (4/8)^k=2^(-k); target density is (4/9)^k. No asymptotics or independence assumption is used.

A stronger variable-depth statement follows from the local inverse: when two valid histories of unequal length share an endpoint, the shorter history is precisely a terminal suffix of the longer one. The two marked sources already lie on the same backward chain. In particular no new coalescing rival with distinct incoming block label can originate entirely inside the restricted four-label system. To obtain an ordinary positive Collatz proof by smaller-seed joins, one must allow an actual outside block; the signed chart's exact injectivity is an obstruction to using this family alone.

The four-ray display is not being identified with an actual complex Collatz extension. The binary/ternary clocks here are literal progressions, and the sign selector is allowed at block boundaries solely to enlarge the restricted graph; ordinary Collatz occupies only c=5,7. The result does not prove that every such integer eventually leaves the block family nor ordinary convergence.


## Full mixed-sign two-step bank: six affine labels, eight named histories

If the two odd steps may instead choose signs ε₁,ε₂ independently, the constant becomes c=3ε₁+2^a ε₂. The eight possible signed exponent blocks yield constants {−7,−5,−1,1,5,7}, with multiplicity two for each of ±1 and one for the other four. The extra labels have local charts:
* c=−1, x=16t+1, z=18t+1. The two histories use (a,b;ε₁,ε₂)=(1,2;−,+) and (2,1;+,−).
* c=1, x=16t+15, z=18t+17. The two histories use (1,2;+,−) and (2,1;−,+).

For c=−1 the intermediates are (3x−1)/2 and (3x+1)/4; for c=1 they are (3x+1)/2 and (3x−1)/4. Direct substitution verifies exact valuations on the specified mod16 class, and shows both middle values differ (for c=−1 at x=1 they coincide, both equal 1, while signs/halving histories still differ). This is an exact diamond except for the coincident middle vertex at x=1. That is a collision of *histories*, not distinct block sources.

The six constants are mutually distinct modulo 9 and modulo 8. Consequently the same local inverse and all-depth source/target residue proof applies with 6 in place of 4: 6^k distinct source classes and target classes, Haar densities (3/4)^k and (2/3)^k among odds. Each endpoint class corresponding to a label word c has precisely 2^{u(c)} named histories, where u counts ±1 labels. Summing over the 6^k words gives (4+2·2)^k=8^k histories. Exactly binom(k,j)2^j4^{k−j} endpoint classes have multiplicity 2^j. All ambiguity is local at the two unit labels; two distinct starting seeds still cannot share the same target at equal block depth, and variable-depth histories still must be nested after forgetting their local diamond choices.

Only x=1,5,7 are fixed states in this enlarged positive block graph; for any eligible x>7 all block displacements are positive, and eligible smaller states are exactly those three fixed states. This gives a precise eight-history/six-state distinction: a two-choice signed carry can be invisible at the octal/ternary endpoint while being retained by named intermediate registers. The free choices of signs are hypothetical controls, not ordinary Collatz. Actual ordinary positive trajectories use exactly the +5 and +7 blocks, with no internal label ambiguity.
