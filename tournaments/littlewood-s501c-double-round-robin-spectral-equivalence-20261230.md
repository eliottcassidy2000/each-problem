# S501c: the physical double round robin preserves the entire base adjacency spectral equivalence

Source: [S501c exact session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59199), [reflection](https://github.com/eliottcassidy2000/math/blob/01fac563e006f7f99782b77fa3e14151d5e8b8cf/07-reflections/double-round-robin-vertex-doubling-s501.md). The [preceding actual S501 transfer](https://github.com/eliottcassidy2000/each-problem/commit/f37b40f8d38fcaabec51b6ea42dcba18fc229aba) recovers the effective base A from the physical oriented internal matching. This distinct packet concerns spectra, not the gauge-class count.

Let A be the 0/1 adjacency of any n-vertex tournament, S=A−A^T, J=11^T. Its physically matched double has adjacency D=[[A,J−A],[A^T,A]]. Define p(z)=det(zI−S), q(z)=1^T adj(zI−S)1. Then:

1. D(A), D(B) are adjacency-cospectral **iff** A,B are adjacency-cospectral.
2. Every eigenvalue of D has real part at least −1/2. Exactly 2 deg gcd(p,q) eigenvalues lie on that line, counted with multiplicity, and all of those are semisimple. Equivalently the count is 2(n−dim span{1,S1,...,S^(n−1)1}).
3. If S1=0, the remaining two eigenvalues are (n±√(n²−1)−1)/2. The boundary frequencies encode the entire restriction of S to 1^perp by a reciprocal two-branch transform.

## Proof: two rational ports and spectral inversion

The orthogonal high±low shore transform sends D+I/2 to K=[[J,−I/2],[I/2,S]], since A+A^T=J−I. Its Hermitian part is diag(J,0). Let P(λ)=det(λI−K), and set z=λ+1/(4λ). Schur elimination (first on a dense open set, then by polynomial identity) yields
```
P(λ)=det((λI−S)(λI−J)+I/4)
    = λ^n [(1−n/λ)p(z)+q(z)/(4λ²)].
```
Indeed the first factor without the rank-one term is λ(zI−S); the rank-one subtraction is (λI−S)11^T, and λI−S=(zI−S)−I/(4λ). This identity extends across poles by clearing denominators.

Conversely evaluate the normalized expression at λ and λ'=1/(4λ), giving two equations for the same p(z),q(z). The coefficient matrix has determinant 4λ²−4nλ−1/(4λ²)+n/λ, not identically zero. Therefore the characteristic polynomial of the double determines p,q uniquely (rational equality on an infinite set implies polynomial equality). The base adjacency characteristic polynomial after shift and scale is det(zI−2A−I)=det(zI−S−J)=p(z)−q(z). Because S is skew-symmetric, p and q have opposite parities: p(−z)=(−1)^n p(z), q(−z)=(−1)^(n−1)q(z). Hence the base characteristic polynomial also determines p,q separately. This proves the equivalence without assuming regularity, diagonalizability of D, or simple eigenvalues.

## Proof: exact boundary and semisimplicity

For Kv=λv, v=(x,y), Re λ||v||²=|1^Tx|²≥0. Thus a boundary vector has x perpendicular to 1. If λ=0 the top equation gives y=0, then the bottom gives x=0; impossible. Otherwise top gives y=−2λx and bottom gives Sx=(λ+1/(4λ))x. Conversely every eigenvector Sx=iθx perpendicular to 1 gives exactly two K-eigenvectors with λ=i(θ±√(θ²+1))/2. The two values are distinct, nonzero, and one positive and one negative in imaginary frequency; their product is +1/4. The eigenvector directions from different θ cannot coincide because λ determines θ. On the imaginary axis K*v=−Kv, since the Hermitian part annihilates v. If (K−λI)w=v, then taking inner product with v yields 0=||v||², contradiction. Every boundary eigenvalue is semisimple.

Because S is normal, its distinct eigenspaces are orthogonal. On each eigenspace of multiplicity m, the perpendicular-to-1 part has dimension m if projection of 1 vanishes, m−1 otherwise. The cyclic Krylov dimension is exactly the number of distinct S-eigenvalues with nonzero projection: Vandermonde interpolation separates those projections. The resolvent q/p=Σ ||proj_θ 1||²/(z−iθ) has a simple pole for each such eigenvalue and no other poles, so gcd(p,q) has exactly the stated degree. The total boundary multiplicity of D is twice that number's complementary dimension.

In the regular case 1 spans a reducing eigenspace of S, and K restricted to the two constant directions is [[n,−1/2],[1/2,0]]. This gives the two remaining real eigenvalues after subtracting I/2 (both positive in K, including n=1, when the roots coalesce). The remaining directions have S frequencies transformed as above. Conversely boundary multiplicity 2n−2 forces cyclic dimension one, hence S1 is a scalar multiple of 1, and skew-symmetry forces that scalar to be zero. Thus maximum boundary multiplicity characterizes a regular effective base even though all physical doubles have the same near-regular scores!

## Exact checks

All 1,099 labeled tournaments at orders 1..5 were checked at three distinct rationally convenient spectral arguments, 3,297 exact BigInt determinant equalities. For reproducibility use M=2K, t=2,3,5, H=(t²+1)I−2tS, h=det(H), j=h−det(H−J). The tested identity was
```
t² det(tI−M) = (t²−2nt) h + 2t j.
```
Each determinant was computed by pivoted fraction-free Bareiss elimination; all comparisons passed. The all-order proof above, not this finite check, establishes the identity.

At n=3 the transitive and cyclic base have identical skew p=z³+3z, but q respectively 3z²+1 and 3z²+9: the latter has S1=0, the former has squared score norm 8. Therefore skew-spectrum alone is insufficient to determine the double. Ordinary adjacency spectrum is exactly sufficient, but not necessarily isomorphism or Hamilton count.

## Three archival lenses and the peer port

- [Dual root-system register](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa): skew spectrum and score weights are distinct; here the full marked spectral measure is the exact intermediate object, not merely the squared score norm.
- [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872): a genuinely reciprocal hyperbolic pair appears on the regular constant mode (scaled roots t= n±√(n²−1)); on the imaginary shore the normalized frequencies obey a different signed reciprocal relation. No identification with a number-theoretic conjecture is asserted.
- [Injective signed motifs](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4): actual named theta correlations can exceed eigenvalue information. Doubling faithfully preserves *spectral equivalence*, not all named correlations.
- [Peer triangle flip port](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58): the Schur-port criterion for a single reversal has a two-sheet counterpart here. In particular every regular cospectral skew pair stays cospectral under oriented doubling, without requiring an individual expanded determinant. It remains to test the doubled Hamilton counts on those pairs, and whether iterated doubles retain additional named structural data. No general Chan–Pak or A000568 formula follows.
