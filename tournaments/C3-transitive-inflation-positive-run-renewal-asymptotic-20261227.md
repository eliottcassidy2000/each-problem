# C3 transitive inflation: all-size positive run formula and Gaussian saddle

Credit [Weil's bounded cycle packing reentry compiler](https://github.com/eliottcassidy2000/each-problem/commit/32834a16057e44245aa05777e01fda8680ad7506). The direct run observer, already suggested by the [old transitive-module Stirling inventory](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/session287_padic_cores_20261112/SYNTHESIS.md), yields a positive all-size formula and a new asymptotic beyond bounded packing.

Write f_m(r)=r! S(m,r), zero if r>m. Every Hamilton path in a transitive inflation of a tournament template compresses uniquely to a directed walk through successive distinct template vertices, each block assigned an ordered partition into its number of runs. Each run is increasing in the transitive order, and uniform interblock contact makes every such assignment legal. Thus the exact formula for arbitrary template is the sum over all template directed walks which visit every vertex, weighted by product f_m(r). Equivalently the multivariate exponential generating function for nonempty paths (allowing empty blocks and then extracting all-positive size coefficients) is 1^T D(I-A D)^(-1)1, where A is directed adjacency and D=diag(e^{x_i}-1). This positive finite coefficient extraction needs no packing assumption.

For C3, a run word must follow cyclic order. With u_i=e^{x_i}-1 and U=u_1u_2u_3, the all-three-block path EGF is
U [3+u_1+u_2+u_3+u_1u_2+u_2u_3+u_3u_1]/(1-U).
In particular for all positive sizes m_1,m_2,m_3,
H = sum_{r>=1} [3 product_i f_{m_i}(r) + sum_i f_{m_i}(r+1) product_{j≠i} f_{m_j}(r) + sum_{i<j} f_{m_i}(r+1) f_{m_j}(r+1) f_{m_k}(r)].
The finite run counts obey either all equal, one raised by one, or two raised by one. At equal size2 the r=1 contributions are 3+6+12 and r=2 contributes24, total45, agreeing with Weil. The old min-size<=2 formula is a truncation of the same count.

## Balanced equal-size limit, and diffusive imbalance

Let t=ln 2, μ=2t, σ²=2t(1-t)>0. Define X with P(X=j)=t^j/j!, j>=1 (sums to one). Its mean and variance are μ,σ². The run coefficient satisfies
f_m(r)/(m! t^{-m})=P(X_1+...+X_r=m)=p_r(m).
For m_i=m+δ_i sqrt(m)+o(sqrt(m)), with fixed real δ_i, let δbar=(δ_1+δ_2+δ_3)/3. Then
H(C3[TT_{m_1},TT_{m_2},TT_{m_3}]) ~ [3 sqrt(3)/(2π σ² m)] (prod_i m_i!) t^{-sum m_i} exp[-μ/(2 σ²) sum_i (δ_i-δbar)^2].
At exact balance the prefactor constant is 1.944090325066725... . The penalty at diffusive imbalance records actual named block sizes; it is not a statement about arbitrary tournaments.

Proof. Write r=m/μ+z sqrt(m). The span-one local CLT, uniformly on bounded z, gives
p_{r+e}(m_i) ~ sqrt(μ/(2π σ² m)) exp[-μ(δ_i-μz)^2/(2σ²)]
for e=0,1. Summing over r is a Riemann sum at mesh m^-1/2. Each of the nine cyclic start/end type terms has the same leading sum, namely (2π σ² sqrt(3) m)^-1 exp[-μ sum(δ_i-δbar)^2/(2σ²)]. For tails, every p_r(m_i) has a uniform Gaussian upper bound C m^-1/2 exp[-c(r-m_i/μ)^2/m] while r is in a fixed central linear range: exponentially tilt the iid law to its required mean and bound its maximal atom by C/sqrt(r) via characteristic function (analytic mgf and uniformly positive span-one mass on 1,2 over compact tilts). Outside that linear range the elementary Chernoff bound is exp(-cm); r<=max m_i. Hence the contribution outside |z|<=M goes to zero relative to 1/m as M→∞. Integrating the product of Gaussians (complete square about δbar/μ) yields the claimed factor. All nine types consequently have limiting probability 1/9 under a uniform Hamilton path. The common minimum run count satisfies
(r-m/μ)/sqrt(m) ⇒ Normal(δbar/μ, σ²/(3μ³)).
This is a genuine run-clock CLT for a family with unbounded triangle packing.

Numerical check at equal m via stable recurrence p_r(m)=t r/m [p_r(m-1)+p_(r-1)(m-1)]:
m=2,10,20,50,100,200 gives normalized m H t^(3m)/(m!)³ = 1.247686,1.735629,1.833519,1.898198,1.920854,1.932398. It converges toward 1.944090, with the expected finite-size correction. No restriction to min block≤2.

Archive lenses: [return segment symmetry](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/00-navigation/S188.md) retains run permutations; [factorial floor](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/chanpak_factorial_floor_20261118/README.md) identifies the slot profile; [coast language entropy](https://github.com/eliottcassidy2000/math/commit/42aae93ff73d3df000d972123bb689e5d9921935) similarly uses true renewal blocks before counting. The new Gaussian constant prices three synchronized renewal counts, not a proof of the unrestricted Chan–Pak spectrum.
