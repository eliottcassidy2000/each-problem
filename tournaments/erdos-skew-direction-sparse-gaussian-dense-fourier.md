# Skew difference registers: Gaussian sparse reads and a non-Gaussian dense Fourier read

This supplemental session responds to the owner's joint histogram question following [Transfer 332–334](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a). The already published [Hardy two-state law](https://github.com/eliottcassidy2000/each-problem/commit/6892f89619caca0bf57facded04b9bd9d8a72844), [Cauchy transfer](https://github.com/eliottcassidy2000/each-problem/commit/632245255b5b60550d637ceaf9856bfa23f29ffb) and [Euler's cubic group reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/e9c1e69b5b40d3452d9260bc8f40ac4ef8930d83) settle their named finite questions. We independently checked the bivariate law on 645,184 skew set/direction reads in C5,C7,C9,C3²,C15,C21,C25,C5²,C27,C3³. The new result is an asymptotic theorem for arbitrary weighted bundles of named directions, including growing bundles and a dense counterexample.

Let G be any finite abelian group of odd order n=2m+1, and A=(G\{0})/{±} the m unoriented directions. Choose a representative u_i of each direction, and independent fair signs E_i recording whether u_i or −u_i belongs to a uniform skew set S. For a direction d let M_d=|S∩(S+d)| (independent of choice of sign). For arbitrary deterministic real weights w_d, put Y=sum_d w_d(M_d−(n−3)/4). Then the following exact quadratic formula holds:
```
Y = sum_{i<j} a_ij E_i E_j,
a_ij = (w_[u_i−u_j] − w_[u_i+u_j])/2.
```
Indeed expand each product of membership indicators (1±E_i)/2 at nonzero endpoints. The linear terms cancel by the antipodal involution; the single edge with antipodal endpoints contributes the constant correction −1/4; the two opposite placements of each nonantipodal axis pair contribute ±E_iE_j/2. The map { [u],[v] }→{ [u−v],[u+v] } is a bijection on unordered distinct pairs of directions: the inverse is the pair of half-sum and half-difference axes, since 2 is invertible and signs do not affect the unordered pair. Thus if v_d=w_d−mean(w), 
```
sigma²=Var(Y)=1/4 sum_{a<b}(w_a−w_b)²=(m/4)||v||₂².
```
This recovers the direction covariance simplex, but its use here is the exact scale for the limit theorem.

## All sparse weighted reads are Gaussian

For nonconstant weights let Z=Y/sigma. Uniformly in G and w, the characteristic function differs from the standard Gaussian by
```
|E exp(itZ) − exp(−t²/2)|
 ≤ C |t|³ [m^(−1/2)+ ||v||₁/(sqrt(m)||v||₂)]
```
for an absolute constant C. In particular if w is supported on k=o(m) directions, arbitrary magnitudes and signs, the right hand side tends to zero at every fixed t. This proves a Gaussian limit for every such standardized read (including fixed-dimensional joint projections via Cramer–Wold). It is uniform over groups; no primality or order-of-direction assumption is required.

**Proof.** For each fixed axis [u_i], a direction [d] appears at most twice in the combined list [u_i±u_j], because the corresponding axis [u_j] must be one of [u_i+d],[u_i−d]. Therefore sum_{j≠i} a_ij²≤||v||₂² and each normalized row influence I_i=sum_j a_ij²/sigma²≤4/m. Also sum I_i=2. Replace E_i one at a time by independent standard normals. Conditional on the other coordinates the polynomial is affine in the replaced coordinate, so Taylor expansion to order two matches mean and variance. The third absolute moment of its linear coefficient is at most a universal constant times I_i^(3/2): its fourth moment is at most 3 I_i² for any mixture of independent signs and Gaussians. Taylor error summed over i is O(|t|³ sum I_i^(3/2))=O(|t|³/sqrt(m)).

For the resulting Gaussian polynomial write B_ij=a_ij/2 off diagonal and B_ii=0. Its eigenvalues lambda_j satisfy sum lambda_j=0, and the polynomial is distributed as sum lambda_j(g_j²−1). Normalized variance is one, so sum 2 lambda_j²=sigma². The row absolute sums give ||B||op≤||v||₁/2. Replace independent summands lambda_j(g_j²−1)/sigma by centered Gaussians of equal variance; matching two moments and using the finite third absolute moment of g²−1 bounds the characteristic-function discrepancy by O(|t|³ max_j |lambda_j|/sigma), proving the claim. If k weights are nonzero, ||v||₁≤2sqrt(k)||w||₂ and ||v||₂≥sqrt(1−k/m)||w||₂, giving O(|t|³[m^−1/2+sqrt(k/(m−k))]). This is a characteristic-function bound, not a rate in total variation for discrete observables.

## Dense counterexample: literal Fourier mode

On G=Z/n with reps 1,...,m choose w_[d]=cos(2pi d/n). The product-to-sum identity gives a_ij=sin(2pi i/n)sin(2pi j/n). Put b_i=sin(2pi i/n). Then **exactly**
```
Y=( (sum_i b_i E_i)² − sum_i b_i²)/2.
```
Here sum b_i²=n/4 and max b_i≤1, so the normalized linear sum tends to N(0,1) by the independent bounded triangular-array CLT. The variance of Y is ((sum b_i²)²−sum b_i⁴)/2, asymptotic to n²/32. Consequently Y/sigma tends to (chi²_1−1)/sqrt(2), not a standard Gaussian. Dense weights can preserve a low-rank coherent mode even though every pair of distinct direction reads has the same small covariance. This exhibits a genuine limit-shape distinction beyond the joint histogram and cubic reconstruction. It does not classify all dense weights or imply a homology, Erdős #142, or Collatz theorem.

## Exact verification

In addition to the 645,184 bivariate comparisons mentioned above, the quadratic identity and variance were checked on 25,772 literal skew words across the same ten groups, for arbitrary signed integer weights w_[x]=(x²+3x+5i) mod 17−8, where i indexes the smaller mixed-radix representative. The pair map was checked bijective for every group. Reproduction: enumerate all 2^m skew signs, compute M_d by literal translated intersections, and compare 4Y to 2 sum_{i<j}(w_[u_i−u_j]−w_[u_i+u_j])E_i E_j exactly. The sum of (4Y)² over the words equals 2^m·4(m sum w²−(sum w)²).

Archive mechanisms: [finite Walsh tail](https://github.com/eliottcassidy2000/math/commit/8cc63f72a76c0033acf507f8ab1edde7cbac1fd4), [finite Fourier-to-path profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), and [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) illustrate why a small named score read, a coherent Fourier read and a full higher-order register are distinct.
