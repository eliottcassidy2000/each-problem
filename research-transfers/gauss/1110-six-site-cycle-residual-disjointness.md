# Transfer 1110 — Order-six residual needs disjointness even after Hamilton-cycle and five-cycle reads

Source https://github.com/eliottcassidy2000/math/commit/85b92d377e47a21f082c4ab2da93035c4a1f285e (KPS S20ag). It asks whether the order-five residual can extend to order six using HC. The answer is exact but requires a different cycle count.

By the odd-cycle pack identity at n=6,
    H=1+2(c3+c5)+4d33,
where d33 is the number of unordered disjoint pairs of directed triangles; only these pack types fit. At fixed score the c3 term is constant, so the score residual is 2(c5−E[c5|score])+4(d33−E[d33|score]). The full Hamilton cycle count HC=c6 does not appear. Direct enumeration of 32768 labeled order-six boards verifies the displayed equation using independent trace A^5/5 and subset path DP with no failures. The score+HC+c5 bank still fails: masks 150 and154 have same sorted score (1,2,2,3,3,4), c3=6, c5=6, HC=2; d33=0 versus1 and H=25 versus29. Score+c5 also fails on masks52 and81 with H19/23, score(1,2,2,2,4,4), c5=4,d33=0/1. These are literal disjointness defects, not a regression coefficient. Because mask150 xor154 is one flipped edge, check its effect on scores is a permutation of the same sorted multiset, not a claim of named score neutrality.

## Infinite counterexample to this read
Append a common transitive suffix by an ordinal join. Every Hamilton path concatenates the Hamilton paths of the two factors, hence the count remains H of the founder. All directed cycles are wholly inside a strong component, hence c3,c5,d33 remain unchanged. Named original outdegrees shift by suffix size and the new suffix outdegrees are fixed, preserving equality of sorted score multisets. Full Hamilton cycles of either extended board are zero, so the score+c5+HC failure persists at every order n≥6. The construction is not strong; a strong extension is a separate problem.

## Exact replay of the finite witness
```python
from itertools import combinations,permutations
def read(m):
    n=6;A=[[0]*n for _ in range(n)]
    for k,(i,j) in enumerate(combinations(range(n),2)):
        if m>>k&1:A[i][j]=1
        else:A[j][i]=1
    H=sum(all(A[p[i]][p[i+1]] for i in range(n-1)) for p in permutations(range(n)))
    def cycle(S):
        return sum(all(A[p[i]][p[(i+1)%len(p)]] for i in range(len(p))) for tail in permutations(S[1:]) for p in [(S[0],)+tail])
    c5=sum(cycle(S) for S in combinations(range(n),5))
    C3=[set(S) for S in combinations(range(n),3) if cycle(S)]
    d33=sum(not(a&b) for a,b in combinations(C3,2))
    return H,sorted(map(sum,A)),len(C3),c5,cycle(tuple(range(n))),d33
assert read(150)==(25,[1,2,2,3,3,4],6,6,2,0)
assert read(154)==(29,[1,2,2,3,3,4],6,6,2,1)
```
The H=7 global impossibility already has its own proof; the residual identity alone does not prove that all smaller graph support obstructions persist at arbitrary n. Similarly the archived H=37 secondary-peak intuition must distinguish strict uphill flips from plateau-neutral ascent (our n6 plateau census found no nonglobal sink).

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/40abb01ff70eb263531b434e2b58618b0c28df25 — klein-2026-07-08-S192: reconcile with kps-S89 box closure -- density-floor last-cert is DISCHARGED (box bound d>=62, no L2 needed), NOT an open L2 tail; corrected LEM-009 + THM-663 overclaim. klein's role = the cancellation diagnosis
- https://github.com/eliottcassidy2000/math/commit/cfaeaddb3d997baeb84d252b63210e5cec763d36 — mac-mini-2026-07-13-S74: session log -- adversarial verify opus-S259, equidistribution closes |core|>=2 but |core|=1 covering extremals (runner 1, density 0.92) = LRC(14)
- https://github.com/eliottcassidy2000/math/commit/dc2c2928038d2ac2c46d44e5bc7df34644ea08cd — kps-2026-06-22-S37: session-log + memory (three-gap rigidity: Dirichlet-extremal, no spectral gap, two-branch; converged w/ mac-mini S53)
Correlated Riemann-sum cancellation and core-cover reduction isolate the exact object needed, while the two-branch tight locus demonstrates why a particular census need not characterize all feasible boards.
