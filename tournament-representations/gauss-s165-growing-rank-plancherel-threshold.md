# S165: the sharp growing-rank Plancherel threshold for slot covers

Pass 77/5415. Sources: [S165 fixed-r Plancherel theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/slot_representation/UNIFORM_PLANCHEREL.md), [slot representations](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/slot_representation/NOTE.md), [FI interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/fi_interfaces/FI_INTERFACES.md).

**Result**: in the growing-rank regime r=o(n), the sharp scale for *uniform* slot-module Plancherel convergence is r=o(n^(2/3)). At r~c n^(2/3), a natural dimension-size-biased mixture has a shifted Gaussian central-transposition statistic, and the maximal TV distance among strong tournaments has positive liminf. If n^(2/3)<<r<<n, the maximal TV distance among strong tournaments tends to 1. The mixture is an explicitly weighted ensemble, not a statement about each uniform random tournament or a full irrep Gaussian law. No Chan–Pak proof or literature-priority claim.

## 1. Exact chi-square and the uniform upper bound

Let V_T(r) be the S_r permutation representation on r-slot covers, D=F_T(r)>0. Put mu(lambda)=d_lambda m_lambda/D and pi(lambda)=d_lambda²/r!. The normalized slot character at g is f(g)=F_T(fix(g))/D. Character inner products give mu/pi=Σ_g f(g) chi_lambda(g)/d_lambda. Column orthogonality (characters real) and f(e)=1 yield the exact identity
```
chi²(mu||pi) = Σ_{g!=e} f(g)².
```
Indeed grouping by conjugacy classes multiplies the squared normalized character by its class size. This is stronger for growing r than termwise bounding irrep multiplicities.

The archive cut inequality gives, for m moved letters and r-m>=1,
F_T(r-m)/F_T(r) <= binom(n+r-m-1,r-m-1)/binom(n+r-1,r-1) <= (r/n)^m.
For m=r the character is zero (nonempty tournament). There are at most r^m permutations with exactly m moved letters, and no m=1 permutation. Let b=r³/n². For b<1,
```
chi² <= b²/(1-b),
TV(mu,pi) <= b/(2 sqrt(1-b)).
```
Use Cauchy–Schwarz for the last inequality. This proves uniform convergence for r=o(n^(2/3)), without assumptions on strength or random construction.

## 2. The actual dimension-size-biased ensemble

For a uniformly labelled tournament T of order n, let E denote expectation. A k-path cover requires n-k directed arcs, all independent before conditioning. The archive obtains E[p_k]=n!/(k! 2^(n-k))*binom(n-1,k-1). Hence
```
E[F_T(s)] = n! 2^(-n) A_s(n),
A_s(n)=Σ_{1<=k<=min(n,s)} 2^k binom(n-1,k-1) binom(s,k).
```
Choose T with weight F_T(r), then an isotypic component with probability mu_T. The resulting distribution Q has normalized character moments given by E[F_T(r-m)]/E[F_T(r)] for permutations moving m. This follows by cancellation of the size bias.

**Ratio lemma.** If r→∞ and r=o(n), for every fixed m>=0,
```
A_(r-m)/A_r ~ (r/(2n))^m.
```
For proof, use Pascal:
A_s/A_(s-1)=1+2/A_(s-1)+2 E_w[(n-K)/K],
where w_j=2^j binom(n-1,j-1)binom(s-1,j) is normalized to a probability distribution on j>=1. Its adjacent ratio
w_(j+1)/w_j=2(n-j)(s-1-j)/(j(j+1))
tends to infinity uniformly for j<=(1-delta/2)(s-1) with fixed delta>0. Therefore its sum below (1-delta)(s-1) is at most s times a geometrically vanishing fraction (compare to the weight at floor((1-delta/2)(s-1))). In particular E_w[1/K]~1/s: the low tail is exponentially negligible even after multiplication by s, and the remaining range has K between (1-delta)(s-1) and s-1. Let delta→0. Thus A_s/A_(s-1)~2n/s. Iteration for fixed m proves the lemma.

**The strong restriction has the same asymptotics.** Under F_T(s)-bias, sample a literal s-slot cover uniformly together with T. Conditional on a fixed cover, the other arcs remain independent fair bits. For any nonempty proper source cut U→U^c with |U|=a, either the event conflicts with the cover or at most min(a,n-a,s) crossing arcs were already specified (each path crosses such a cut at most once). Its conditional probability is at most 2^(-a(n-a)+min(a,n-a)). Summing over subsets and restricting by symmetry to a<=n/2 gives at most 2Σ_{a>=1}(n 2^(1-n/2))^a=o(1), uniformly in s. Every nonstrong tournament has some source cut. Therefore restricting all expected slot counts to strong inputs changes each by a relative o(1); the strong-only mixture Q^str obeys the same ratio lemma. Its TV distance is bounded above by the maximum TV over strong tournaments by convexity.

## 3. Critical scaling is Gaussian with a nonzero bias

In the group algebra of S_r let J=Σ_{i<j}(ij). It is central, and on each irrep acts as one real scalar J_lambda (self-adjoint). Under the isotypic dimension law, the k-th moment equals the normalized trace of J^k. In the regular representation this is the number of length-k transposition words with identity product. Under Q^str the weight of a word moving m letters in its product is asymptotic to (r/(2n))^m by the ratio lemma.

Let r~c n^(2/3), c>0 fixed. We prove
```
J_lambda/r -> N(0,1/2) under Plancherel,
J_lambda/r -> N(c³/8,1/2) under Q^str.
```
For a word of k transpositions consider the undirected multigraph of its used pairs. A connected component has v vertices, e transposition occurrences, and m moved vertices in the product restricted to that component. For fixed k the number of label assignments is O(r^v), and the normalized contribution at criticality is O(r^(v-e-m/2)). Since e>=v-1, if e=v-1 the component is a tree with each edge appearing once. Its product is one v-cycle: each successive edge connects two previously disconnected forest components, thereby merging their permutation cycles. Hence m=v, and the exponent is 1-v/2, zero only for an isolated edge used once. If e>=v, the exponent is nonpositive, with equality only if e=v and m=0. To multiply to identity a connected word needs at least 2(v-1) transpositions: at least v-1 merges of permutation cycles occur when the support graph first joins previously disconnected components, and the total number of splits must equal the number of merges. Thus the equality case is only v=e=2, one edge appearing twice. All other finite component shapes give o(1).

The leading words therefore consist of a singleton positions and b matched pairs, a+2b=k, whose support edges are all pairwise disjoint. There are k!/(a!2^b b!) partitions of positions, and (r)_(2(a+b))/2^(a+b) assignments of disjoint unordered edges to those blocks. The product moves exactly 2a letters. Divide by r^k and use the ratio lemma, giving limiting moment
Σ_{a+2b=k} [k!/(a!2^b b!)] (c³/8)^a (1/2)^b.
These are precisely the raw moments of the stated shifted normal. Under Plancherel only doubled edges survive, giving the centered normal moments. Both Gaussian moment problems are determinate (their moment-generating functions exist everywhere), hence the method of moments proves weak convergence.

Compare the event J/r > c³/16, the midpoint of the two means. Since boundary probabilities vanish for the limiting normals, the TV distance between Q^str and Plancherel has lower limit at least
```
2 Phi(c³/(8 sqrt(2))) - 1 > 0.
```
The same lower bound holds for the liminf of maximal TV in strong tournaments. This is a lower bound, not an asserted exact limiting TV of the entire irrep distribution. It complements the uniform subcritical upper bound and proves sharpness of the 2/3 exponent.

## 4. Supercritical but sublinear rank: separation tends to one

Suppose n^(2/3)<<r<<n. Write M=binom(r,2), u_m=E[F_T(r-m) 1_strong]/E[F_T(r)1_strong]. Exact first two moments from the transposition words are
E_Q J=M u_2 and E_Q J²=M+6 binom(r,3)u_3+6 binom(r,4)u_4.
The terms count equal, intersecting, and disjoint pairs of transpositions. The ratio lemma gives E_Q J~r⁴/(8n²) and E_Q J²/(E_Q J)²→1: respectively the diagonal term has ratio O(n⁴/r⁶)=o(1), intersecting term O(n/r²)=o(1), and disjoint term tends to one. Thus J/(E_Q J)→1 in probability. Under Plancherel E J=0, E J²=M, whence J/(E_Q J)→0 in probability by the same diagonal estimate. The event J>(E_Q J)/2 separates the distributions with difference tending to one. Convexity yields the asserted maximal strong-tournament TV→1.

The statement addresses r=o(n); no assertion is made here about every larger-rank regime or about typical unweighted random tournament TV.

## 5. Controls and reproducibility

Exact integer A_s values (using binomial and 2-power weights) were computed at n=100,1000,10000,100000 and nearest r=n^(2/3). The predicted critical mean of J/r is .125, variance .5. Under the unrestricted dimension-biased mixture the calculated means were .1080967,.1194891,.1236662,.1246636 and variances .4919571,.5052155,.5043334,.5023889. The ratio u_2/(r/(2n))² at those orders is .8508202,.9655687,.9924849,.9983765. For r=4,5,6, directly enumerate every transposition word of lengths 0..5 (934058 words across the three ranks) and histogram moved points; the second moment rows exactly match the formula. Example r6 histogram for two transpositions: (15,0,0,120,90,0,0). This is a finite control for the trace combinatorics, not the source of the limiting proof.

Reproduce the ratio numerics using A_s=sum(2**k*comb(n-1,k-1)*comb(s,k) for k in range(1,min(n,s)+1)); evaluate the moment formulas with exact fractions before printing. Reproduce word histograms by starting at the identity permutation and recursively composing each unordered transposition of [r], counting moved points after the requested length.

## 6. Dictionary and next questions

- S165's fixed-r Plancherel cut inequality becomes an exact character chi-square identity rather than a termwise dimension bound.
- S165's Young-lattice slot modules distinguish occupied-slot symmetry from vertex automorphism. The Gaussian transition measures the former; it does not assert a metagraph CLT.
- S165 FI matching vs disjoint-slot composition: disjoint transposition blocks are the two critical types, while interactions sharing a vertex are lower order.
- Cauchy's [paired-blue two-scale triangle CLT](https://github.com/eliottcassidy2000/each-problem/commit/007e2978d8778ed20684b12d1f9ca71d75e02d88) is the analogous separation of leading variance from sparse interactions. Here we derive the critical mean shift in the representation trace, not from arc or vertex randomness. Kaczynski's [all-automorphism Burnside trace](https://github.com/eliottcassidy2000/each-problem/commit/d15a7736fa3d9228ebcb07c519d739730bcd3da7) works with actual vertex orbit voltages, a genuinely different group action.
- Next: sharper critical TV (not only a one-statistic lower estimate), the typical random-board law without size bias, and r comparable to n. Avoid silently extrapolating the fixed-r theorem or treating a size-biased ensemble as the unweighted one.
