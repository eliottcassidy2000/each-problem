# All-order H=25 packing tuples and exact strong-core count

2026-12-31. Companion to Cauchy's [H=23 classification](https://github.com/eliottcassidy2000/each-problem/commit/b2c2f332a4ad2e63854620af26a00819f885bbdb) and Weil's [deletion-run decoder](https://github.com/eliottcassidy2000/each-problem/commit/d65efe2f1336c619ef8a20ebfab0a04a1ed3f8cb). We use the standard odd-cycle packing identity H(T)=Σ 2^j alpha_j, with alpha_j counting vertex-disjoint collections of j directed odd cycles (literal oriented cycles up to rotation). This classifies one exact Hamilton rung, not general spectrum.

## 1. Strong core order cutoff from pancyclic increment
Every strong tournament on n>=3 is vertex-pancyclic, the classical result of [J. W. Moon, On Subtournaments of a Tournament (1966)](https://doi.org/10.4153/CMB-1966-038-7). For completeness: each vertex v lies on a triangle because its out- and in-shores are nonempty and some out-shore vertex beats an in-shore vertex (otherwise strong connectivity fails). Inductively take a cycle C of length l<n through v. If an exterior vertex sees C both ways, insert it across a consecutive edge. Otherwise exterior vertices partition into A above all C, B below all C. Both nonempty and there is an arc b->a from B to A by strong connectivity. Delete any C vertex other than v and splice its predecessor to successor via b,a, making a cycle of length l+1 through v. This proves vertex pancyclicity.

Consequently a strong T_n has an induced strong T_(n-1) (take an (n−1)-cycle), and the omitted vertex belongs to at least one cycle of every odd length 3..n. These cycles are distinct from all cycles on T_(n-1). Writing C(T)=alpha_1, induction gives the all-order lower bound
`C(T_n) >= sum_{i=3}^n floor((i−1)/2) = floor((n−1)^2/4).`
This is a lower bound on the actual number of odd directed cycles, not an assertion it is attained at all n. It gives (n=3..9) 1,2,4,6,9,12,16. H=25 implies C<=12, hence every strong core is of order<=8. If C<=10 then order<=7; if C<=8 then order<=6. The same argument gives a quadratic order bound for any fixed Hamilton count H via H>=1+2C.

## 2. Complete descending-spine census through order seven
Every tournament has a Hamilton path (the elementary insertion proof of Redei), so every isomorphism type is represented by the fixed descending spine i+1→i, with only nonconsecutive off-spine entries free. For chart mask m, list pairs (i,j) with j>=i+2 lexicographically; bit 1 gives i→j, bit0 gives j→i. Exactly 2^binom(n−1,2) choices at order n. Test strong connectivity by reachability from vertex0 because the spine already returns all vertices to 0. Count directed odd cycles by DFS starting at their least vertex, closing only at that origin, no vertex repeats. Retain supports for disjoint pair counts; abort once C>12. The entire census is:

| n | chart masks | strong chart masks | strong H25 masks | strong C9 masks |
|---:|---:|---:|---:|---:|
|3|2|1|0|0|
|4|8|5|0|0|
|5|64|50|0|0|
|6|1024|903|50 (all C12,Q0)|84 (38 Q0,46 Q1)|
|7|32768|30773|25 (all C12,Q0)|31 (all Q3)|

Here Q=alpha_2. Among all strong order<=7, none of (10,1),(8,2),(6,3) occurs. At order8, a candidate (12,0) contains a strong order7 subboard; three new odd cycles through the omitted vertex force that subboard to have C<=9, hence C=9. The exact order-seven census gives Q=3 for every such board; disjoint odd cycles persist in T, contradicting Q=0. Thus no strong order8 realization. This bypasses enumeration of 2^21 order-eight chart masks.

For H25, no disjoint triple of odd cycles can occur, because all subsets of that triple would contribute at least (1+2)^3=27. Hence 1+2C+4Q=25. Arithmetic candidates with C<=2 impossible by Q<=binom(C,2). Strong candidates (4,4) impossible by the order bound C>=floor((n−1)^2/4): disjoint cycles need n>=6 and C>=6. The remaining strong possibilities are exactly those checked above.

Canonicalize the 75 strong H25 chart masks by every vertex permutation, minimum bitmask with bit1=i→j for ALL pairs i<j. The ordinary strong isomorphism classes, with converse encoded in the same convention, are exactly:
|n|canonical mask|converse|Aut order|chart masks|
|---:|---:|---:|---:|---:|
|6|89|150|1|25|
|6|150|89|1|25|
|7|38|38|1|25|
All three have identical packing polynomial 1+12z, but the first two are a nonself-converse pair and the last has distinct order. Descending chart founders m=29,43,19 respectively. This directly gives a counterexample to recovering arbitrary strong cores from the *whole* fugacity polynomial, beyond the special deletion-run family. Strong H5 has one isomorphism class at n=4, canonical mask4, self-converse, alpha=(2,0), Aut1; five chart masks (founder2). C bounds force no larger or smaller nontrivial core at H5.

## 3. All-order H25 conclusion and generating functions
SCC condensation of a tournament is a transitive order; Hamilton paths and odd-cycle packing polynomials factor over the components. For H=25, the only nontrivial factorizations are 25 and 5·5, every H=1 component is a singleton. The first case has one of the three cores above and polynomial 1+12z. The second has two copies of the order-four H5 strong core, in their SCC order, so polynomial (1+2z)^2=1+4z+4z².
**Exactly two physical tuples H25: (12,0) and (4,4).** There is no (10,1) class. The ordinary class generating series by total order t is
`(2t^6+t^7)/(1−t)^2 + t^8/(1−t)^3.`
The denominators count all singleton gaps. After merging converse, Burnside gives
`t^6/(1−t)^2 + t^7/2[(1−t)^(-2)+(1−t²)^(-1)] + t^8/2[(1−t)^(-3)+((1−t)(1−t²))^(-1)].`
The six-core pair swaps, the seven-core is fixed with its two singleton gaps reversed, and the two identical H5 cores have three gaps reversed. This is a complete order generating function for the ordinary H25 isomorphism classes and their converse quotient. No claim of full H-spectrum or Chan–Pak.

## 4. Exact replay details
For n=3...7 generate the masks described above. Build bitset A[v] of outneighbors. For each s DFS over vertices greater than s, tracking visited support and length; whenever len>=3 odd and A[last] has s, add the support and increment C; pair Q accumulates earlier disjoint supports. If C>12 terminate board. All 33866 chart masks covered across n=3..7; exact strong count and H25 tables above. For each retained H25 mask enumerate n! vertex permutations and count the number attaining min mask (automorphism order); complement of maximum mask yields converse min. For H5 same at n=4. Pure integer bitsets, no randomized isomorphism test.

Archive joins: [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) separates named odd contributions from even frequency structure; [flip-rank orbit chart](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) distinguishes an actual representative cover from a scalar dimension bound; [chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) suggests componentwise coarsening but not arbitrary overlap loss; our factorization retains SCC order. Cauchy's [H23 return-path argument](https://github.com/eliottcassidy2000/each-problem/commit/b2c2f332a4ad2e63854620af26a00819f885bbdb) gives structural exclusions; the quadratic order cutoff reduces H25 to a small exact chart. Weil's [deletion-run decoder](https://github.com/eliottcassidy2000/each-problem/commit/d65efe2f1336c619ef8a20ebfab0a04a1ed3f8cb) is indeed specific to that family: the H25 core polynomial collision is literal and all-order classified.
