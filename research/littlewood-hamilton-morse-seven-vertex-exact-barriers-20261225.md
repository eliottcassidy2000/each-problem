# Seven-vertex Hamilton landscape: the first closed non-global plateaus and positive barriers

Transfer 598/5413, reconciled index 334: [Opus S71m](https://github.com/eliottcassidy2000/math/commit/d4479d9691330c4482efb5084547480e2efcc706). Its order-six H=37 traps have a zero-height escape. We resolve the next archived question by a complete physical labeled-cube census, not merely a sample of isomorphism classes.

For a mask T, define H(T) as the number of directed Hamilton paths. A weak local maximum has no increasing single-arc flip. A strict maximum has all neighbors lower. A flat component is connected by equal-H flips; it is closed if no member has an increasing neighbor. For a nonglobal local maximum, the escape depth is h-max over paths to a board of higher H of the minimum H along the path. Its shortest optimal escape uses the fewest flips at this depth. These are different observables.

## 1. Complete census

Masks use bit order (i,j), i<j in lexicographic order, bit 1 for i->j. Class sizes are labeled orbits, checked by enumerating vertex permutations. All weak local maxima at order 7 are exactly the following eight classes:
 
|Representative mask|H|Labeled class size|Equal neighbors|Escape depth|Shortest escape at optimal depth|Unrestricted shortest escape|
|---:|---:|---:|---:|---:|---:|---:|
|4640|123|1680|2|0|2|2|
|5680|159|1680|2|8|2|2|
|8992|135|1008|0|6|2|2|
|9520|159|5040|4|0|2|2|
|9521|159|5040|2|0|3|2|
|17976|175|720|0|18|5|5|
|22066|171|1680|0|18|3|3|
|85298|189|240|0|global|–|–|

Thus there are three strict non-global maxima classes (H=135,171,175), comprising 3408 labeled boards. H=159 has both escapable local maxima (10,080 boards in two classes) and closed flat components (1,680 boards in one class). The closed flat components at 159 are exactly 420 squares. A representative square consists of masks 5680,5681,1054257,1054256, a two-arc subcube. It has degree two throughout and maximum exterior height151. The strict 135 and 171/175 classes have exact positive depth6 and18 respectively. H=123, both other H=159 classes, and the old H=37 local trap have depth zero. The global H=189 class consists of 240 strict maxima. This separates the first weak-trap transition (n=6) from the first genuine downhill barrier transition (n=7): n=5 has only strict global maxima, n=6 all nonglobal maxima admit a flat escape.

Exact lower bounds for closed components follow by checking all boundary flips. Exact upper/shortest certificates:
- n=6, mask 144: max exterior height of closed component not closed; optimal-depth path 144(37) -> 148(37) -> 404(43).
- n=7, mask 4640: max exterior height of closed component not closed; optimal-depth path 4640(123) -> 4656(123) -> 5680(159).
- n=7, mask 5680: max exterior height of closed component 151; optimal-depth path 5680(159) -> 5682(151) -> 22066(171).
- n=7, mask 8992: max exterior height of closed component 129; optimal-depth path 8992(135) -> 8993(129) -> 10017(155).
- n=7, mask 9520: max exterior height of closed component not closed; optimal-depth path 9520(159) -> 9524(159) -> 140596(189).
- n=7, mask 9521: max exterior height of closed component not closed; optimal-depth path 9521(159) -> 9520(159) -> 9524(159) -> 140596(189).
- n=7, mask 17976: max exterior height of closed component 157; optimal-depth path 17976(175) -> 17977(157) -> 17945(159) -> 18009(159) -> 22105(159) -> 546393(189).
- n=7, mask 22066: max exterior height of closed component 153; optimal-depth path 22066(171) -> 22070(153) -> 22054(159) -> 87590(189).
Breadth-first search in the induced cube H>=h-depth gives the shortest optimal path; unconstrained BFS gives the other distance. In particular the regular H=175 class needs at least five flips even with arbitrary downhill steps to reach greater H. Its optimal-depth five-flip path exits at the global 189. The regular H=171 class has a three-flip exit to a greater height, but all exits require a drop of at least 18. The two regular strict traps already lie on the optimal score class, so score repair is not a proof of Hamilton ascent.

## 2. Exact transform and independent certificate replay

Rather than enumerate paths separately for every board, form the sign Walsh coefficients of 2^(n-1) H as follows. For each permutation pi, oriented edge sign e=+1 if bit is zero, -1 if bit is one, and path orientation s=-1 for increasing label, +1 otherwise. Expand product (1+s e) over the n-1 consecutive edges of pi. Add its signed coefficients to an integer array of length 2^binom(n,2). Then an unnormalized fast Walsh transform gives exactly 2^(n-1) H at every bit mask. All results divisible by 2^(n-1), and coefficients and evaluations at n<=7 fit a signed 32-bit integer (absolute sum at most n! 2^(n-1)). The census at n=5,6,7 covers 2,130,944 actual boards. At n=7 it has 77 distinct H values; entropy 5.9538259850923305 bits, or .2835155231 bits per arc. Transform, permutations and all physical adjacency tests:
```
coeff = zeros(2**m)
for pi in permutations(range(n)):
    terms = [(0,1)]
    for u,v in adjacent_pairs(pi):
        b = 1<<edge_index(min(u,v),max(u,v))
        s = -1 if u<v else 1
        terms += [(mask|b,c*s) for mask,c in terms]
    for mask,c in terms: coeff[mask] += c
for h in powers_of_two_below(2**m):
    for i in range(0,2**m,2*h):
        for j in range(i,i+h):
            u,v=coeff[j],coeff[j+h]
            coeff[j],coeff[j+h]=u+v,u-v
H = coeff / 2**(n-1)
```
Run DFS over equal-H edges to classify closed plateaus. For each weak local max not covered by a prior orbit, enumerate its vertex relabeling orbit and mark it. Independently recompute H by direct Hamilton DFS on the displayed masks, closed component boundaries and path witnesses (338 checks). This confirms the boundary and path certificates without trusting the transform. At 159 the 1680 square-class vertices split into components of size four. No assertion about n>=8 maxima is made.

## 3. Two all-order information corrections

A fixed subset E of arc orientations is statistically independent of H in the uniform random tournament **iff E is a matching**. Sufficiency: swapping the endpoints of any individually selected matching edge reverses it and leaves the other selected bits fixed; uniform completions and H are preserved. Necessity: if two selected edges form a wedge, their orientation relative to the common vertex has signs x,y. The coefficient of xy in H/EH is -2/[n(n-1)]: in the path-product expansion the two edges must occur consecutively, and contracting their two possible orders gives 2(n-2)! permutations, each with a negative sign for the common-vertex outgoing convention; all other arc factors average to zero. Its nonzero covariance contradicts independence. This generalizes the archive's single-edge and disjoint-pair results and agrees with the [fixed-arc variance calculation](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/research/random_tournament_hamilton_path_optimal_fixed_arc_reads_20261213.md). This is fixed coordinate disclosure, not arbitrary parity disclosures or adaptive mutual information.

Also H(H)/m cannot tend to a positive constant such as .27: H takes at most n! possible integer values, so its Shannon entropy is at most log2(n!) = O(n log n), while m is quadratic. Hence ratio tends to zero. The actual entropy growth rate remains open; finite n=7 does not establish a local limit law.

## 4. More archive lenses

- [Blue-line Morse theory](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/07-reflections/the-blue-line-morse-theory.md): explicitly distinguished the zero barrier at H37; this is its next exact rung.
- [Antiferromagnetic tournament](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/07-reflections/the-antiferromagnetic-tournament.md): local flip stiffness now has literal closed flat squares and positive activation barriers rather than just a landscape analogy.
- [Adaptive metagraph reformulation](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/adaptive_metagraph_reformulation_20261103/HISTORY.md) finds isolated target-energy states in a different objective. Our barrier is for maximizing H rather than minimizing distance to one chosen height.
- Peer [physical flip inertia](https://github.com/eliottcassidy2000/each-problem/commit/b0fd042f0dc882266500a484b5fbef0256bd7088) retains signed eigenmode count; the physical landscape retains individual mode superpositions and cannot be read from sign inertia alone. Supporting search across each-problem, abstract-structures, numerology, translations located prior fixed-arc variance results, not the complete seven-site barrier census.

Next: can a positive-depth trap be amplified into an infinite family without losing locality under the cross-shore flips, preferably while all scores stay regular? No unrestricted Hamilton-maximization, mixing-time, or Chan-Pak result follows.
