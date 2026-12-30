# UniversalSystem: exponent one without changing the literal grammar; prime-width transport law

Pinned [constantterm/gln 9924a35](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). Following [streaming residual width](https://github.com/eliottcassidy2000/each-problem/commit/2aa0e3bcf834ecf87123d534fc423472b81a56a8), read complete files UniversalSystem/{Main (98 lines), Description (209), Runs (120), System (119), LookupChain (96)} and RibbonCutting/Main (180), Surface/Main (161), under GaussianModel/Foundations/PlanarCrossing; reread Machines and Circuit/Main. At least 50 distinct detailed modules cumulative if Surface/Main was in the earlier broad pass (44+6); source reading and finite mathematical replay only. No Lean kernel verification or change to upstream.

## 1. The actual existential UniversalClaim admits C=1

The source proves universalClaim by choosing C=4, primarily because system_fits assumes V>=h^4 and the quantifier allows B=0. The [peer forced-anchor modification](https://github.com/eliottcassidy2000/each-problem/commit/4b23b4c1fc906a802e0f2a8983dd615d5eeac426) lowers the physical degree by changing the node grammar. There is an independent stronger reduction for the actual existential statement, with the original grammar on every nontrivial B, because the low-degree surface branches are identically zero.

Let P be any allowed CountedTileSet with P.Fits and P.Size h w (h^B), h>=25 eventually, n=2^t. SurfaceClaim yields the finite-weight surface expression and in any surface R with nonnegative frameTotalCount gives |R|<=2^h h^B. Each outer input port is false and has a distinct named input label (i,k,bit). There are precisely 2^h h^3 such ports from Machines.inputLegs and outerVertex. Since Paired asserts equal multiplicities of opposite sides for every label, every outer port must be paired with a true port of a tile; there are at most three ports per tile by P.Fits. No orientation issue can make one tile port pay for two outer occurrences. Thus

    2^h h^3 <= sum_{t in R} deg(t) <= 3 |R| <= 3 * 2^h h^B.

For B=0,1,2 and h>3 this is impossible. Consequently every surface has negative counter at some coordinate and weight zero, hence P.value h w x=0 for every x. It is not necessary to encode such a P or its input table.

In this branch choose S_zero with all valid=false, key=0, every report degree=0, item words/counts zero and node plus=0, minus=1 (or only j=0). Every legal R must be empty, but its node counter at j=0 is -2^h, so no R is a run. All Fast conditions use constant gates, and the degree, word and key bound checks hold trivially; h>=1. S_zero.Fits h n K h^(B+1) for a fixed K>=1; Small is vacuous and value exactly zero on every x. No weight normalization or ignored acceptance branch. A nonzero constant can be realized by one zero-argument gate, as permitted in Circuit.

For B>=3 keep the original literal Universal.system h and all its source correctness proofs. Since B+1>=4 the bound h^4<=h^(B+1) fits the actual system_fits lemma. For fixed B, choose t sufficiently large so h=16^t>=25, numLegs h w=h^3+2 h w<=2^h for all w<=h^B, and 6(h^B+1)<=h^(B+1) (h>=12 suffices). Source Description.exists_input then gives the exact source value and |R|<=2^h(h^B+1) for every actual run. Each item has deg<=5, and identity key injects on the finite selected items. Thus

    sum_{a in R}(deg(a)+1)<=6 |R|<=2^h h^(B+1).

This is precisely System.Small for exponent B+1. Take the same eventual K as system_fits enlarged to >=1 for both branches, and standard fixed-B eventual polynomial/exponential comparison. The source theorem's quantifier permits selecting S after B,h,w are given; in fact the choice only needs B. Hence C=1 witnesses the EXACT original UniversalClaim, with no modifications to its signature, no forced anchor in the live branch and no change to weighted runs. The improvement is a mathematical proof at the published interface, not a checked Lean patch. No lower bound C>=1 claimed for arbitrary systems: literal system.h at B=3 cannot meet V=h^3 because node degree=h^3+2, but the existential statement permits other encodings.

This is a useful general trick: when a resource exponent ranges over small cases, first use the correctness theorem to prove the payload identically zero rather than sizing the universal nontrivial grammar for an impossible instance. It changes the source parameter C=4 used downstream to C=1 in principle; do not infer the full compression parameter chain without rechecking all dependent estimates.

## 2. The exact hidden cost of the lookup chain

Read Runs.ends, run, image_run and card_run: ends is X.map U.e union one terminal (u,2^h) per table row. These sets are disjoint by U.spec, the terminal map is injective and table size exactly 2^h by input_mod. The image map to item is injective on ends because rowOf and nodeOf recover the pair by rowOf_prevOf_nodeOf_item. Thus the source inequality is actually equality:

    |U.run X|=|X|+2^h.

Moreover terminal deg=2, live item deg=2+tileDeg. Hence the exact Small cost is

    3*2^h + 3|X| + sum_{t in X} tileDeg(U.e(t)).

For a valid paired surface the last sum is the number of outer input ports plus twice the number of tile-to-tile pairs. This preserves the physical contact count and sharpens the crude 6 per item. It independently explains the impossible B<=2 branch; this is a named cost, not a bound on a generic non-source grammar.

## 3. All multiplicities: exact chain pairing ambiguity and prime-width reset

LookupChain.chain_unique proves the m=1 case of a more general finite transport identity. Fix a row, endpoints 0 and J+1, and finitely many distinct NAMED intervals a going from P(a) to I(a)+1, P<=I; require for every integer-valued g

    sum_a (g(I(a)+1)-g(P(a))) = m(g(J+1)-g(0)).

Testing the step function g=1_{n<·} shows every cut n=0,...,J has coverage exactly m and outside cuts have zero. Conversely difference of successive coverages recovers the flux for all g. At every internal endpoint k=1,...,J the number d_k of intervals ending equals number starting, and d_k<=m. Exactly m intervals leave 0 and exactly m finish at J+1. The underlying directed graph is acyclic, with each interval strictly increasing.

Name the m first intervals and m final intervals, FIX these names, and at each internal endpoint choose a bijection from the ending intervals to the starting intervals. Induction on endpoints gives a decomposition into m disjoint named-interval paths; conversely each such path decomposition determines all these local bijections. Therefore

    D = product_{k=1}^J d_k!

is the EXACT number of decompositions (m!D if one additionally and unnecessarily labels the first paths arbitrarily). Duplicate geometric intervals with distinct names are legitimate; merging their names changes this count. The source's unit target has d_k<=1 and D=1, proving its uniqueness. For a collection of rows multiply the counts over rows.

Choosing uniformly among decompositions chooses independent uniform internal bijections. Read the permutation between the named first and last intervals. Full uniformity follows if some d_k=m, because every path passes through this endpoint and its matching erases all earlier named transport, irrespective of later choices. If m is prime, the converse is TRUE even for the marginal destination of ONE specified first interval: when all d_k<m, not a single d_k! is divisible by m, hence m does not divide D. An exactly uniform destination distribution would require D/m integer, impossible. Thus at prime m exact full and one-path uniformity are equivalent to an actual full-width reset. This is not just counting how many cut positions were visited.

More generally any distribution on n named outcomes with probabilities integer multiples of 1/D is at TV distance at least r(n-r)/(nD) from uniform, where D=q n+r and 0<=r<n. Minimizing total absolute deviation of integer counts summing to D gives r counts q+1 and n-r counts q by exchanging one unit between counts differing by >=2. Apply n=m to a single path or n=m! to the full permutation. Necessary factorial prime budgets for uniform full permutation follow; no claim they suffice.

The prime condition matters: for a composite m=ab with a,b>1 use a rectangular a-by-b lane array, first independently permute within each row and then within each column. Each step can be placed at a separate internal endpoint, with all nonparticipating lanes passing through as longer intervals. No vertex ever has d=m, yet each named path lands uniformly in all m final lanes (row chooses uniform column then column chooses uniform row). This is only a one-path claim, not full permutation uniformity. It is a directly realized named transport counterexample.

Finite replay (280 deterministic seeded networks m=2,3,4,5, listing all 30,108 internal matchings; 210 prime-width full/marginal comparisons) matched factorial counts and prime reset iff, and yielded composite uniform-marginal examples. Exhaustive local matching replay, not a Lean proof.

## 4. Bridges
- [Physical contact constraints](https://github.com/eliottcassidy2000/each-problem/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886) suggest charging actual outer ports before choosing the exponent.
- [Petersen-seam and named overlap](https://github.com/eliottcassidy2000/each-problem/commit/1bf6ce1b9703e2ec1e267ceba9fccb05625560b8) distinguishes aggregate marginal from named pairings; here even one marginal detects a prime-denominator obstruction.
- [Integral cyclic norm defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) similarly separates full orbit averaging from its proper factors.
- [Peer single-flux positive certificate](https://github.com/eliottcassidy2000/each-problem/commit/18374ad5e216aa5b9cdd7ee05eb5183118a6b593) compresses the unit target into one scalar. The m>1 proof instead describes exactly the hidden physical pairing after flux equality has already been checked.

Next: inspect RibbonCutting/PolynomialCircuit and actual Framed data; translate C=1 through the literal global parameter dependencies. In composite width investigate whether perfect permutation mixing can occur without any full-width reset; the marginal example alone does not establish that. This is neither a proof of GLn/RH nor an upstream code modification.
