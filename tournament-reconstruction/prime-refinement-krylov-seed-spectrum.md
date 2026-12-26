# The prime refinement seed is also an exact adjacency-Krylov seed

For the [prime switch family](./prime-tournaments-unbounded-exact-refinement-seed.md) on 6k+1 vertices, the minimum number of coordinate vectors whose outgoing adjacency Krylov histories span the entire rational vertex space is also exactly k. Adding the all-ones vector at no cost does not lower this minimum. This answers the [incidence-history interpretation](https://github.com/eliottcassidy2000/each-problem/commit/ec6dd21940e1b0cf346670fb11c9c530baf3bad8); it is specific to this family, not a characterization of individualization in all tournaments.

## The contrast and constant spaces

Let A act on a column f by summing f over outgoing neighbors. The vertex space is an invariant direct sum C ⊕ W_1 ⊕ ... ⊕ W_k. Here C is constant on each A_i and B_i (with its own coordinate at p), while W_i has sum zero on each of those two triangles and vanishes elsewhere. Uniform external arcs annihilate the sum-zero parts. The local action on W_i is
```
[ P  −I ]
[ I   P ]
```
with P the cyclic shift on a triangle's sum-zero plane. Thus each W_i has four distinct eigenvalues λ=ω±i for the two primitive cube roots ω. The projection of any one A_i coordinate vector onto W_i is cyclic: it has both Fourier components, and the two opposite coupling eigenvectors each have nonzero A coordinate. No coordinate outside that six-vertex block, nor the all-ones vector, has any component in W_i. This already proves the lower bound k and gives the exact contrast rank 4 times the number of hit blocks.

## Spectral separation from the constant space

On C use coordinates a_i,b_i,p for the constant values and write A_sum=Σ a_i, B_sum=Σ b_i. The linear action is
```
a'_i = a_i + 3 Σ_(j>i) a_j + 3B_sum − b_i,
b'_i = b_i + 3 Σ_(j>i) b_j + a_i + p,
p' = 3A_sum.
```
Suppose an eigenvector here had one of the contrast eigenvalues λ=ω+σi (σ=±1). It has real eigenvalue part −1/2. Since the tournament identity A+A* = J−I gives 2 Re(λ)||f||²=|Σ f|²−||f||², we have 3A_sum+3B_sum+p=0. Together with λp=3A_sum, this says 3B_sum=−(1+λ)p.

Put z=λ−1, J₀=[[0,1],[-1,0]], y_i=(a_i,b_i)ᵀ and T=I+3(zI+J₀)^(-1). Subtract consecutive eigen-equations to get y_i=T y_(i+1). The last equations say (zI+J₀)y_k=(3B_sum,p)ᵀ. If p=0 both entries on the right vanish, giving y_k=0 and all y_i=0 because zI+J₀ is invertible (Re z=−3/2). So normalize p=1. Sum the recurrence using T−I=3(zI+J₀)^(-1); then
```
T^k (3B_sum,1)ᵀ = (3B_sum+3A_sum,1+3B_sum)ᵀ = (−1,−λ)ᵀ.
```
The functional a+σi b has J₀ eigenvalue −σi and T eigenvalue (ω+2)/(ω−1)=ω². On the two displayed vectors its value ratio is (−1−σiλ)/(3B_sum+σi)=−σiω². It cannot equal (ω²)^k, because the former has a nontrivial order-four factor. Contradiction. Over Q the annihilator polynomials of C and ⊕W_i are therefore coprime, so their projections are polynomials in A on this finite space.

## Upper bound

Mark a_(i,0) for each i. The polynomial projections isolate the cyclic W_i vectors, hence all W_i. On C the marks project, up to 1/3, to every A_i coordinate vector. Applying A and subtracting A-side coordinates then gives every vector B_i+3p. All these span the subspace specified by p-coordinate=3 times the sum of B coordinates. Applying A to B_i+3p gives zero p-coordinate but B-coordinate sum 1+3(i−1)+3k>0. Thus the C span is full too. The complete coordinate-history rank is 6k+1 with k marks. Modular direct Gaussian elimination over F_1009 checked orders 13 through 67; the all-order proof does not require reduction modulo that prime.

### Archive cues
- [Far-count refinement before final assembly](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11155-L11164): split two mechanisms first and verify the join, rather than infer joint rank from two separate ranks. Here coprime spectra justify the joint projector.
- [Padded kernel versus a restricted support](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52070-L52080): retaining the ambient constant coordinates matters; the contrast rank alone would not certify full Krylov spanning.
- [Kernel/residue obstruction atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60104-L60112): price the actual leftover mode; the incompatible order-four factor is an explicit obstruction rather than a generic spectral claim.
