# Gaussian core fracture under sparse independent arc edits

**Status:** all-order asymptotic distribution theorem for bounded-core transitive blowups in the labelled independent-rate arc-flip model. Extends the [S283 exact expectation law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session283_grammar_20261112/metagraph/PROOF.md). Not a uniform isoclass theorem or a Chan–Pak construction.

Take any sequence of tournaments of order n with pair-free core rank b0 bounded by a fixed B, each core vertex inflated by a transitive chain. At time tau/n, tau>0 fixed, flip each arc independently at rate one (Poisson clocks). Let b_n be the random reduced core rank. Then

 [b_n−n(1−exp(−2tau))]/sqrt(n)  =>  N(0,sigma²),
 sigma² = exp(−2tau)+2 exp(−3tau)+(4tau−3)exp(−4tau).

In particular b_n/n converges in probability to the mean limit; indeed the variance of the isolated-pair statistic below is O(n). This separates typical fracture from expectation closure.

## 1. Sparse flip graph approximation

The parity of each arc's clock is independent Bernoulli p=(1−exp(−2tau/n))/2=tau/n+O(n^-2). Let G be the undirected graph of odd-flipped arcs, so G has independent edges. Let F be the original homogeneous-pair graph, the inherited disjoint path forest of the transitive chains, with L=n−b0 edges and maximum degree two. Let I_e=1 if neither endpoint of e is incident to any edge of G, and X=sum_{e in F} I_e.

Each such untouched pair is certainly still homogeneous. If an original pair is still homogeneous but at least one endpoint was touched, either its mutual edge flipped or some exterior vertex had both corresponding edges flipped; this follows because every separator bit must still equal zero. The probability is at most p+(n−2)p²=O(1/n) for each pair. The expected number of such exceptions is O(1).

The source's separator bound e_1<=n+O_B(1), together with formula (3) there, bounds the expected number of newly homogeneous original nonhomogeneous pairs by O(1): with c=2p(1−p), a=1−c, their total expectation is a^(n−2) sum_{d>=1} e_d(c/a)^d=O(1). Therefore

 n−b_n=X+R_n,  R_n>=0, E R_n=O(1).

In particular R_n/sqrt(n) tends to zero in probability. This uses literal pair ownership, not independence of separator counts.

## 2. Exact first two moments of X

Write q=(1−p)^(2n−3), so E X=Lq. For two distinct edges of F, the union consists of three vertices if they meet and four if disjoint. The probability that no flip touches a given k-set is (1−p)^[kn−k(k+1)/2]. Let A=sum over forest components max(length−2,0), the number of unordered meeting edge pairs, and B2=binom(L,2)−A the number of disjoint pairs. (Length is number of vertices.) Then

 Var X = L q(1−q)
  +2A[(1−p)^(3n−6)−q²]
  +2B2[(1−p)^(4n−10)−q²].

Here L=n−O(1), A=n−O(1), 2B2=n²+O(n). The cross covariance for disjoint pairs is q²[(1−p)^(-4)−1], coming from four shared possible flip edges. Divide by n and pass to the limit:

 sigma² = e^(-2tau)(1−e^(-2tau))
        +2(e^(-3tau)−e^(-4tau))+4tau e^(-4tau)>0.

Thus even pair events with disjoint named endpoints retain a nonnegligible *aggregate* correlation. At tau=0 the process is deterministic and the formula vanishes.

## 3. Gaussian convergence by cumulants

Fix r>=2 and an ordered r-tuple of forest edges, with repetitions allowed. Split its positions into c connected overlap components according to shared endpoints. Since F is a union of paths of maximum degree two, the number of such tuples is O_r(n^c): choose one edge per component and extend at most r−1 bounded-distance neighbors.

For a subset J of tuple positions, let U_i(J) be the union of endpoints belonging to overlap component i, and u_i=|U_i(J)|. Distinct components have disjoint physical vertices. The exact mixed moment is

 E product_{j in J} I_{e_j}
 = product_i (1−p)^[nu_i−u_i(u_i+1)/2]
   product_{i<j} (1−p)^(-u_i u_j).

Introduce independent formal variables x_ij replacing (1−p)^(-1)−1 in each pair factor, i.e. use (1+x_ij)^(u_i u_j). For fixed r, the mixed cumulant computed from these moments is a polynomial in the x_ij with degree and coefficients bounded by constants depending only on r (base moments are at most one). On setting all cross-cut variables to zero for a nontrivial partition of the c components, moments factor across the cut, so the cumulant is zero. This is the usual vanishing of mixed cumulants for factorized moment systems, also following directly by taking the coefficient of the mixed variables in a logarithm. Consequently any monomial with nonzero coefficient must connect all c components; its total degree is at least c−1. Substituting x_ij=p/(1−p) gives the bound O_r(p^(c−1)) for each tuple cumulant.

Summing over tuples yields |kappa_r(X)|=O_r(sum_c n^c p^(c−1))=O_r(n). For the centered X/sqrt(n), each cumulant of order r>=3 tends to zero; the second tends to sigma². All moments converge to Gaussian moments by the moment-cumulant identities. The Gaussian is moment-determinate, and bounded second moments give tightness, so Gaussian weak convergence follows.

Finally E X=n exp(−2tau)+O(1), and the remainder R_n is o_p(sqrt(n)); replacing X by b_n reverses sign but leaves the centered Gaussian law unchanged. This proves the claimed distribution, without asserting an asymptotic variance for b_n itself from an L1 remainder.

## 4. Exact controls and archive lenses

30 cut forests at orders2..5, all literal flip subsets, verified the exact two-moment law at p=1/7. The distribution theorem does not rely on finite controls.

- [S254](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S254.md): curvature and derivative alias under count-preserving padding; the four-edge covariance is an analogous second-moment term not visible in the mean.
- [S170](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S170.md): incidence-preserving topology and retained sidecars; the cumulant uses actual overlap components, not just a histogram.
- [S113](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S113.md): first-return phase matters to a quotient; here initially homogeneous versus newly homogeneous pairs have different orders of contribution.
- [Peer Hamilton-path Walsh Gaussian](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38): another tournament fluctuation with a closed leading register. This new register is isolated edge-pairs of a named path forest, not squared scores; the 4tau e^(-4tau) covariance term comes from disjoint original pairs sharing possible noise edges.

Next: condition on an exact number of flips to remove the clock-wide fluctuation; this proof is Poissonized and does not silently transfer the same variance to fixed-edit time.
