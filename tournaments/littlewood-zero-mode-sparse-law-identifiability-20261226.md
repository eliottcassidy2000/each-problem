# Zero modes erase spread-out laws, not individual tournament classes

Transfer 847, index 583, ordinal 584. The [S90dq close-out](https://github.com/eliottcassidy2000/math/commit/e47a79ce873ecd50b981641dbbbdceee87cfbd8b) identifies one five-site zero eigenvector with the two converse pairs of counts {3,5,5,3}. It also repeats the odd-denominator and reciprocal-gap-as-mixing conjectures (corrected in transfers 843–846). Here the new question is exact *identifiability of the initial class law after the physical randomized flip*, not reachability of a Hamilton-path count.

## 1. A signed-support uncertainty principle

Let M=binom(n,2), and P the probability matrix of a uniformly chosen single arc flip, relabeled to ordinary classes; loops and multiplicities are retained. Lift a class law to a uniform distribution on the labeled orbit of each chosen class. Relative to uniform labeled measure its density is invariant, and pushing forward gives the original law. A nonzero signed difference f of two such densities erased by k≥1 steps satisfies P^k f=0 on the invariant cube, hence lies solely in Walsh degree j=M/2. (The operator is self-adjoint on the labeled cube and in weighted class coordinates, so all positive powers have the same kernel.) If M is odd, the kernel is zero. For a converse-merged class law only even degrees survive.

More generally a nonzero *pure degree-j* real Walsh polynomial has at least
    2^min(j−1,M−j)
positive vertices and at least that many negative vertices, for j≥1. Proof: pick a nonzero coefficient with support S, |S|=j. Fix any r=min(j−1,M−j) coordinates outside S. For every assignment to these r variables, extend to an arbitrary assignment of the remaining coordinates outside S. The coefficient of the full S monomial after restricting is exactly the original nonzero coefficient: no higher-degree term can contribute. The restriction is therefore nonzero somewhere in the fixed r-coordinate slice. But conditional expectation given those r coordinates is identically zero, because r<j and every degree-j monomial has a free coordinate. Both signs must appear there. Distinct slices are disjoint. This is a signed bound, stronger for our purpose than merely counting nonzeros.

At a zero eigenvalue of ordinary P, j=M/2, giving at least 2^(M/2−1) *labeled tournaments of each sign*. A class orbit contains at most n! labels, hence each of the two probability laws needs at least
    ceil(2^(M/2−1)/n!)
classes where it exceeds the other law. For a merged quotient replace denominator n! by 2n!. The two laws may have shared mass but this count applies to their genuinely different parts. The bound is independent of the dimension of the nullspace.

## 2. Consequences for founder identification

For n≥12 the sign bound exceeds one (even allowing 2n! in the merged case). At n12 the ordinary ratio is 2^32/12!>8; the ratio with a continuous exponent is increasing thereafter since the factor on increasing n by one is 2^(n/2)/(n+1)>1. Thus every deterministic ordinary or merged founder has a uniquely identifiable initial law from its exact one-step output distribution, *even allowing comparison to any randomized founder law*. This remains true after any fixed positive integer number of steps. In convex terms every row is a distinct extreme point of the row convex hull. This is not the stronger claim that the class law matrix is nonsingular; at n≡0,1 mod4 the ordinary kernel exists and can be large. It is also not a claim about identification from one observed random sample.

At n=2,3,6,7,10,11 (and all M odd) nonsingularity is immediate; n=1 is trivial. At n4 exact row counts, using lexicographic arc bitmask reps 0,2,4,5, are
```
72 24 24 24
24  0 24  0
24 24 72 24
24  0 24  0
```
with sizes (24,8,24,8). The converse pair masks 2,5 has identical normalized rows and the converse-odd kernel is one-dimensional. No other collision occurs. At n5 reps (0,2,4,5,8,9,10,11,12,40,41,76), the unique erased signed **mass** relation is proportional to
    −δ_2+δ_4−δ_9+δ_11.
The signs are oriented according to the representative masks; multiplying by any nonzero scalar does not change the relation. Literal class Hamilton counts along these four masks are 3,5,5,3. This genuinely verifies the archived palindrome but gives no relation to H=7. Here even the deterministic rows are all extreme, since every nonzero kernel vector requires two classes on each side. The n5 labeled Fourier orbit sums of a degree-five monomial (support mask62) are zero except −16,+16,−16,+16 exactly on those four classes. The merged n4 and n5 chains are invertible, since degree M/2 is odd. We distinguish left mass and right density vectors; a weighted stationary measure is not a uniform class measure.

### Eight-site ordinary finite closure

An independent full class census produced 6880 classes and exactly 6880 row-support dictionaries of the 28 outgoing arcs. If a row r_i is a convex combination of other rows, every row with positive mixture coefficient must have support inside supp(r_i), since entries are nonnegative. There were only 14 proper directed containments of one row support in another, all with sizes 2 inside 27. No row has more than one other contained candidate. No two equal supports, hence no convex relation expressing a row as a mixture of others. So every ordinary eight-site founder is identifiable even against randomized alternatives. The signed zero-space may be nonzero here, but these individual distributions cannot be erased.

Reproduction uses canonical tournament masks with an invariant color refinement:
1. At each n, extend every (n−1)-class by all 2^(n−1) choices of the arcs to the new vertex, then canonicalize and deduplicate. Every n-tournament occurs via some vertex deletion.
2. Starting with one color, repeatedly refine using (old color, counts of outgoing arcs to each color), sorting signatures in lexicographic numeric order. Once stable, enumerate all permutations inside the final ordered blocks, taking the smallest lexicographic-edge mask. This is an isomorphism-invariant canonical form because every isomorphism preserves the whole refinement color sequence; conversely a common mask exhibits an isomorphism.
3. For each canonical representative flip each arc once, canonicalize, and count label indices. Row support is precisely the set of positive entries. Build inverted incidences, and for every i test candidate j with a common neighbor for supp(j)⊆supp(i). Every inclusion is tested because rows are nonempty. Check equality of full dictionaries as well as supports.
The class counts 1,2,4,12,56,456,6880 for orders 2..8 agree with A000568. Memoized canonical calls 223,938, leaf permutations 550,627, literal row flips 192,640. Canonical mask inclusions (large support founder, contained support founder):
```
625349 600626 27 2
11580033 10918144 27 2
26657153 10918144 27 2
40932097 10918144 27 2
57943809 10918144 27 2
67717521 600626 27 2
68725507 600626 27 2
72641795 600626 27 2
94151553 10918144 27 2
101240067 600626 27 2
101762449 600626 27 2
135834371 600626 27 2
183804801 10918144 27 2
195928834 10918144 27 2
```
All mask arithmetic uses ascending lexicographic edges (i,j), i<j, bit1 iff i→j. Thus the ordinary theorem covers every order *except* the genuine collision at n4 and the as-yet-unclosed n9 case. Merged n8,n9 extreme-row closure is also left open. An attempted n9 full row sweep was stopped before completion; no census claim or result is inferred from it.

## 3. Critical uniform skip has a different, full-support erasure

For a uniform hold alpha, a singularity is at some j≥M/2 with alpha=1−M/(2j). The signed support lemma applies there too, now with the indicated j in place of M/2. In particular at the critical PSD hold alpha=b/(1+b), b=1−2floor(n/2)/M, only the *simple bottom* eigenspace is erased. From the [December 11 dictionary](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md) the bottom eigenfunction is full-spin-product times Pfaffian, with the all-ones border on odd order. These Pfaffians are odd integers: the matching expansion has (2m'−1)!! terms ±1 in even order 2m' (include the border if needed). Thus they never vanish. Every nonzero erased difference at that critical hold has nonzero mass on **every class**. This is stronger than a polynomial uncertainty lower bound.

For n≥5 each sign is attained on at least two ordinary classes. On a transitive board use all upper-triangular + signs, giving Pfaffian1 and full product1. Reversing edge (0,j) changes Pfaffian by −2(−1)^(j+1); the deleted minor is transitive, with Pfaffian1. For j=2,4 the value becomes3 and the full product −1; for j=3 the value becomes−1 and the full product−1, so the product is +1. Together with the transitive class, these give two positive and two negative distinct classes: reversing (0,j) makes exactly one nontrivial SCC on j+1 consecutive sites. This construction also works with the extra border, which is not among the reversed edges. Since bottom degree M−floor(n/2) is even, these signs survive converse merging; the SCC-size distinction survives converse as well. So at the critical uniform PSD hold, every deterministic founder at n≥5 is still identifiable from the law after any finite positive number of steps, despite singularity. This holds for both quotients and is not the variable-hold optimization of transfer 845.

## 4. Cross-thread links and remaining question

- [Visible zero mode and rank-two update](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-3305-single-edge-visible-zero-mode-and-rank-two-resolvent-update.md) distinguishes a real missing direction from a lost observable. Here sparsity distinguishes whether the mode can be a difference of individual founders.
- [Charged recurrence memory](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/charged_recurrence_memory_20261028/COMPLEMENT.md) preserves the boundary condition; in the signed support proof it is the fixed slice, not merely the total number of vertices.
- [Four-vertex matching shape](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/weil_square_sum_k4_exact_shape_law_20261211.md) keeps the actual opposite pairs, analogous to specifying the Walsh support before taking marginals.
- Gauss's [waggly synchronization](https://github.com/eliottcassidy2000/each-problem/commit/8a1edb969f7fc765c981b5dd974df0b11b09de8d) is another quotient-level distinction between what can collide and what does so with appreciable probability. Here the obstruction is to equality of entire laws, not to staying at the same vertex.

Next: close the remaining n9 ordinary and n8/n9 merged finite cases, or sharpen sign support using orbit-stabilizer constraints rather than n! as a common cap. The result does not imply H-spectrum completeness or exact reconstruction from a single sampled perturbation.
