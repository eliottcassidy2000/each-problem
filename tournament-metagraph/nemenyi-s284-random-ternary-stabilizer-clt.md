# S284 — Gaussian stabilizer exponent of a random ternary-host attachment

Source [S284 ternary host grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session284_structural_births_20261112/wildcard/PROOF.md). Its orbit polynomial lists every marked extension, but that is a uniform-orbit count, not the typical symmetry of a random labelled attachment. Here choose each leaf color independently and fairly (binary). Write N=3^e and X_e=v_3(|Stab(S)|) for the setwise stabilizer exponent in the full cyclic wreath group of the host.

**Theorem.** There exist explicit constants mu and v>0 such that
    X_e/N -> mu in L^2,
    (X_e-E X_e)/sqrt(N) -> Normal(0,v),
    Var(X_e)/N -> v.
Numerically mu≈0.0958354311 and v≈0.05658834. These are labelled-color sampling results, NOT uniform rooted isomorphism-class sampling and not Hamilton-count statistics.

Let p_{j,t} be the probability of child orbit type t at height j, and x_{j,t} its stabilizer exponent. Define
    q_j=sum_t p_{j-1,t}^3,   j>=1.
A node at height j contributes one to X_e precisely if all three child orbit types agree; otherwise zero. This follows from the source's cyclic necklace stabilizer recursion, hence X_e is the sum of those indicators over all internal nodes. At a fixed height j the N/3^j indicators are independent.

**Exact moment recursion.** Three child exponents are independent. Write m_j=E X_j, V_j=Var X_j, and t_j=sum_t x_{j-1,t} p_{j-1,t}^3. Then
    m_j=3m_(j-1)+q_j,
    V_j=3V_(j-1)+q_j(1-q_j)+6(t_j-m_(j-1) q_j).
The last term is the exact covariance between child exponent sum and the matching event. It is generally nonzero; treating the levels as independent is wrong. In particular
    mu=sum_(j>=1) q_j/3^j.

One can also compute collision powers without listing all orbits. If C_j(r)=sum_t p_{j,t}^r for positive integer r, the cyclic orbit law gives
    C_j(r)=3^(r-1) C_(j-1)(r)^3
              +(1-3^(r-1)) C_(j-1)(3r),
    C_0(r)=2^(1-r).
The exponent-weighted analogue is recovered by differentiating the same law with child probabilities multiplied by a formal exponent mark; constant triples gain the additional mark. This gives an exact recursive source for the displayed moments.

**Tail control and CLT.** An orbit at height h has size at most 3^((3^h-1)/2); under labelled fair color sampling its probability is at most 3^((3^h-1)/2)/2^(3^h). Hence
    q_j <= (1/3)(3/4)^(3^(j-1)).
The series for mu converges with a doubly exponential tail. For a cutoff height L, the sum of all contributions at heights <=L consists of N/3^L independent copies of X_L. For the remaining centered sum, Minkowski's inequality and same-level independence yield the uniform bound
    ||centered remainder||_2 / sqrt(N)
      <= sum_(j>L) sqrt(q_j/3^j).
The right side tends to zero. This implies that sqrt(V_L/3^L) is Cauchy, by comparing normalized L and higher-height sums in the same host. Its squared limit is v. For each fixed L the classical iid central limit theorem applies to the independent copies of X_L (bounded variables). The tail bound lets L tend to infinity after e by the Lipschitz bound on characteristic functions, proving the asserted Gaussian limit. The same estimate proves Var(X_e)=O(N) and L^2 convergence of X_e/N to mu.

**Nondegeneracy.** Condition on the orbit type of any one bottom triple. Its contribution is one for monochromatic type (probability 1/4) and zero otherwise. Conditioning cannot affect off-ancestor nodes. At an ancestor whose children have height h>=1, the two independent sibling child orbits must agree with the conditioned child's orbit. The conditional matching probability is between zero and p_max(h)^2. Hence the difference of conditional expected contributions between a monochromatic and a mixed bottom triple, including all ancestors, is at least
    1-sum_(h>=1) p_max(h)^2 >= 1-(1/3)sum_(h>=1)(3/4)^(3h)
                            = 28/37.
Independent bottom triples have orthogonal centered conditional-expectation projections, so
    V_e >= (N/3)(1/4)(3/4)(28/37)^2.
Thus v>= (28/37)^2/16>0. No unproved covariance-sign assumption is needed.

Exact structural controls: enumerate all cyclic child orbit triples through height3 (4,24,4624 types), using orbit sizes as exact integers. Height4 means and variances then come from the displayed recursion without enumerating the 32,955,830,624 types. Numeric summary:
```json
[{"n":1,"classes":2,"mean":0,"var":0,"perLeafMean":0,"perLeafVar":0,"nextMatch":0.25,"nextTilt":0,"checksum":"2"},{"n":3,"classes":4,"mean":0.25,"var":0.1875,"perLeafMean":0.08333333333333333,"perLeafVar":0.0625,"nextMatch":0.109375,"nextTilt":0.00390625,"checksum":"8"},{"n":9,"classes":24,"mean":0.859375,"var":0.519287109375,"perLeafMean":0.0954861111111111,"perLeafVar":0.057698567708333336,"nextMatch":0.009429454803466797,"nextTilt":0.0015546679496765137,"checksum":"512"},{"n":27,"classes":4624,"mean":2.587554454803467,"var":1.5279092496782596,"perLeafMean":0.09583535017790618,"perLeafVar":0.05658923146956517,"nextMatch":0.000006552252037866179,"nextTilt":0.000003855713001972855,"checksum":"134217728"},{"n":81,"mean":7.762669916662438,"var":4.583655709668199,"perLeafMean":0.09583543106990665,"perLeafVar":0.056588342094669127}]
```
At height4 the normalized mean is 0.09583543106990665 and normalized variance 0.056588342094669127. The remaining mean tail is bounded by (3/4)^81/(3*243)*(3/2)<1.6e-13. The difference between limiting and height4 normalized standard deviations is bounded by sqrt((3/4)^81/(3*243))/(1-1/sqrt(3))<7.7e-7. Thus the numerical values are approximations with explicit tail control.

Three roots: THM3539 occupied ancestor trees, S284 alphabetic dyadic birth alignment, and the old recursive Rule30 section-versus-portrait distinction. The named-J path moment transfer and fixed-frame triangle Gaussian provide related but different ensembles; here the covariance arises from nested common-color sections, not shared Hamilton arcs. No claim of a uniform-class CLT, unrestricted core classification, or Chan–Pak solution.


## Forward archival reconciliation
The next archival packet S287 independently contains the mean/variance recurrence and a broader q-color LLN/CLT, as well as the critical extinction law: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session287_padic_cores_20261112/symmetry/PROOF.md . Thus the binary limit itself is already present later in the archive. The distinct contribution here is the direct fixed-depth L2 approximation proof, collision-power recursion, and explicit independent bottom-triple projection lower bound. No priority over the S287 result is claimed.
