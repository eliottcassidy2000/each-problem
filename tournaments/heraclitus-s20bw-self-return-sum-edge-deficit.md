# S20bw: exact single-flip self-return sum and leading ordinary-quotient edge deficit

Read the complete [S20bw source commit](https://github.com/eliottcassidy2000/math/commit/4240a736efb9c9d0db9b12cfd1ef3cfc4a617db3): 318-line analytic script, 115-line results, both broadcasts. The source itself rejects the central-binomial single-flip fraction at n=5 (11/64, not 5/16), but extrapolates the approximation anyway. Its early claim that arc-orbit grouping removes all duplicate neighbors is also explicitly retracted in section 4. This pass gives a closed partition sum for the **sum of physical self-arc counts over unlabelled classes**, and the first correction for the ordinary unweighted graph (not merely the edge-orbit multigraph of [S20bv](https://github.com/eliottcassidy2000/each-problem/commit/bd11c0cde21995fc777645df27e42e8bf09f6883)).

Set M=binom(n,2), B=2^M/n!, V=A000568(n), S(C)=#{unordered pairs e in a representative T: T^e≅T}, and s_n=sum_C S(C). For a cycle type λ, z_λ=product_j j^(m_j)m_j!, and o(λ)=sum_i floor(λ_i/2)+sum_(i<j) gcd(λ_i,λ_j). For a pair-coordinate orbit O let l_O be its length, ε_O=1 if the endpoints reverse after the full orbit, 0 otherwise. Exactly each even vertex cycle contributes one such twisted orbit; its length is half that cycle length. The exact labeled distance enumerator of each permutation is
```
Σ_T x^d(T,σT) = ∏_O [(1+x)^l_O + (−1)^ε_O (1−x)^l_O].
```
Indeed on each cycle a discrepancy pattern is possible precisely if its count has parity ε_O, and every admissible pattern has exactly two orientations. Consequently the coefficient of x is zero unless exactly one vertex cycle is even, of length 2k, when it is k·2^o. (It is allowed that the flipped coordinate itself moves under σ.)

For each physical self-return arc e of T, the isomorphisms T→T^e form a torsor of size |Aut(T)|. Each class therefore gives exactly n!·S(C) triples (T,e,σ). This cancels the stabilizer and proves the exact formula
```
s_n = Σ_(λ one even part 2k, all others odd) k·2^o(λ)/z_λ.
```
The values n=2,...,12 are 1,2,6,16,60,328,3160,54928,1722992,97323552,9941203552. Directly enumerated all class representatives and all flips for n=2..6; class counts 1,2,4,12,56 and sums 1,2,6,16,60 agree. The corresponding *labeled* self-flip counts are 2,12,144,1760,37920 of 2,24,384,10240,491520. Thus the source's different measures are not interchangeable. The 4-cycle sector already contributes 4 to s_5, in addition to the transposition-length sector 12. A transporter sector is not necessarily a disjoint set of actual edges because a nontrivial automorphism group may change the transporter's cycle type.

## Correct leading edge correction

For the ordinary simple quotient let D(C) count physical duplicates among the cross flips: M−S(C)−degree(C). Then 2E=M V−s_n−ΣD(C). We show
```
E / (M B/2) = 1 − 2^(−(n−2)) + O(n^6 2^(−2n)).
```
In contrast, the source's subtracted central binomial probability is of order 1/sqrt(n), an entirely wrong first correction, even though both crude ratios tend to 1.

The single transposition gives the term s_n/B=M·2^(−(n−2)). Any other eligible λ has support s≥4. On support four the only eligible type is a single 4-cycle, deficit M−o=3n−8. For s≥5 the general pair-orbit deficit bound M−o≥s(2n−s−2)/4 follows by counting moved pairs (at most s/2 fixed among moved vertices). The weighted tail is O(n^6·2^(−2n)): for s=5 a loss ≥(5/2)n−O(1), s=6..n/2 use s(3n/8−1/2), s>n/2 use quadratic loss beating n!. The multiplicative k≤n costs at most n; thus s_n/B=M2^(−(n−2))+O(n^7 2^(−9n/4))+O(n^4 2^(−3n)), more than sufficient. Similarly every nontrivial automorphism has even sign, since the orientation-product ratio of σT to T is the sign of σ. Permutations of supports three and four with even sign are 3-cycles (deficit 2n−4) and double transpositions (deficit 2n−6). The same tail bounds give
```
Σ_(σ even, nonidentity) 2^(o(σ)−M) = O(n^4 2^(−2n)).
```
Hence Burnside yields V/B=1+O(n^4 2^(−2n)).

If two different cross flips reach the same class, some σ takes T^e to T^f, so σT differs from T in the symmetric difference {σe}△{f}, of size zero or two. σ is nonidentity and even. For each σ, distance-zero boards supply at most M ordered (e,f) and distance-two boards supply at most two ordered pairs. The enumerator above gives at most 2^o distance-zero boards and binom(M,2)2^o distance-two boards, and hence at most (M+2binom(M,2))2^o=M²2^o triples over all labeled T. For *rigid* source classes each board has n! labels, and each ordered collision has at least one transporter, so ΣD_rigid/B ≤ M²·O(n^4 2^(−2n)). For nonrigid classes use D≤M and their number ≤2(V−B), since each contributes ≥1/2 to V−B. This split matters: a cross-flip transporter has stabilizer |Aut(T^e)|, not necessarily |Aut(T)|, and cannot be blindly divided out as in the self-return calculation. Combine to obtain the displayed expansion. This is a leading asymptotic correction, not an exact formula for simple quotient edges at every n.

## Cross-session and peer links

- [S20bv edge orbit formula](https://github.com/eliottcassidy2000/each-problem/commit/bd11c0cde21995fc777645df27e42e8bf09f6883) requires the flipped coordinate fixed; the present sum does not.
- [S20bu first extra chord](https://github.com/eliottcassidy2000/each-problem/commit/3e59b22a49b732dd6584ca17b6e1c96825c625a4) gives typical exact root radius, but not this leading ordinary-edge correction.
- [THM-4524 selfie loop-gauge arc parity](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/01-canon/theorems/THM-4524-selfie-tournaments-loop-gauge-arc-parity-and-the-odd-mallows-sloane-partner.md) is a distinct Hamilton-frame observer, not the literal all-pair cube.
- [Lagrange's marked order-ten transporter census](https://github.com/eliottcassidy2000/each-problem/commit/05e60288fa7485f8693c1f32c54ccc3e3a36fd71) shows why all actual transporters, not just the type of one, must be retained before changing orbit measures.

Exact integer replay: enumerate all partitions λ and sum (n!/z)·k·2^o then divide by n!. For n≤6, enumerate 2^M masks; assign each unassigned mask's permutation orbit to a new class ID; sum, over class reps x, the popcount of the index set {i: class(x XOR 2^i)=class(x)}. Weighted labeled count adds class size for every such i. No archive file edited.
