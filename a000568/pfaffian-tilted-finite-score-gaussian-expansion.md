# Finite score marginals under Pfaffian-square tilt

For a uniform labelled tournament on even n, let S be its skew sign matrix and s_i=sum_j S_ij. Reweight by D=Pf(S)^2/(n-1)!!. Fix k named sites independently of n. Let M_D(t) be the tilted mgf of their scores divided by sqrt(n), and M_0(t) the uniform mgf. Then locally uniformly for bounded real or complex t,

    M_D(t)/M_0(t) = 1 - n^-2 sum_(i<j<=k) t_i^2 t_j^2 + O_(k,t)(n^-3).

In particular the k scores jointly converge under both ensembles to k independent unit Gaussians, but their first explicit determinant-tilt correction is negative. This is a finite-marginal theorem, not a Gaussian theorem for the global sum of score squares or the entire Hamilton count.

## Exact identity and proof

Set x_i=t_i/sqrt(n) on named sites and zero elsewhere. The uniform mgf is product_(i<j) cosh(x_i-x_j), since the signs are independent. Relative to this product, centering by the exponential factor makes the oriented means tanh(x_i-x_j). Use the [exact alternating-cycle Walsh expansion of Pfaffian square](https://github.com/eliottcassidy2000/each-problem/commit/57105c72783d0261b70983afabd54066d5ee4f63). Hence an exact finite expression for the mgf ratio sums over vertex-disjoint undirected even cycles F (including the empty pack):
```
(-2)^c (n-v-1)!!/(n-1)!! * product_(oriented edges i->j in F) tanh(x_i-x_j),
```
where c is the number of cycles and v their total vertex count. The product does not depend on choice of traversal direction. Cycles with any edge between unnamed sites give zero, so the number of unnamed vertices in F is at most v/2 and v<=2k. For fixed k the ratio of double factorials is O(n^(-v/2)), each product is O(n^(-v/2)), and there are O(n^(v/2)) eligible packs at any v. Every v>=6 contributes O(n^-3).

At v=4, cycles with three or four named vertices also total O(n^-3). The remaining cycles have alternating names i,j with two distinct exterior sites a,b. Each choice of two exterior sites gives one unoriented cycle. It contributes -2/[(n-1)(n-3)] times tanh(t_i/sqrt(n))^2*tanh(t_j/sqrt(n))^2. Summing over exterior pairs produces the displayed expansion. The ordinary mgf tends to exp(sum t_i^2/2): the n-k outside incident edges per name dominate the finite internal star overlaps. This establishes the tilted limit by moment generating functions (or characteristic functions).

For k=1 this argument actually shows equality of the entire marginal law at every even n; for k=2 the exact finite formula contains only the single four-cycle family. This sharpens the finite joint score comparison without taking k growing with n.
