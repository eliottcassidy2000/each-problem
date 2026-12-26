# Reciprocal Cayley odds do not preserve a frozen mode

Transfer 855/5413, index591, [Opus March 16 S90dy](https://github.com/eliottcassidy2000/math/commit/3ddd2652cbe8592c186fa4f56997f2d9bbadce6c). The source is session-state metadata with a title claiming zero-mode odds product 1 from detailed balance and identifying eigenvector algebra with the formal group. We separate three notions: a multiplicative pointwise identity, reversibility of the original walk, and exact erasure by one step.

Let P be ordinary tournament-class arc flip with stationary labeled-orbit weights pi. Let f be a nonzero real invariant frozen eigenfunction, Pf=0, so E_pi f=0. For |t|<1/||f||_infty put
```
Q_t(x)=(1+t*x)/(1-t*x),   q_t(T)=Q_t(f(T)).
```
It is positive. Reweight the stationary distribution to pi(T)q_t(T)/E_pi q_t. After one step its density with respect to pi is Pq_t/E_pi q_t, by reversibility. We call a boost erased if Pq_t is constant. This is a well-defined finite probabilistic test, not a formal group operation on eigenspaces.

## Universal finite budget and no persistent boosted erasure

**Claim:** No nonconstant class indicator has constant P-image, at any n. If P1_A=c, the number of neighbors in A is the same integer Mc at every board, where M=binom(n,2). For the two cyclic test boards from [the flat Walsh obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8bf754dcf067544eefa356e33002bd5945c3265b), the allowed numbers of those neighbors must lie in the intersection of their automorphism edge-orbit subset sums. This intersection is {0,M} for every n except 4, where it is {0,3,6}. At n=4 a nontrivial indicator would need P1_A=1/2, making 2*1_A-1 a balanced Boolean frozen eigenfunction, already ruled out by the self-converse transitive board. At c=0,1, stationarity forces A empty/full. (The quotient at n<=2 is trivial.) This argument rules out even an unbalanced two-cell with zero nonconstant eigenvalue. It does not rule out all two-cell lumpings at other eigenvalues.

Let the distinct values of f be x_1,...,x_d. In particular d>=3, since if a frozen f had exactly two values its indicator would have constant P-image. For a given board T, let mu_T(i) be the fraction of its named flips reaching f-value x_i; let mu(i) be the stationary frequency. They have total difference zero and first moment difference zero, by Pf=0. At least one T has mu_T!=mu, since otherwise every fiber indicator would have constant P-image. Choose such a T. The difference
```
D_T(t)=sum_i [mu_T(i)-mu(i)] Q_t(x_i)
      =2 sum_i [mu_T(i)-mu(i)]/(1-t*x_i)
```
is a nonzero rational function: distinct nonzero values have distinct simple poles with nonzero residue if their coefficients are nonzero, and a coefficient at zero is a constant. Multiplying by the product of the nonzero factors (1-t*x_i) gives a numerator of degree at most d-1, whether or not zero is among the values. It has a double root at zero because both mass and first moment agree. Hence **at most d-3 distinct nonzero boost parameters can be erased**, and among any d-2 distinct permitted nonzero parameters at least one must leave a mark. This is a finite Cayley probe budget, no limiting or numerical hypothesis. More generally, observing all d-2 of the Cauchy reads plus known zeroth and first moments identifies a d-value neighbor histogram by the same degree bound, even if the histogram is not stationary.

## Odd frozen grade: every nonlinear boost leaks

If M/2 is odd, f(converse T)=-f(T) by pure Walsh degree. Hence q_t(converse T)=1/q_t(T), and the product of odds over all class states is exactly one. Also E_pi log q_t=0 because pi is converse-invariant. These identities use only the involution and say nothing about detailed balance. For the same connected walk P, a positive reweighting pi q is reversible only if q is constant: on every positive edge reversibility reduces to q(T)=q(U), and the quotient is connected.

Suppose one nonzero t were erased. Converse commutes with P, so -t would be erased as well. Their even average is
```
(q_t+q_(-t))/2 = (1+t^2*f^2)/(1-t^2*f^2).
```
If its P-image is constant, subtract its stationary mean. The resulting converse-even function lies in ker P, which at odd frozen grade contains only converse-odd functions. Thus the even average is constant pointwise, forcing |f| constant. The all-order flatness obstruction excludes that. Consequently no nonzero permitted t erases a boost at odd frozen grade.

The first leakage term is genuinely quadratic:
```
Pq_t/E_pi q_t -1 = 2t^2*(P f^2-E_pi f^2)+O(t^3).
```
At odd frozen grade, f^2 is converse-even and its centered version cannot be a frozen vector unless zero. Since f is nonflat, the quadratic coefficient is nonzero. This is a strong failure of an eigenvector formal-group closure while the reciprocal-product property continues to hold.

## Exact small graphs and an even-rung convex-order certificate

Enumerate all labeled masks and canonicalize by all vertex permutations, retaining the literal flip multiplicities. With numeric minimum masks, order 4 reps are [0,2,4,5] and a primitive integer frozen f is [0,-1,0,1]. Its raw neighbor-square sums are [2,0,2,0], and E_pi f^2=1/4. At n=5 reps are [0,2,4,5,8,9,10,11,12,40,41,76]; a primitive frozen vector is [0,-3,1,0,0,-1,0,3,0,0,0,0], verified by Bf=0 in integers. Raw neighbor-square sums are [20,12,12,6,2,12,20,12,2,0,2,0] and E_pi f^2=15/16. The repr 40 has only zero-valued neighbors, whereas the transitive state's neighborhood has six zeros and one each +/-1 and +/-3. Jensen's strict convexity of Q_t already certifies different outputs there for every t!=0.

For even frozen grade, not every f has yet been tested. But there is an all-amplitude certificate for the actual n=8 cubic frozen mode from [transfer854](https://github.com/eliottcassidy2000/each-problem/commit/ec400ae9102179aa3a1e5ab87d8769a4476baf78). Set f=64 E_0 H^3 so all 6880 values are integers, |f|<=27288150. Compute the 28 neighbor values at two boards by the exact projector/replay in that note. Using its increasing-score canonical masks, T=268435455 (H=1) and U=100663295 (H=3). The partial sums of the sorted descending neighbor vectors are:
```
T: 20119620,40239240,59664840,77948946,96233052,113678952,131124852,
145292649,159460446,172195260,184930074,194122614,202096644,209592930,
217089216,224502933,231916650,224534736,217152822,204084936,191017050,
163728900,136440750,109152600,81864450,54576300,27288150,0
U: 18284106,36568212,54852318,73136424,85871238,98606052,111340866,
122997126,128512902,130918905,133324908,135730911,136193835,135244344,
134294853,133345362,129698892,125618523,121538154,117457785,112216155,
104731002,97108818,89486634,81864450,54576300,27288150,0
```
The sums at all 28 ranks are ordered T>=U, strictly at the first 24; both totals are zero as Pf=0. Thus the T-neighbor vector strictly majorizes the U-vector (same mean, different multisets). By convexity, for every nonzero permitted t, Q_t''(x)=4t^2/(1-t*x)^3>0, and Pq_t(T)>Pq_t(U). This uses a concrete 28-site majorization comparison, not a perturbative Taylor expansion. In particular this even frozen mode also leaks every nontrivial boost. It is not a proof of that assertion for all even-grade vectors.

## Archive lenses and boundaries

- [Formal group n-fold sum](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/formal_group_nfold_sum_closed_form.md) gives the actual Cayley product identity; it does not preserve linear eigenspaces.
- [Reciprocal Rule 30 inverse norm](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/cauchy_rule30_biased_inverse_exact_norm_normal_form_20261211.md) separates persistent pair contrast from reciprocal amplification.
- [Cayley boost multi-read](https://github.com/eliottcassidy2000/math/commit/97da892985234edc6348e3ba919d10f55ff52517) motivates keeping the other character projections: the finite rational probe law here identifies the literal histogram, not just a mean.
- [Hadamard's rotational two-cell grade obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798317985666209) prices nonconstant equitable rates; our proof uses two cyclic subset-sum banks specifically at the zero nonconstant eigenvalue. [Gauss's two-shell Gram test](https://github.com/eliottcassidy2000/each-problem/commit/b3ff57830abd2c2220003cf1dedf375ac69aa913) is another exact way to distinguish an observer's scalar mean from physically varying exit probabilities.

Next: determine whether every even-grade frozen f has a strict convex-order pair of neighbor histograms, or find a genuine accidental one-amplitude boost erasure. No prime-chain correspondence or Hamilton-count exclusion follows from the reciprocal identity.
