# S79 transfer: information rate tends to zero, and tiling is exact size bias

Read [actual code and output](https://github.com/eliottcassidy2000/math/commit/8c6641e22608835adad5b4f1b35d39fc4947d5b7) and [session close](https://github.com/eliottcassidy2000/math/commit/c6cd7a20784600770d69ceaf1b3b750076ce883f). The reported 0.27 is a genuine small-order rate, not an asymptotic constant. The original code at n=6 takes the first 20,000 masks out of 32,768 (not a random sample), and log2(number of classes) is only an entropy upper bound. The following repairs both and adds exact cross-model and worst-case results.

## 1. All-order separation of class information from H and score sequence

For uniform labelled T on n sites, m=binom(n,2), I(T;f(T))=entropy(f(T)) for any deterministic statistic. Since 1<=H(T)<=n!, log2(number of possible H) <=log2(n!), in particular I(T;H)/m <= 2log2(n)/(n-1) -> 0. The same holds for the uniform fixed-backbone tiling, normalized by its (n-1)(n-2)/2 free bits. Thus the claimed exponential 2^(0.27m) support and positive asymptotic rate are impossible independently of any Hamilton-maximizer theorem.

Let S denote the sorted score vector. There are at most binom(2n-1,n) sorted n-tuples of integers 0..n-1, so Entropy(S)<=2n. Sharper for uniform random T: each site's score is Bin(n-1,1/2). Hoeffding and a union bound put every score in an interval of width O(sqrt(n log n)) with probability >=1-n^-3. The histogram (not named score vector) on that interval takes at most (n+1)^(O(sqrt(n log n))) possibilities. Split on the high-probability event, using <=2n bits on its complement; Entropy(S)=O(sqrt(n)(log n)^(3/2)). In particular joint Entropy(H,S)=O(n log n).

For C the unlabeled isomorphism class, Entropy(T|C)<=log2(n!), because at most n! labels represent each class. Hence m-log2(n!) <= Entropy(C)<=m. By chain rule the residual Entropy(C|H,S)>=m-2log2(n!)-2n. The joint observer loses a fraction tending to one of the class information, rather than asymptotically matching it.

## 2. Exact change of ensemble

Fix one Hamilton ordering P0. For every statistic invariant under vertex relabelling and every value of H, given an unlabeled board its probability of containing P0 in a uniform labelling is H/n!. The probability unconditionally is 2^(-(n-1)). Thus for any invariant F,
    P_tiling(F=f)=E_uniform[H 1(F=f)]/mu, mu=n!/2^(n-1).
For F including H this is literally the size bias q_h=h p_h/mu. This identity includes class and joint score-H weights; uniform tilings are not uniform classes.

Let v=Var(H)/mu². Cauchy gives TV(q,p)<=sqrt(v)/2, and KL(q||p)<=log2(1+v) since E_q[H/mu]=1+v and log is concave. For any deterministic invariant statistic the same TV and KL upper bounds follow by projection. The [previous all-degree Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives v=2/n+O(n^-3), so the two H ensembles have TV O(n^-1/2), KL O(n^-1). Coupling probability of discrepancy <=TV and conditioning on the mismatch yields absolute entropy difference <=h_2(TV)+TV log2(n!-1)=O(sqrt(n) log n). This is a real finite-size comparison, not equality of distributions or a proof of a nonzero constant. The nonconstant Fourier energy fraction is v/(1+v), asymptotic 2/n rather than 1/4.

Since all H are odd, the correct lattice-sensitive Gaussian entropy bound is
    Entropy(H) <= (1/2) log2(2*pi*e*(Var(H)/4+1/12)).
Indeed add independent uniform noise on [-1/2,1/2] to the integer (H-1)/2; the differential entropy equals its discrete entropy and its variance is Var(H)/4+1/12. Apply the Gaussian maximum-entropy inequality. This separates the parity spacing from any actual distributional deficit.

## 3. Independent exact enumeration

Used all 8,64,1024,32768 labelled boards at orders 3..6, endpoint subset DP and score-preserving permutation isomorphism check within each joint bucket. Entropies in bits and support sizes (H,S,joint,class):
- n=3: .811278, .811278, .811278, .811278; 2,2,2,2.
- n=4: 1.561278, 1.811278, 1.811278, 1.811278; 3,4,4,4.
- n=5: 2.681040, 2.764644, 3.160805, 3.395180; 7,9,11,12.
- n=6: 4.050183, 3.717659, 4.998178, 5.675597; 19,22,40,56.
Exact relative variances at n=3..6: 1/3,1/3,19/60,13/45. The n6 H-vs-score crossover survives the complete census but no all-order comparison is asserted.

## 4. Exponentially large common joint fiber for every n>=5

Use the explicit labelled five-site out-neighbor bit rows A=(16,1,3,7,14), B=(20,1,2,7,14), bit j meaning arc to vertex j (zero-based). Both have H=9 by exact DP (or direct Hamilton-order enumeration) and sorted score (1,1,2,3,3). Both contain cycle 0->4->3->2->1->0, so are strong. They are nonisomorphic: the unique degree-two vertex in A points to both degree-one vertices; in B it points to one degree-one and one degree-three vertex.

Take an ordered strong-component sum of k copies, choosing A or B independently in each component. Every Hamilton order visits components in their unique topological order, so H=9^k and the score multiset is fixed, with offsets from the later component sizes. The SCC sequence recovers the ordered word of A/B isomorphism classes, giving exactly 2^k distinct classes within this constructed family in one joint fiber. Pad with n-5k dominating singleton components for other orders; Hamilton count and equality of score multiset remain. Thus the worst-case joint observer loses at least floor(n/5) class bits even restricting to this explicit family, and neither additional scalar triangle count (determined by scores) nor relabelling repairs it. This finite family and the entropy theorem do not prove an unrestricted Hamilton-count realization or the 7/21 conjecture.
