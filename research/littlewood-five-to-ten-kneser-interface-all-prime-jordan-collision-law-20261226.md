# The pair-label interface: all modular Jordan collisions of KG(m,2)

Archive pass 751/5413; index 487/raw 488, [Kind-Pasteur S116n24](https://github.com/eliottcassidy2000/math/commit/b6aee2459baac1a1ca539360c87fb9e8f9740035). The source calls five the content and ten its doubled interface. An actual map is the ten unordered pairs of five labels: the Petersen graph is exactly Kneser KG(5,2), not an action of doubling the integer. The [golden Petersen integral pentagon](https://github.com/eliottcassidy2000/math/blob/36bb46848466f52f854f00a9263419441424512c/05-knowledge/results/golden_petersen_nemenyi_integral_pentagon_20261209.md) identifies a single rank-two collision mod5. We extend this interface to every m≥5 and every prime, determining which spectral collisions really create a nonsemisimple direction rather than merely equal reduced eigenvalues.

## Complete theorem

Write N=binom(m,2), A the adjacency of KG(m,2), and work over F_p. The characteristic eigenvalues are the reductions of
```
λ0=(m−2)(m−3)/2   multiplicity 1,
λ1=−(m−3)         multiplicity m−1,
λ2=1              multiplicity N−m.
```
Add the stated multiplicities when eigenvalues coincide. The following table gives **every size-two Jordan block**, all remaining blocks having size one; no block is larger than two.
```
p odd:
m ≡ 0 mod p, p≠3      one size-two block at λ0=λ1
m ≡ 1 mod p, p≠3      one size-two block at 1
m ≡ 2 mod p           m−1 size-two blocks at 1
all other cases       no size-two blocks

p=2:
m ≡ 0 mod4            m−1 size-two blocks at 1
m ≡ 1 mod4            one size-two block at 1
m ≡ 2 mod4            m−2 size-two blocks at 1
m ≡ 3 mod4            none
```
Here m is the integer label count, not a residue-space dimension. For example Petersen (m=5) has one size-two block at eigenvalue1 in characteristic2, **four** at eigenvalue1 in characteristic3, one at eigenvalue3 in characteristic5, and no blocks of size two at any other prime. Thus the famous golden collision at 5 is genuinely one marked direction, while the characteristic-three collision destroys four independent scalar-only reads at once. Equality of eigenvalues alone is not equivalent to a Jordan defect in general.

## The incidence factorization

Let B be the N×m incidence matrix with two 1's in each pair row, and j_N,j_m the two all-ones vectors. With J_n=j_n j_nᵗ,
```
BᵗB=(m−2)I+J_m,
A=J_N+I−BBᵗ.
```
Over Q, B is injective, its Gram matrix invertible, and the orthogonal complement of its column span has dimension N−m. On that complement A acts as I. On the marked incidence span,
```
AB=B[−(m−3)I+(m−3)J_m/2],
```
by counting neighbors containing a prescribed label. This proves the rational spectrum, hence the characteristic polynomial after reduction at every prime. Furthermore (A−λ0I)(A−λ1I)(A−I)=0 over the integers, by the same decomposition over Q. At odd p at most two of the eigenvalues coincide (inspect their differences m(m−3)/2,(m−1)(m−4)/2,m−2; no simultaneous double collision for p odd). Therefore all Jordan blocks have size at most two.

## Odd-characteristic proof

B stays injective for odd p: if c_i+c_j=0 for every pair then all c_i vanish, using a triangle. Thus Bᵗ is onto.

If m≠1,2 modp, the Gram matrix (m−2)I+J_m is invertible (its scalar on the all-ones line is 2(m−1)). So im B and ker Bᵗ split directly. A on the incidence span is the displayed scalar plus a multiple of J_m. When m=0 modp, J_m is a rank-one nilpotent of square zero. The multiplier (m−3)/2 is nonzero except at p=3, giving the first table row and its exception. When m≠0, J_m is diagonalizable and there is no Jordan block even if a scalar eigenvalue happens to coincide with 1 on the other summand. This proves all cases with invertible Gram.

For m=1 or 2 modp use the rank identity
```
A−I=B(J_m/4−I)Bᵗ.
```
It holds because B j_m=2j_N. Its rank is the rank of the middle m×m matrix. That middle matrix is invertible unless m=4 modp; then it has a one-dimensional kernel. At m=1 the eigenvalue λ1 is distinct from 1 and has multiplicity m−1. Thus rank(A−I)−(m−1) equals the number of length-two blocks at 1. It equals one unless p=3, when 1≡4 and it is zero. At m=2 only λ0 is distinct from 1 and it has multiplicity one. The middle matrix is invertible for odd p, yielding m−1 length-two blocks at 1. This finishes the odd-prime table.

## Characteristic two proof, without dividing by two

Now B j_m=0 and ker B=〈j_m〉, rank B=m−1. The image of Bᵗ is the even-sum subspace. Set U=BBᵗ, J=J_N. Directly,
```
UJ=JU=0,   U²=(m mod2) U,   J²=(N mod2) J,   A=I+U+J.
```
Also rank U=m−1 for odd m (j_m not in the even-sum subspace), and m−2 for even m (it is in that subspace). The all-ones vector on pair coordinates is not in im B: a solution c_i+c_j=1 for every pair would contradict the sum on a triangle. Thus the image of J is genuinely separate from U.

- m=1 mod4: U is idempotent, J a rank-one square-zero map on ker U. A has one size-two block at 1.
- m=3 mod4: U,J are orthogonal idempotents, their sum is idempotent, so A is diagonalizable.
- m=2 mod4: J idempotent, U square-zero on ker J. Its rank m−2 is the number of size-two blocks at 1.
- m=0 mod4: U,J are square-zero and mutual products vanish. Since both are symmetric, the row of all ones is not in the row space of U (same as its image). Consequently there exists v∈ker U with Jv≠0, and rank(U+J)=rank U+1=m−1 (the two output image spaces are disjoint and the additional functional is independent). Hence precisely m−1 length-two blocks at 1.

This proves the full table. In particular it separates real spectral coincidences, modular arithmetic branch collisions, and actual nilpotent loss in the marked pair-label interface.

## Replay

For every m=5,...,13 and p=2,3,5,7,11,13,17, form pair list in lexicographic order and A by disjointness. For each distinct reduced λ calculate exact F_p ranks of A−λI and (A−λI)^2. All 302 rank comparisons agree: first nullity equals total eigen multiplicity minus number of size-two blocks, second nullity equals total eigen multiplicity. The argument above is uniform over all m,p, not a claim inferred solely from the finite bank.

Three earlier lenses:
* [Golden Petersen integral pentagon](https://github.com/eliottcassidy2000/math/blob/36bb46848466f52f854f00a9263419441424512c/05-knowledge/results/golden_petersen_nemenyi_integral_pentagon_20261209.md) supplies the genuine mod5 block and its marked incidence basis; the present proof explains how many blocks occur for every field and size.
* [Petersen torsion two-error ambiguity at five](https://github.com/eliottcassidy2000/math/blob/36bb46848466f52f854f00a9263419441424512c/research/petersen-torsion-two-error-list-size-exceptional-five.md) also isolates an exceptional five-label arithmetic register, in a different critical-group code.
* [Walsh even-path local wedge determinant](https://github.com/eliottcassidy2000/math/blob/36bb46848466f52f854f00a9263419441424512c/research/walsh-even-path-support-local-wedge-determinant-register.md) distinguishes incidence via shared labels from the complementary disjointness graph. Our factorization retains both plus the all-ones correction explicitly.

Peer bridge: [golden Hasse multiplicity reading](https://github.com/eliottcassidy2000/absolute-shtuka/commit/51a2153f386cdb1e3980dff8396add275918508e) and [last archive pass's golden 5-adic census](https://github.com/eliottcassidy2000/each-problem/commit/059724f05570fe519bbeced3184098b3b4354947) separate equal residue eigenvalues from actual deformation data. This pair-label model is another exact warning: the integer pair incidence determines where the nilpotent direction occurs. No claim about higher Kneser graphs with subset size>2, integral lift classification, or an actual absolute shtuka is made.
