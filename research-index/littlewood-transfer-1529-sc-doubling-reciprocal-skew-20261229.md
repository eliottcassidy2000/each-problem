# Transfer 1529 — SC doubling is a unimodular reciprocal skew lift

Source [Oracle May15 S2](https://github.com/eliottcassidy2000/math/commit/293bb93a04368a43254c85313df7e45bf325fa74) defines the SC rather than lex doubling: same lanes follow T, opposite lanes follow its converse, and H_i→L_i. The score theorem there is correct. This pass replaces its circulant eigenvalue formula (which treats the internal arc as a bidirectional connection) by a literal all-order matrix identity, and proves the stated SC preservation in both directions.

For any base tournament on n vertices with adjacency A and skew S=A−Aᵀ, the lane-ordered skew adjacency is

K = [[S, I−S], [−I−S, S]].

Take the orthogonal sum/difference transform Q=1/√2 [[I,I],[I,−I]]. Direct multiplication gives

Qᵀ K Q = [[0, −I], [I, 2S]].

Taking a Schur complement for λ≠0 and extending polynomially proves

det(λI−K) = det((λ²+1)I−2λS).

In particular det K=1, so K has every integral Smith factor 1. The inverse in the transformed coordinates is [[2S,I],[−I,0]], which in the original lane chart becomes

K⁻¹ = [[S,S−I],[S+I,S]] = D K D,  D=diag(I,−I).

This is a physical integral switching identity, not just a spectral coincidence. Equivalently K D K = D, so K preserves the indefinite quadratic form D up to transpose sign: since Kᵀ=−K, Kᵀ D K=−D. The square K² preserves D in the ordinary isometry sense. This distinction keeps the hyperbolic analogy honest.

When S has eigenvalue iσ, K has two eigenvalues i(σ±√(1+σ²)); their product is 1. Their absolute magnitudes are reciprocal, e^{±asinh σ}. Thus the exact lift is an additive hyperbolic rapidity followed by exponentiation, rather than two independent real and imaginary bands. It holds for every T, not just circulants. The true adjacency (not skew) under Q is

[[J−I/2, −I/2], [I/2, S−I/2]],

including the coupling of the two lanes. Even for a regular base the constant-lane two-by-two block is not diagonal. This also explains why applying the archive's character split to the one-way internal edge would introduce incorrect eigenvalues.

## Canonical base recovery and automorphisms

All H sites have score n, all L sites score n−1. These are intrinsically named, distinct shores; each induces the base T. The doubling therefore injects base isomorphism classes. Any isomorphism between two lift boards restricts to isomorphisms on both shores. After composing with the lifted inverse of the high-shore map, it fixes every H site. The high-to-low adjacency matrix Aᵀ+I has distinct columns: for i→j, row i in column i is 1 and row i in column j is 0. Hence the low-shore permutation fixing all its rows is also identity. Every base automorphism lifts, so Aut(B)≅Aut(T), with no extra independent shore rearrangement.

An anti-isomorphism of B exchanges the score shores (reflection about (2n−1)/2), proving that T must be self-converse. Conversely any anti-isomorphism of T lifts by exchanging lanes. Thus B is SC iff T is SC, exactly, not just a finite verification.

## Exact checks

The following replay checks the physical inverse and actual adjacency lift without numerical eigenvalues, for every labeled tournament through order five. It uses the unnormalized integer sum/difference Q0, so Q0ᵀ K Q0=2[[0,−I],[I,2S]].
```python
from itertools import combinations
import numpy as np
for n in range(1,6):
    E=list(combinations(range(n),2)); I=np.eye(n,dtype=np.int64); Z=0*I
    D=np.block([[I,Z],[Z,-I]])
    Q0=np.block([[I,I],[I,-I]])
    for m in range(1<<len(E)):
        S=np.zeros((n,n),dtype=np.int64)
        for k,(i,j) in enumerate(E):
            S[i,j]=1 if m>>k&1 else -1;S[j,i]=-S[i,j]
        K=np.block([[S,I-S],[-I-S,S]])
        assert np.array_equal(K@D@K,D)
        assert np.array_equal(Q0.T@K@Q0,2*np.block([[Z,-I],[I,2*S]]))
        A=(K+np.ones_like(K)-np.eye(2*n,dtype=np.int64))//2
        J=np.ones((n,n),dtype=np.int64)
        assert np.array_equal(Q0.T@A@Q0,np.block([[2*J-I,-I],[I,2*S-I]]))
        assert len(set(tuple(c) for c in A[:n,n:].T))==n
```

Three archive connections: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8). The peer's [marked reciprocity defect](https://github.com/eliottcassidy2000/abstract-structures/commit/9f5039d9c38f7f73d258f10b2a4873f786923049) and [cyclic twin shift](https://github.com/eliottcassidy2000/proven-conjectures/commit/a00ed919fb9fa86a65193e7922b8812d04ca2817) distinguish physical re-pairing from an orthogonal spectral change of basis. The hyperbolic rapidity map gives a canonical addition/exponentiation interface relevant to geometry discussions, but does not establish transcendence of a tournament angle or any Hardy or Chan–Pak conjecture.

Independent algebra audit PASS: determinant, exact inverse, integral Smith form, transformed adjacency and both directions of the automorphism and SC claims all checked.
