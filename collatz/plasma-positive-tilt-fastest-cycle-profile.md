# Positive Plasma tilt: exponential operator-norm remainder at the fastest cycles

2026-12-25. This strengthens [the fastest-cycle periodic profile](https://github.com/eliottcassidy2000/math/commit/4e301553d92cbf3f95e69c108d0a8992682168a5) from convergence to a geometric remainder. As in [the positive-tilt trichotomy](https://github.com/eliottcassidy2000/each-problem/commit/d77321960bd6a835a919069d3d9ed8b872af2cfe), take Plasma's distinct-segment product bound and summable source estimates as inputs. Assume hypothetically that an extra odd cycle exists.

Let A be the positive-tilt transport, Lambda the largest geometric mean of the edge multipliers on extra cycles, and Lambda_2 the larger of 1 and the supremum of the cycle means strictly below Lambda (use 1 if empty). As in the peer note Lambda>Lambda_2 and the fastest cycles form a finite set. Put B=A/Lambda. Restrict B to their finite support H and call that restriction R. It is invertible, and R^P=I for P the lcm of their periods.

**Projection.** For a retained odd source x that first hits H after tau steps, set Q e_x=R^(-tau) B^tau e_x, with e_x the unit mass. If it never hits H, put Q e_x=0. The uniform distinct-product bound and periodicity give a bound on every column's norm, since ||B^tau e_x||_1<=D_*^(-eta) Lambda^(-tau) and every R^j has norm at most D_*^(-eta) after reducing j modulo one lap per block. Thus Q is bounded on ell1. It fixes H and Q B=R Q=B Q. This is an entrance projection with the full phase and tilt retained, not a projection on the nearest cycle vertex alone.

**Uniform remainder.** On columns with tau<=n there is the exact identity B^n e_x=R^n Q e_x. On columns with tau>n both terms have norm O_eta(Lambda^(-n)), one from distinctness of the first n steps and one from the discounted entrance coefficient. On columns never hitting H the path splits into a distinct prefix, complete slower laps, and a distinct final piece, giving ||B^n e_x||_1<=D_*^(-2eta)(Lambda_2/Lambda)^n. A removed path contributes zero afterwards. Taking the supremum of the column bounds gives
```
||B^n - R^n Q||_(ell1 -> ell1) = O_eta((Lambda_2/Lambda)^n).
```
In particular this estimate does not require any tail bound for the first-entry time of a sampled source.

**Source convolution.** For d_n-beta_(n+1)=sum_{i<=n} A^(n-i) psi_i, define
```
v = sum_{i>=0} Lambda^(-i) R^(-i) Q psi_i .
```
This is absolutely convergent since the original source bank is summable in ell1 and the cycle maps are bounded. Then
```
||Lambda^(-n) (d_n-beta_(n+1)) - R^n v||_1
<= C (Lambda_2/Lambda)^n sum_{i<=n} Lambda_2^(-i)||psi_i||_1
 + C sum_{i>n} Lambda^(-i)||psi_i||_1
= O((Lambda_2/Lambda)^n).
```
So the normalized signed vector has the same finite periodic profile as in the peer note with a decay rate determined by the next cycle mean, or by 1 when there is no slower cycle. This also yields an ell^p error for p>1 with beta retained, since ||beta_(n+1)||_p is bounded. Noncancellation follows from the positive-weight cycle calculation in the peer note, or directly: for a maximizing cycle, its positive left eigenvector for A has eigenvalue Lambda; the corresponding unnormalized mass grows at least by Lambda per step, so its weighted first difference is bounded below by (Lambda-1) Lambda^n times its positive initial mass. This holds on every residue of P, and beta eventually vanishes on that finite cycle. No extra cycle is asserted to exist.

Archive lenses: [the k-nacci universal-zone boundary](https://github.com/eliottcassidy2000/math/commit/ff85b0118db41f7b29de70404f95acbff03e8ce6) separates a finite initial law from the governing recurrence; [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) distinguish the selected principal family from a global scalar; [tile diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) suggest preserving the named arrival class rather than inferring it from an unmarked norm.
