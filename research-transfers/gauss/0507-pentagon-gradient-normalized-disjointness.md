# Transfer 507 — exact pentagon co-occurrence gradient and normalized 3–5 disjointness

Source [KPS S59](https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783), extending THM-141/142 to the next odd length. Let n=2m+1, interval steps 1,…,m. Write W_d for the number of actual directed pentagons containing 0,d, 1≤d≤m (not just supports). Then

W_1=2(m−1)+9 binom(m−1,2)+4 binom(m−1,3),

W_{d+1}−W_d=2d²+(1−2m)d+m²−3m+3.

The gap law is strictly increasing for m≥4: the quadratic discriminant is −4m²+20m−23<0. The two small exceptions are m=2,3 with nondecreasing gradients. For Paley prime n≡3 mod4 the gradient is constant, by transitivity of translations and square multipliers on unordered vertex pairs.

Proof. Every closed walk of length five in a tournament is simple (a repeat would split the walk into two nonempty closed walks, each length at least three). Let P_r(s) count r-step modular words with increments in [1,m]. Marking the position of d when rooting at 0 gives W_d=∑_{r=1}^4 P_r(d)P_{5-r}(−d). Bounded compositions yield P_1(d)=1,P_1(−d)=0; P_2(d)=d−1,P_2(−d)=d; P_3(d)=binom(d−1,2)+binom(m+1−d,2); P_3(−d)=binom(2m−d,2)−3binom(m−d,2); P_4(−d)=binom(2m−d,3)−4binom(m−d,3)+binom(d+1,3). Here binomial coefficients vanish if the top is smaller than the bottom. Substitute and subtract consecutive values to obtain the quadratic. The formula holds at d=1 and d=m because the bounded-composition reflected sum covers the two wrap layers. The variance of the old triangle gradient (uniform d=1..m) is (m²−1)/12.

## A normalized disjointness theorem

For Paley primes n≥11, a uniform independently selected triangle and pentagon are strictly more likely to be disjoint in the interval board than in the Paley board. This concerns probabilities, not raw pair counts or total alpha2. The probability tie at n=7 is forced by the required 8 sites.

Let c3,c5 be cycle counts, r3=3c3/n. For each pentagon C, inclusion-exclusion counts triangles avoiding it as c3−5r3+Σ_{pairs in C}w3(u,v)−c3(T[C]). Sum over pentagons, then divide by c5. In both boards the first two terms tie. In Paley w3=(m+1)/2, hence the middle term is 5(m+1). In the interval board it is 5(m+1)+nS/c5, where S=∑_{d=1}^m (d−(m+1)/2)W_d. The last term, the expected triangle count on a pentagon support, is between 3 and 5: each vertex has one outgoing cycle edge, and the remaining chords are a five-cycle whose number of source vertices lies between 0 and 2; thus ∑ binom(outdegree,2)=5+#chord sources and c3=5−#sources.

Summation by parts gives S=1/2 ∑_{j=1}^{m-1} j(m−j)(W_{j+1}−W_j)=m(m²−1)(6m²−25m+26)/120. Summing W gives m(m²−1)(3m−4)/3; every pentagon contributes ten unordered pairs, so c5=n∑W/10. Therefore the normalized disjoint-pair probability advantage is at least

[ (6m²−25m+26)/(4(3m−4)) − 2 ] / c3.

This is strictly positive for m≥7 (6m²−49m+58>0 there), covering all Paley primes ≥19. At n=11 the exact replay below proves the remaining positive case. The raw 3–5 pair comparison can have the opposite sign because the interval has fewer pentagons. This distinguishes the two mechanisms in the old conjecture.

|n|type|c3|c5|disjoint pairs|sum of c3 on pentagon supports|
|---|---|---:|---:|---:|---:|
|7|Paley|14|42|0|168|
|7|interval|14|28|0|119|
|11|Paley|55|594|3630|2310|
|11|interval|55|484|3476|1925|
|19|Paley|285|11628|1234620|44460|
|19|interval|285|10488|1145928|40470|
|23|Paley|506|31878|7401768|121440|
|23|interval|506|29348|6934224|112585|

Replay: root each directed pentagon at its least vertex, DFS four distinct successors and require closing arc; enumerate named triangle masks once, test intersection zero or containment. Also 5,049 marked interval entries through n=201 were checked with modular step convolution. Elementary proof above does not depend on these checks except n=11. For n=11, normalized probabilities are 1/9 and 3476/(55·484)>1/9.

Connections: [AFM exchange renormalization](https://github.com/eliottcassidy2000/math/commit/95caeb6bdb3acdb4eb5f9c3b8d23c799351a035f) suggests separating conditional normalized effects from bare mass; [spread AP local minimum](https://github.com/eliottcassidy2000/math/commit/b4f40515f1f069737f4742e4b4b5bc5e53dd23ae) warns against inferring arbitrary majorization from a single pair; [taut bridge graph](https://github.com/eliottcassidy2000/math/commit/27ef57a131caad31e1a6820d93bab1d5ebff8035) motivates preserving actual support contacts. Hardy's [support 18 crossover](https://github.com/eliottcassidy2000/each-problem/commit/f1078797be015ba221e1a772a4cc19345d60ddb3) shows why a normalized mixed-pair advantage cannot alone settle the Hamilton comparison. Ramanujan's [penultimate order-23 coefficient](https://github.com/eliottcassidy2000/math/commit/af8ea3502f84f35980fadc18fb98248ca5733585) separates physical vacancy sectors; here the sum over common contacts gives the exact vacancy probability for a 3+5 pair up to the small five-site local correction.
