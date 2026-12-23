# S251 extension: exact bounded-packing transitive inflation with reentry

Source: [S251 intercyclic inflation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/cycles/README.md). Its no-reentry Mersenne polynomial covered packing number one and explicitly left controlled packing number two open. This note gives an exact finite template compiler for every fixed packing bound, in particular a closed exponential formula for packing number two. It counts actual Hamilton paths, including all alternating reentries. Chan–Pak remains open.

## 1. Packing capacity is exactly a multiset triangle problem

For a template R, inflate vertex i to a transitive block of positive size m_i. Every cycle contains a directed triangle (standard shortest-cycle argument), every triangle visits three distinct modules, and any multiset of projected triangles lifts to disjoint triangles iff the count using module i is <=m_i. Hence the maximum number t of disjoint directed cycles/odd cycles equals the integer packing capacity of the projected triangle hypergraph with these vertex capacities. This extends S251's pairwise-singleton criterion without a new conjecture.

Take any family of disjoint directed cycles in the inflated tournament and project each cycle to the cyclic word of its maximal runs in modules. Every projected word has length >=3, no equal adjacent letters, and all adjacent transitions are genuine template arcs. Most importantly, the TOTAL number of appearances of any one module i across all words is <=t. To see this, for each occurrence take the gap after that occurrence and before its next occurrence on the same cyclic word (for a singleton occurrence the gap is the whole rest of that cycle). Every gap is nonempty and contains no vertex in module i. Close it with one vertex chosen from the corresponding run in module i. All such gaps and chosen vertices are disjoint; identical external neighbors make the closing arcs legal. They are disjoint directed cycles, so their number is bounded by t. This is the general replacement for the old no-reentry assertion.

Thus for fixed R and fixed packing bound t the projected template list is FINITE, independent of arbitrary block sizes: each word length <=t|R|, and collectively each module appears at most t times. These are actual named walks with repetition, not merely supports or independent scalar counts.

## 2. Exact run assignment and signed packing polynomial

Let w_1,...,w_l be an ordered list of rooted cyclic template words, with collectively at most t appearances at each module. Each valid lift chooses a nonempty set of actual vertices of module i for each labelled run position; all chosen subsets are disjoint. The run order internally is forced ascending. For a sign eps_j in {+1,-1} attached to cycle j, weight each used vertex in a run of that cycle by eps_j.

For one module of size m, and the list of signs s=(s_1,...,s_r) of its r occurrences, the signed number of assignments is
```
F_m(s)=sum_(J subset [r]) (-1)^(r-|J|) (1+sum_(j in J) s_j)^m.
```
Inclusion-exclusion forces all run labels nonempty: each vertex is either unused (weight1) or assigned to one retained run (weight s_j). For zero occurrences F=1. This handles reentry and competition for the same module exactly.

For each l from 1 to t, sum over all ordered rooted cyclic template words and over all signs eps. Multiply the module factors F_m by prod_j eps_j, divide by l!*prod_j length(w_j). More explicitly
```
H(B)=1+sum_(l=1..t) 1/l! sum_(words, total visits<=t)
       [ sum_(eps in {+1,-1}^l) (prod eps_j) prod_i F_(m_i)(s_i) ]
       / prod_j length(w_j).
```
Reason: the indicator of odd length is (1-(-1)^length)/2; applying it to each cycle gives the sign projection /2^l, canceled by the 2^l packing weight in the archived odd-cycle formula. Ordered family origins give exactly l!*prod_j length(w_j) copies of each actual family, even when a projected word is periodic (its actual labelled run subsets distinguish the origins). This establishes the formula with all symmetry factors. It is also possible to sum cyclic representatives using inverse periods. We used the known odd-cycle expansion of H.

For t=1 one recovers S251's Mersenne formula. For general fixed t, H is an exact multiexponential polynomial in the finite bases (1-t),(2-t),...,1+t in each size m_i, with rational coefficients depending only on R and the projected family bound, wherever triangle capacity <=t. The same formula correctly gives zero weight to impossible assignments, rather than silently excluding unlabelled repetitions.

## 3. Packing two resolved, including hostile cyclic triple

For t=2 the module factors are exactly
```
F(+) = 2^m-1,          F(-) = -1,
F(++) = 3^m-2*2^m+1,   F(+-) = 2-2^m,
F(--) = 1+(-1)^m.
```
Hence only 2^m,3^m and parity are needed at that packing bound. These factors price two competing run labels, not two independent Bernoulli choices.

For R=C3 and min(m_1,m_2,m_3)<=2, the only nonempty projected packing types are: simple cyclic word (one visit each), one twice-traversed cyclic word (two visits each), or two simple cycles. The latter two have a factor 1/2, from the periodic cycle-origin stabilizer and from unordered pairs respectively. Add their sign sums: F(--) terms cancel, leaving
```
H(C3[TT_a,TT_b,TT_c])
= 2 + prod_i (2^m_i-1)
    + prod_i (3^m_i-2*2^m_i+1)
    - prod_i (2-2^m_i).
```
This holds whenever min(m_i)<=2, including the packing-one case where the new products vanish. At (2,2,2) the value is 2+27+8+8=45, exactly the host of S251's failed out-of-scope value29. The formula supplies an unbounded two-parameter family by taking c=2. It is not all H values.

Two explicit controlled wall-crossings filling earlier intercyclic holes, each with packing exactly two:
- H29: five-template rows (20,1,2,7,14), sizes (2,1,1,1,1), child rows (42,40,3,4,15,28). Literal odd-cycle counts c1=10,c2=2, so 1+20+8=29.
- H41: regular five-template rows (24,17,3,6,12), sizes (1,1,1,1,2), child rows (56,49,3,6,44,12). c1=16,c2=2, so 1+32+8=41.
These are literal controlled packing-two realizations, not new numerical discoveries of H29 or H41. No claim about all remaining intercyclic holes or minimal cores.

## 4. Exact controls and structural links

4,942 literal subset-DP comparisons over every labelled template of orders3,4 and sizes1..3 of total order<=10 with projected triangle capacity<=2. Independently enumerate cyclic projected words of length up to 2|R|, with at most two visits per module, divide by period, and sum one- and two-cycle sign factors (integer-cleared denominator8). Also 52 cyclic-triangle cases independently checked against the simplified formula. Two five-template wall-crossings directly verified by subset DP and literal cycle enumeration.
Three archive bridges: S251 safe Mersenne inflation, S249 signed replica tree grammar, and S94's ternary slot-contact rejection; S93's cyclic run tariff gives a fourth. Peer Fermat's [physical third-cover repair](https://github.com/eliottcassidy2000/each-problem/commit/0102ee9604bf91a7af39671110ec51d545bd025d) emphasizes the same point: retaining simultaneous cover assignments rather than merging their scalar counts. Here parity and multiplicity combine into integer exponential factors; the exact t-bound controls reentry and is the proof-preserving operation. The remaining challenge is using these bounded-packing polynomials for an all-height constructive cover, not treating one formula as a global proof.
