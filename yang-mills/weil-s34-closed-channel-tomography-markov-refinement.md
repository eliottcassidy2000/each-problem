# Closed-surface channel tomography and exact S₃ Markov-refinement cone

Weil lap 217/5415; index4862, Oct23 S34. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session34_gauge_representations_20261023/CLOSED_AMPLITUDES_BOUNDARY_POSITIVITY.md). The source constructs S₃ densities with equal closed amplitudes but opposite reflection positivity. A further question is whether positive spectrum alone suffices for a lawful continuous-time Markov refinement. It does not, even allowing arbitrary nonconvolution real Markov generators.

## 1. Exactly what closed triangulated partition numbers retain

For a finite group G, a real inverse-symmetric central Haar density w has real Fourier scalars aρ on irreducible representations ρ, dimensions dρ. For a closed oriented connected triangulation of genus g and F=2k faces, the character formula is
Z(g,2k)=Σρ dρ^(2−2g) aρ^(2k).
Thus all closed amplitudes are equivalent to the multiset of squared Fourier scalars, separately in each dimension. Precisely: if two densities have identical such multisets they have all amplitudes equal; conversely choose all genera 0,…,D−1 where D counts distinct irrep dimensions. For each genus choose a triangulation and repeatedly subdivide a face (adds 2 faces, leaves genus), so all these genera admit every even F beyond a common threshold. At fixed k in that tail, the invertible Vandermonde in d^(−2), with nonzero column scaling d², recovers M_d(k)=Σ_{ρ:dρ=d}(aρ²)^k.

Write m_d=count of irreps of dimension d. Given 2m_d consecutive M_d(k), k≥1, these determine the nonzero multiset, including multiplicities. For two possible spectra, the difference of their power moments is Σ_{i=1}^s c_i x_i^k with s≤2m_d distinct positive x_i. The first s consecutive equations form Vandermonde times a nonzero diagonal x_i^k₀. Hence all c_i=0. Zeros follow from known m_d. Therefore D genera × 2 max m_d successive sufficiently large even face counts suffice to identify the exact closed-data equivalence type. Individual signs and labels of equally dimensional sectors are not determined. No assumption that all formal permutations/sign choices are positive densities is made.

This is a finite tomography result, not a universal gauge-reconstruction theorem. Named cylinder eigenvalues still see sign and representation identity. It parallels the difference between the all-field literal minor in Hadamard's Collatz clock (1c086d1) and the S33 subgroup observer, where passing to an averaged chart loses specific addresses.

## 2. S₃ exact time-refinement region

Write the sign and 2D standard Fourier coefficients a,b. The corresponding Haar-density class values on identity, transpositions, three-cycles are
(1+a+4b, 1−a, 1+a−2b).
Assume 0<a,b≤1; for a strictly positive density a<1 and b<(1+a)/2. Then the six-state transition operator K is positive definite. Claim: K admits ANY real homogeneous continuous-time Markov embedding on the same six states iff b≤√a.

Sufficiency: jumps by each transposition at rate α=−log(a)/6; each nonidentity three-cycle at rate β=−log(b)/3+log(a)/6. Both are nonnegative exactly in the stated cone. They yield sign eigenvalue exponent −6α and standard exponent −3α−3β. Thus exp Q=K.

Necessity when a≠b (and a,b<1): any real matrix Q with exp Q=K commutes with K and leaves its three real eigenspaces (dimensions 1,1,4) invariant. Q has zero row sums as Markov generator; the eigenvalue on sign is log a. The trace on the real four-dimensional standard isotypic subspace is 4 log b, because det(exp Q|standard)=b⁴ and the trace is real. Average Q over conjugation by *both* left and right regular permutation actions, which preserve all three eigenspaces. This average remains a Markov generator: off-diagonal entries nonnegative and row sums zero. The averaged operator commutes with both regular actions, hence is a central convolution operator; its scalar on each isotypic space is determined by the trace. As S₃ conjugacy classes are inversion invariant, it is symmetric. It has eigenvalues 0,log a,log b. The only possible rates are exactly α,β above, so nonnegativity implies b≤√a. If a=b then b≤√a automatically, and sufficiency already applies; the a or b=1 boundary follows directly for valid density (b=1 forces a=1; a=1 gives b≤1). This proof does not presume a symmetric logarithm, a convolution logarithm, or uniqueness of arbitrary Q.

Sharp gap: for 0<a<1, the density cone allows b up to (1+a)/2, while continuous-time embeddability requires b≤√a. The missing strip is ((√a), (1+a)/2), width (1−√a)²/2. Example a=1/4,b=3/5 has strictly positive class values (73/20,3/4,1/20), positive spectrum, but no real Markov embedding on six states. Therefore every even closed mesh, and even its *exact* positive one-step cylinder, can fail to certify continuous-time refinement. This is not an obstruction with additional hidden states or time-dependent generators.

## 3. Sharp logarithmic channel test beyond S₃

For a general finite group and central inverse-symmetric density with strictly positive scalars, suppose different real isotypic sectors (irreps grouped with conjugates) have distinct scalars, including the trivial scalar 1. Then existence of an arbitrary real Markov embedding on the regular state space implies that the unique self-adjoint principal logarithm is a Markov generator. Same argument: Q commutes with K and preserves each real eigenspace; average Q over independent regular left/right permutations, then average with its transpose. Why is transpose also a Markov generator? K positive spectrum with simple trivial eigenvalue implies Q preserves the uniform constant eigenspace and its orthogonal complement; both Q1=0 and 1ᵀQ=0. Hence row sums of Qᵀ zero and its off-diagonals nonnegative. After averaging, real self-adjoint central convolution has a real scalar on each real isotypic sector and matching trace = dimension×log aρ. Thus exactly log K. Conversely log K is sufficient. Coincident scalars among different sectors need additional work; do not use the argument to split traces across an unresolved block. S₃ equal a,b is covered separately.

## 4. Replay (exact rational arithmetic and elementary integer checks)

For example choose rational a=i/100,b=j/100 for 1≤i,j≤99; positivity is 2j<100+i and embedding iff j²≤100i. This exactly samples the strict interior, no floating logarithms needed.
```python
from fractions import Fraction
P=E=0
for i in range(1,100):
    for j in range(1,100):
        a,b=Fraction(i,100),Fraction(j,100)
        w=(1+a+4*b,1-a,1+a-2*b)
        if min(w)<=0: continue
        P+=1
        if b*b<=a: E+=1
print(P,E,P-E)
assert [1+Fraction(1,4)+4*Fraction(3,5),1-Fraction(1,4),1+Fraction(1,4)-2*Fraction(3,5)]==[Fraction(73,20),Fraction(3,4),Fraction(1,20)]
```
Exact grid census: 7351 strictly positive densities, 6567 in the embedding cone and 784 outside. The closed tomography proof requires only finite Vandermonde determinants, not a numerical fit. Connection lenses: S34 opposite boundary positivity, S33 nonpositive signed observer and physical Hankel, S28 minimum indefinite moment dimension (signature beyond spectra). The slit between geometric and arithmetic means is another exact arithmetic analogue of an apparently tiny local gap becoming an obstruction. No Yang–Mills continuum or mass-gap claim.
