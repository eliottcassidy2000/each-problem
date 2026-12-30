# Two trace and one tensor-line completion of split G2 reciprocity

## Source boundary

The source report [Paper XLV, §4](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/papers/45_gln_rh_cone_decompilation_and_con_ron_arena_capacity/main.tex#L203-L211) explicitly makes its exceptional descent proposition conditional on specification-faithfulness and mathematical soundness of the GL_n/Weil–Deligne dictionary. Its [companion Lean file](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/lean_bundle/gln_rh_cone_and_arena_capacity/G2WeightZeroDescentAndAbcPolyBridge.lean) checks finite torus examples mod 7 and mod 8, not an all-field conjugacy theorem. The native [gln Results/Main.lean](https://github.com/constantterm/gln/blob/2e2c0bfdd88ec0fd0bc137d3b503558aeb2d7474/Results/Main.lean#L174-L205) contains proof terms for its own Galois-to-automorphic and monodromy predicates. Its separate Challenge.lean is the statement scaffold, not the native proof. I read both sections and the predicates PureRepresentations, GeometricRepresentations, IsGaloisSide (Challenge.lean lines 24258–24290); neither a new kernel replay nor an independent semantic audit of their complete dependencies has been performed here. The later [Paper XLVII](https://github.com/ProjectDXAI/math/blob/main/papers/47_con_ron_31bit_99gb_crown_jewels_tannakian_and_exceptional_langlands/main.tex) reports multi-kernel checks of named exported cones and patched con-ron verification; those are the authors' reports, not a replay in this session, and semantic comparison with the standard mathematical statements remains distinct.

The following purely algebraic and classical automorphic deductions do not require a GL35 reciprocity theorem or any weight-monodromy condition at omitted primes.

## 1. Two power traces recover every semisimple G2 class

Work over an algebraically closed characteristic-zero field. For a semisimple g in split G2, the eigenvalues of its standard representation V have form
```
1, x, x^(-1), y, y^(-1), z, z^(-1),  xyz=1.
```
Put u=x+y+z, v=xy+yz+zx=x^(-1)+y^(-1)+z^(-1).
If a=Tr(g|V), b=Tr(g²|V), then
```
S=u+v=a-1,
P=uv=(1+S²-2S-b)/2.
```
Indeed x²+y²+z²=u²-2v, and inversion exchanges u and v. Therefore u,v are precisely the unordered roots of T²-ST+P, and for either choice the ordered sheet triple is the multiset of roots of T³-uT²+vT-1. The other choice inverts the entire triple. These moves generate W(G2)=S3 times C2; all degeneracies, repetitions and elements of order two are included. Thus **two scalar power traces** determine the exact algebraic-closure semisimple conjugacy class, and the full seven-dimensional characteristic polynomial is
```
(t-1)(t³-u t²+v t-1)(t³-v t²+u t-1).
```
The identity also gives an exact test for any semisimple GL7 matrix to lie in the standard G2 image up to conjugacy: compare its characteristic polynomial with this product formed from its own a,b. Both cubic constant terms are -1, so none of their roots is zero. This strengthens the paper's all-field signed-pair proof by reducing the complete local characteristic-polynomial register to two power traces once G2 membership holds. It does not claim that two traces alone test membership for arbitrary GL7 matrices.

## 2. Exterior cube pole without GL35 automorphy

As G2 representations,
```
Lambda³ V = V + Sym² V.
```
This follows immediately from the standard torus weights W={0,±(1,0),±(0,1),±(1,1)} (compare the 35 sums of distinct triples against the seven weights plus 28 symmetric pair sums). Both multisets agree on 19 distinct weights, with multiplicities: zero has 5, the six short weights have 3 each, and the remaining 12 have 1 each. In characteristic zero the character identity gives the direct-sum isomorphism. It is the familiar 1+7+27 decomposition with Sym²(V)=1+27.

Now suppose Pi is an actual unitary cuspidal representation of GL7 over a number field, with its almost-all Satake classes in r7(G2). The classes are selfdual with determinant one; strong multiplicity one gives selfduality globally. For S containing exceptional and ramified places, the local character identity yields
```
L^S(s,Pi,Lambda³)=L^S(s,Pi) L^S(s,Pi,Sym²).
```
The standard L factor is holomorphic and nonzero at 1 (classical Jacquet–Shalika nonvanishing; also [Shahidi, On nonvanishing of L-functions](https://doi.org/10.1090/S0273-0979-1980-14769-2)). The Rankin–Selberg L(s,Pi×Pi^vee) has a simple pole at 1. Its factorization into symmetric and exterior squares, plus [Kim, Langlands–Shahidi Method and Poles of Automorphic L-Functions, Theorem 3.5](https://doi.org/10.4153/CJM-1999-036-0) (odd GL_n exterior square is entire), forces a symmetric square pole. Removing finitely many local exterior-square factors cannot create a pole, since reciprocal local factors are polynomials/entire. Standard partial nonvanishing and the Rankin–Selberg pole are the usual partial-L statements; no hypothesis about matching omitted Galois monodromy is needed. Thus the exterior cube partial L has a pole at 1, as follows just from the displayed torus identity and ordinary GL7 analytic theorems. In particular this produces the meromorphic continuation near 1 of the partial exterior cube product using the right side.

Apply [Hundley–Liu, Theorem 1.0.2](https://www.math.purdue.edu/~liu2053/S3.pdf#page=4): this supplies globally generic cuspidal weak descent to split G2, with semisimple Satake classes uniquely decoded by §1. **The only upstream arithmetic occurrence assumption now needed for this application is the classical cuspidal GL7 occurrence with the stated matching.** Weight-zero GL35 occurrence and weight-monodromy non-cancellation are unnecessary for this pole bridge. The existence of Pi for an arbitrary geometric G2-valued Galois representation remains a separate substantive GL7 reciprocity theorem; neither the local identity nor this deduction proves occurrence or full Langlands reciprocity. If using the gln native theorem, its geometric, purity, cuspidality and classical automorphic dictionary must be verified.

Exact multiset replay:
```python
from collections import Counter
from itertools import combinations, combinations_with_replacement
W=[(0,0),(1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1)]
def sums(words):return Counter(tuple(map(sum,zip(*w))) for w in words)
assert sums(combinations(W,3))==Counter(W)+sums(combinations_with_replacement(W,2))
```

## 3. Global coherent code in the absolutely irreducible branch

Let K be any characteristic-zero field, Γ any group, and rho,rho' two homomorphisms into the *same split G2(K)* whose standard 7-dimensional representations are absolutely irreducible. If the latter are GL7(K)-conjugate, then rho,rho' are already G2(K)-conjugate. More precisely there is a **rational, no-root normalization of the intertwiner**.

Fix a common normalized alternating G2 three-form phi. By the 1+7+27 decomposition, the Γ-invariant subspace in Lambda³(V*) has dimension one. Indeed V has no invariant vector; Sym²(V*) has precisely the invariant quadratic line by Schur's lemma, so its tracefree part has no invariant. This verifies the line statement even for arbitrary subgroups with absolutely irreducible V. If C intertwines rho into rho', then C*phi=λ phi, λ in K*. The connected stabilizer of phi is G2, so C normalizes G2. Over an algebraic closure its automorphism of G2 is inner (no outer automorphism of type G2), and the centralizer is scalar by irreducibility of the standard G2 representation. Consequently C=a H with H in G2, det H=1, H*phi=phi. Then det C=a^7, λ=a³, hence
```
a=det(C)/λ²;  H=λ² C/det(C).
```
This formula descends to K, does not choose a cube root, and works with any original nonzero intertwiner. The invariant line can be recovered by linear algebra: intersect kernels of Lambda³(rho(γ)^*)-I; at most 34 adaptive elements are needed to reduce the 35-dimensional space to the one-dimensional invariant line. This does not supply the elements from unmarked local data. It is a precise coherent group-level mark, different from the even-SO orientation obstruction.

This is the absolutely irreducible branch only; the needed G2 representation facts are standard (e.g. [Chenevier's study of Spin7/SO7 subgroups](https://arxiv.org/abs/1606.02991), and the character decomposition above). No claim of novelty for acceptability of G2 itself.

## 4. Finite named joint-word trace code

If Γ is generated by a specified finite set S, an explicit finite bank suffices to certify the GL7 intertwiner above, without knowing traces of every group element. By Burnside, the word algebra of an absolutely irreducible 7-dimensional representation is Mat7(K). The span of words of length at most d either increases or has stabilized forever; hence d≤48 suffices to span all 49 matrix dimensions. Choose 49 words W_i of length≤48 giving a basis, with W_1=1. Read their named Gram matrix tr(W_i W_j) and the marked successor matrices tr(s W_i W_j) for s in S. Their word lengths are ≤96 and ≤97 respectively. Nondegeneracy of the trace pairing makes the Gram matrix invertible. Equal reads in the second representation guarantee the same basis there and the same left multiplication by each generator. Transport of the basis is therefore an algebra isomorphism, inner by Skolem–Noether over K. Apply §3 to normalize the conjugator. Only 49²(1+|S|) named scalar values are needed (there are simple redundancies). If S only generates the matrix algebra, not Γ itself, each further marked group element requires its own successor or cross-trace check.

For profinite Galois groups this is not a claim of a uniform finite Frobenius sampling bound. Unmarked Frobenius classes or unrelated automorphic occurrences need not provide the same joint words. Compare the linked [even SO6 counterexample discussion in Paper XLV](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/papers/45_gln_rh_cone_decompilation_and_con_ron_arena_capacity/main.tex#L61): individual ambient GL conjugacy is not a universal replacement for G-valued coherence.

## Archive carriers

- [Fano quotient and three-port lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/FANO_METAGRAPH.md) gives a literal 7-point quotient whose missing port orientation blocks a lift. The G2 tensor line is a coherent extra mark, not the same tournament object.
- [Binary path-complement stencil](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/BSD_WIRING_STENCIL.md) separates aggregate nullity from named alignment, as does the joint-word Gram bank.
- [Cayley derivative and chi7 even quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2532-cyclic-tournament-cayley-algebra-and-chi7-even-quotient.md) distinguishes an oriented lift from its converse-even quotient; here simultaneous inversion is a genuine G2 Weyl symmetry locally and the coherent line fixes the global normalization.

The 7-site Fano geometry, 35 triples and restriction to symmetric-square coefficients give a concrete reusable representation-theoretic bridge. No assertion about arbitrary geometric occurrence, Coleman finiteness, Grothendieck–Teichmüller surjectivity, or cubic rational decidability follows without its own hypotheses.

## Addendum: two fundamental character reads work integrally, even at 2

Let a=Tr_V(g), c=Tr_ad(g) on the 14-dimensional adjoint module. The standard exterior-square identity Λ² V=V+ad gives c=(a²−b)/2−a in characteristic zero, where b=Tr_V(g²). Thus the symmetric torus parameters in §1 satisfy S=a−1, P=c−a+2. Expanding the reciprocal cubic product gives the denominator-free identity

```
det(tI-g|V)=t^7−a t^6+(a+c)t^5−(a²−c)t^4
                +(a²−c)t^3−(a+c)t²+a t−1.
```

This is an integral character identity for the split group (it can be checked on the torus, or lifted from the characteristic-zero identity using the integral character ring); in particular it applies to the reduction of any integral characteristic-zero G2 representation at **every** prime. Conversely the two leading nonconstant coefficients recover a and c without division. Hence at any modulus the two fundamental-character readings are exactly equivalent to the full seven-dimensional characteristic polynomial, with no extra precision. If only power traces a,b are provided, at odd primes both need precision h; at 2 it suffices to read b one additional digit, since changing a by 2^h changes a²−2a by a multiple of 2^(h+1). No claim of sharpness of this latter extra digit on the restricted G2 family is made.

Compare the [optimal general-rank ghost precision theorem](https://github.com/eliottcassidy2000/each-problem/commit/a66073296bf17431cb98aaa23e65be2429ad23ba): general integral matrices of rank seven need the whole rank-seven trace bank (except the first-layer p-chain redundancy) and can require h+floor(log_p 7) uniform digits. The named G2 tensor constraint allows a smaller integer-polynomial register. In no characteristic does an unmarked local characteristic polynomial itself supply the global joint word code.
