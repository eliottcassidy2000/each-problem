# S27 transfer: ordinary permanent counts even cycles, and the Paley-7 equality has a real design proof

Source https://github.com/eliottcassidy2000/math/commit/08b02f8fe62ddd8b01cc547d4ebe79dba1f23793. The archived claim that every tournament cycle cover has only odd cycles is false: antisymmetry excludes 2-cycles, not 4,6,… . The code actually deletes all even-cycle covers before naming its output permanent. The corrected combinatorics keeps both statistics.

## 1. First ordinary permanent/hamilton gap at seven, not nine

For a tournament adjacency A with zero diagonal, every nonzero term of per A is a permutation all of whose cycles have length ≥3. For n=3,4,5 every such cover is a single n-cycle; at n=6 two triangles can coexist, and at odd n=7 a triangle and a quadrangle can coexist. For the cyclic interval tournament on Z/7 with steps 1,2,3 the cycles (0,2,4) and (1,3,5,6) are an explicit disjoint cover. The entire exact counts are per=31, ham-cycle=17, not equal. The restricted odd-cover count does equal ham on odd orders 3,5,7; its first possible nontrivial packing is 3+3+3 or 3+6 excluded, so nine. Do not identify that separate odd-cycle statistic with ordinary per A.

## 2. Why Paley-7 really has no 3+4 cover

More generally let T be any doubly regular tournament of order seven: outdegree3 and each directed arc lies in exactly two directed triangles. Fix one directed triangle a→b→c→a. Each of its three arcs lies in precisely one OTHER directed triangle, with an exterior vertex. These three exterior vertices are distinct, because a vertex forming a directed triangle on one arc cannot form a directed triangle on the next arc (the shared endpoint would require opposite orientations). Three of the four exterior vertices are thus named. The remaining exterior vertex x participates in no triangle with an edge of abc. Its relation to a,b,c must be uniform: any nonconstant binary orientation around the cyclic triple has a transition that forms a directed triangle with x. Since x has outdegree3, if x dominates the triple then it loses to all other exterior vertices, whereas if it loses to the triple then it dominates all other exterior vertices. In either case x is a sink or source of the four-set. That four-set cannot contain a directed Hamiltonian cycle. This proves per A=ham A on DRT7 for the genuine BIBD reason, not a parity restriction.

For any regular tournament on seven vertices, the complement of a triangle is a strong four-tournament iff it has exactly two directed triangles (one of the four unlabeled order-four types; easy four-vertex inspection), and a strong four has one Hamiltonian cycle. Thus Q=number of triangles with two disjoint triangles on their complement is exactly per−ham. Let o₂ count unordered triangle pairs sharing an edge. Exact labeled score-pruned census of all 2,640 regular order-seven boards yields:

|o₂|Q|Hamilton cycles|ordinary per|Hamilton paths|labeled boards|
|--:|--:|--:|--:|--:|--:|
|28|14|17|31|175|720|
|24|9|15|24|171|1680|
|21|0|24|24|189|240|

This confirms the converse on regular order seven by a finite census: per=ham iff the BIBD design condition, because each arc in λ_e directed triangles, Σ λ_e=42, and convexity gives o₂=Σ binom(λ_e,2)≥21 with equality iff every λ_e=2. It is not a theorem relating BIBD and global Hamilton-path maxima at arbitrary sizes. The two non-BIBD rows show the scalar cover count does not order Hamilton-path counts even here.

Exact ordinary counts on Paley 11 and 19 (subset permanent and rooted Hamilton path DP) are 12105 vs 5505, and 142408674153 vs 34358763933 respectively; the accidental Paley7 equality does not propagate.

## 3. Correct random expectation, and odd versus ordinary asymptotic

For independent uniform arcs, a permutation cover with all cycle lengths at least3 uses n distinct unordered pairs, hence probability 2^-n. Let D_n count permutations with all cycle lengths ≥3. Then
    E per(A_T)=2^-n D_n,
    Σ D_n z^n/n! = exp(Σ_{k≥3} z^k/k)= e^{-z-z²/2}/(1-z).
In particular E per / E ham-cycle = D_n/(n−1)! ~ n e^{-3/2}, since the coefficients of the entire numerator are absolutely summable and their sum at 1 is e^-3/2. This is a ratio of expectations, not expectation of a quotient (the latter can be undefined when the Hamilton count is zero).

For the odd-only cover count `O_n`, the analogous EGF is e^{-z} sqrt((1+z)/(1−z)); hence its expectation divided by the expected Hamilton-cycle count grows only as e^-1 sqrt(2n/π). The square-root asymptotics follow by the binomial coefficient asymptotic at z=1, with the other boundary singularity at −1 of positive exponent giving lower-order contributions. This is the precise loss incurred by replacing all cycle covers with odd packs. For n=7, E per−E ham = 7!/(3·4·2^7)=105/32, entirely the type 3+4 covers.

## Replay recipe / provenance
Enumerate all labeled score-regular boards by assigning each unordered edge, rejecting branches with an outdegree >3. For each, compute triangle masks, count Q by counting disjoint triangle masks for each, and compute o₂ by intersecting masks. Hamilton path counts use standard subset endpoint DP (initialize singleton paths; extend by a directed edge to an unused vertex). Hamilton cycles fix first vertex 0 and require an edge back to 0. Ordinary per uses row-assignment subset DP with next row popcount(mask), extending by an unused column with entry1. All outputs above were replayed with these exact-integer counts (largest 1.43e11 < 2^53). The prior transfer S25 root-complement example has the middle row's H=171, showing the named star structure not captured by scalar cycle cover counts.

Three archive lenses https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4 (Paley finite cycle cascade), https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2 (complementary pairs), https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4 (chain-coarsened danger counts). Euclid's named six-cycle four-set correction https://github.com/eliottcassidy2000/each-problem/commit/72f0f6de08c0661cea5e4310691d0d3a04dd0315 also relies on literal exterior witnesses. Ordinary per and odd pack are different objects, and no Barvinok theorem for strictly positive matrices automatically applies to zero-entry tournament adjacency.
