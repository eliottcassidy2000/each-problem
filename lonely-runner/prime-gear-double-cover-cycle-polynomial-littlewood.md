# Prime gear covering systems: exact doubled-cycle cover polynomial

Source [opus S564, HYP-2081](https://github.com/eliottcassidy2000/math/commit/b013008e7ec95d73850fb2a1553035eb1317ea88) suggests a covering-system bridge. Here is an exact version for the first nontrivial gear band, preserving signed residues.

Let n≥3, k positive integer speeds, and p prime with 2n<p<3n. If any speed is divisible by p, the p-grid fails trivially. Otherwise define G=F_p^×/{±1}, g=(p−1)/2, and let λ be the order of 2 in G. Each speed gives a signed inverse x_i∈G. Time a/p is strictly bad for runner i iff a mod sign is x_i or 2x_i: indeed distance <1/n means the nonzero residue has absolute centered integer value 1 or2. Thus all nonzero grid times fail iff the selected set X={x_i} meets every pair {a,a/2}. Equivalently G\X is an independent set in the graph of multiplication-by-2 cycles, a disjoint union of h=g/λ cycles C_λ. (In this range λ≥3, since λ=1,2 requires p≤5.)

**Exact cover count.** The least number of distinct signed inverse classes required to block the entire p-grid is h⌈λ/2⌉. This bound is attained by minimum vertex covers cyclewise, regardless of the number of repeated speeds. Put
\[
I_\lambda(z)=\sum_{j=0}^{\lfloor\lambda/2\rfloor}
\frac{\lambda}{\lambda-j}\binom{\lambda-j}{j}z^j.
\]
This is the independent-set polynomial of a cycle: for j>0 count cyclic independent j-sets with a marked occupied vertex, choosing j ordered positive gaps ≥2 summing to λ, then divide by j. Hence the number of cover subsets X of size s is [z^(g−s)] I_λ(z)^h.

With k independent uniformly sampled nonzero speed residues (repetitions allowed), signs collapse to uniform independent G letters. For a specified cover set X of size s the number of k-words with exactly that set of letters is s! S(k,s), with S Stirling number of second kind. Therefore
\[
\Pr(\text{p-grid fails}\mid p\nmid v_i\ \forall i)=
g^{-k}\sum_{s=0}^{\min(k,g)} [z^{g-s}]I_\lambda(z)^h\ s! S(k,s).
\]
This is a literal complete finite covering test and probability, not an independent-event heuristic. For n<p<2n the first gear has only one prohibited signed residue per speed, so the simpler exact criterion is all G classes covered. For p≥3n there are more than two shifts and the cycle graph is replaced by a hypergraph; this proof does not collapse that case to independent sets.

**n=14,k=13 illustration.**
| p | g | λ | h | min distinct classes | exact failing signed words | probability |
|---:|---:|---:|---:|---:|---:|---:|
|29|14|14|1|7|94676569827840|0.1192828621|
|31|15|5|3|9|124322470272000|0.0638797581|
|37|18|18|1|9|127100655601920|0.0061038693|
|41|20|10|2|10|57537672192000|0.0007023642|

Totals are g^13. At p31 the five-cycle cover penalty is larger than for a single even cycle of similar size, illustrating the actual CRT multiplicative orbit rather than an anonymous residue count. The coefficient formula is checked by integer convolving I_λ and computing Stirling numbers via S(k,s)=S(k−1,s−1)+s S(k−1,s).

Archive bridges: the S559 dyadic affine ratio register, the older odd Moore-cycle 3→5 transition (odd cycles require one extra cover per component), and S561 thinned occupancy word counting. Hough's distinct-modulus covering theorem is not invoked: these are named translates inside a single finite gear, with potentially repeated selected classes. This exact local reduction says nothing by itself about the unrestricted integer Lonely Runner conjecture or independent coverage across different prime gears.
