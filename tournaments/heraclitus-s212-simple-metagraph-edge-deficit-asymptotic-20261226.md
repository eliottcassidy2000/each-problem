# S212: the leading simple-metagraph edge deficit is the twin probability

The archived [S212 edge formula](https://github.com/eliottcassidy2000/math/commit/c1c3e32debda39f7a8d02ef391c898d1a88c54ac) separates Burnside-marked transitions from loops and parallel edge identifications. This proves the leading correction for the **simple unmarked quotient**, not just the marked flip-orbit count. The earlier [marked twin classification](https://github.com/eliottcassidy2000/each-problem/commit/91dc2cb848bb226ef2d8bf76da90a9817aba83e9) is compatible but does not supply this unmarked asymptotic.

Let m=binom(n,2), V=number of isomorphism classes, E=number of edges of the simple graph on classes joined by one arc reversal (exclude self-loops). Then
```
m V - 2 E = (2^m/n!) [ m 2^(-(n-2)) + O(n^10 2^(-2n)) ].
```
In particular
```
E = (m V/2) [ 1 - 2^(-(n-2)) + O(n^8 2^(-2n)) ].
```
This says the asymptotically dominant missing-neighbor fraction is exponential, not the algebraic-scale earlier approximation. The bounds are asymptotic; they do not match every small order closely.

## Near-relabeling count

Use the Hamming distance on named edge orientations. Call T bad if there is a permutation with support s>=3 and d(T,sigma T)<=2. For a fixed permutation, write o for its number of unordered-pair orbits. Assign one bit per orbit, then specify which at most two transitions along these orbits disagree with the relabeling action. Even if an orbit reverses an orientation upon return, this procedure bounds the number of possible T by 2^o(1+m+m²); inconsistent choices only overcount.

For support 3, sigma is a 3-cycle. Interactions with each fixed vertex have three edges in one orbit, giving deficit 2(n-3), and internal edges give deficit 2, so m-o=2n-4. For s>=4 there are at most binom(n-s,2)+s/2 fixed unordered pairs. All other orbits have length >=2, so
m-o >= s(2n-s-2)/4.
At s=4 this is 2n-6. The number of support-s permutations is <=n^s. The sum of n^s 2^(-(m-o)) over s>=3 is O(n^4 2^(-2n)): s=3,4 are explicit, s=5 has exponent 2.5n-O(1); for 6<=s<=n/2 use m-o >= s(3n-4)/8 and sum a decreasing geometric series, and s>n/2 gives quadratic deficit dominating n^n. Hence
```
#bad labeled T <= 2^m O(n^8 2^(-2n)).
```
The same estimate bounds sum_(sigma not identity, support>=3) #Fix(sigma), since fixed tournaments are among those counted (or use the smaller 2^o bound). No nonidentity transposition can be an automorphism.

## Good classes: exactly the twin loops, no parallel-neighbor loss

For a transposition swapping a,b, the relabeling distance is 1+2d where d counts outside vertices on which their orientations differ. Thus distance <=2 occurs exactly for twins, and is 1 then. Every good T is rigid. If T and flip_e(T) are isomorphic, a relabeling has Hamming distance 1 from T. Goodness leaves only the transposition case; its unique changed edge is e, so e must be a twin pair. Conversely twins give such a loop.

If two different flips of good T yield isomorphic tournaments, say sigma(flip_e T)=flip_f T, then sigma T differs from T by at most two edges, and by an even number (0 or 2). Identity cannot yield e!=f; transpositions have odd distance. Thus sigma has support>=3, contradicting goodness. Hence deg(T)=m−number of twin pairs for every good class.

For bad classes the total degree deficit per class is between 0 and m, as is twin count. Their number as unlabelled classes is at most
(1/n!) [#bad labeled + sum_(sigma nonidentity) #Fix sigma].
This follows by summing |Aut(T)| over labeled bad T. The error in replacing the total deficit by total twin count is therefore (2^m/n!) O(n^10 2^(-2n)). The weighted unlabelled twin total differs from 1/n! times the labeled twin total by at most the same fixed-permutation estimate times m.

Finally each unordered pair in a uniform labeled tournament is a twin pair with probability 2^(-(n-2)): for every outside vertex its two contact bits must agree, independently. Thus the labeled twin expectation is m 2^(-(n-2)). This proves the first formula. Burnside gives V=(2^m/n!)(1+O(n^8 2^(-2n))) from the same count, which gives the second formula.

The leading correction is literal reversal identification at a paired endpoint. Higher corrections require actual near-relabelings rather than a single scalar marked-orbit average. This provides an asymptotic answer to S212, not an exact finite |E| formula or a Hamilton-count result.
