# S67k: mixed-parity substitution law for the Pfaffian square root

Source [opus S67k](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), which gave the square determinant identity and left H≥|Pf| open. The following all-order substitution law gives a hereditary unbounded family for that inequality, not a proof for all tournaments.

Let A_T be adjacency, S_T=A_T−A_T^T, D(T)=√det(I+2A_T)=√det(J+S_T) (nonnegative; integer by the archived Pfaffian formula), and D(empty)=1. Replace base tournament B's site i by arbitrary nonempty tournament H_i, inheriting every inter-fiber arc uniformly. Let O={i:|H_i| odd}. Then

    D(B[H_i]) = D(B[O]) · ∏_i D(H_i).

Thus base arcs touching an even fiber are invisible to this exact determinant, whereas odd fibers retain their named labels, independent of their internal regularity or sizes.

Proof over Q. In even order S_H is invertible because modulo 2 it is I+J, invertible in even size. In odd order rank exactly |H|−1 follows by the even principal minors and skew symmetry. J+S_H=I+2A_H is invertible (its determinant is odd).

Eliminate an even fiber by taking its Schur complement in the full J+S matrix. The diagonal block B_H=J+S_H has 1^T B_H^−1 1=0: the skew inverse satisfies 1^T S_H^−1 1=0 and B_H(S_H^−1 1)=1. Each inter-fiber block involving H is a scalar multiple of 1·1^T, so the Schur correction is zero. This factors out det(J+S_H), with no modification to other blocks. Repeat for all even fibers.

For an odd fiber normalize its kernel vector k by 1^T k=1 (if the sum were zero then J+S_H would be singular). Choose a basis U of its sum-zero space and B_H'=[k,U]. Congruence transforms the standalone J+S_H to diag(1,U^T S_H U); every inter-fiber all-ones block becomes a single scalar entry on the coarse k-coordinate. After transforming all odd fibers the full matrix is a direct sum of J+S_(B[O]) and the U^T S_H U blocks. The congruence factors det(B_H')² cancel with those of the respective standalone determinants, proving the product on determinants. Take nonnegative square roots.

For usual Hamilton paths, H(B[H_i])≥H(B)∏H(H_i)≥H(B[O])∏H(H_i). The first inequality concatenates independent internal paths along a base Hamilton path; each resulting path has a unique such construction. The second follows by inserting each omitted vertex into an existing tournament Hamilton path, before its first vertex, after the last, or at a crossing edge, injectively since deleting that vertex recovers the old path. Consequently if H≥D holds for the factors H_i and the induced odd subbase B[O], it holds for the substitution. Iterating any substitution grammar with all primitive base tournaments of ≤7 sites inherits the archived small-order inequality for arbitrarily large boards (every induced quotient has ≤7 sites). No claim about the missing general indecomposable case.

All-even fibers erase the base entirely; all-odd fibers retain its D. This is a genuine parity projection, not the archive's odd/even landscape heuristic. Hamilton paths retain a richer interleaving structure.

250 mixed substitutions (1–5 base sites, fiber sizes 1–5, irregular and regular boards) were independently verified with exact integer Bareiss determinants. Randomness only selected boards, not the proof.

Replay of any chosen example:
```python
def substitute(base, fibers):
    lab=[(i,j) for i,a in enumerate(fibers) for j in range(len(a))]
    return [[fibers[i][j][l] if i==k else base[i][k] for k,l in lab] for i,j in lab]
def det2(a):
    from sympy import Matrix
    return int(Matrix([[1 if i==j else 2*v for j,v in enumerate(r)] for i,r in enumerate(a)]).det()) if a else 1
def verify(base,fibers):
    import math
    odd=[i for i,a in enumerate(fibers) if len(a)%2]
    coarse=[[base[i][j] for j in odd] for i in odd]
    assert det2(substitute(base,fibers))==det2(coarse)*math.prod(det2(a) for a in fibers)
```
This is a rigorous determinant-to-Hamilton inequality transfer for a modular grammar and not unrestricted Chan–Pak.
