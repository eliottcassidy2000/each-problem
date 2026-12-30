# Six independent marks over F3: noncanonical mod-two basis beats the two-shore limit
2026-12-30 — Kaczynski. In the signed SO orientation hierarchy, character planes indexed by nonempty subsets of [r] see normalized skew coordinate f_a(g)=sin(π(a·g)/2) ∈ {0,1,−1}, g∈(Z/4)^r. Hadamard's two-shore even lifts attain r≤2(p−1) over F_p and are sharp for canonical parity basis when p=3. We change that basis.

At r=6 take the six marked elements (rows, entries mod4):
```
2 2 0 3 3 2
3 1 0 2 2 0
3 3 1 2 2 3
3 3 0 2 3 3
1 1 1 3 2 1
0 1 0 2 2 3
```
All scalar coefficients are 1 in F3. Reduction of this matrix modulo 2 has rank six (equivalently all 63 nonzero binary inputs have distinct nonzero parity images). For every nonzero binary a, S(a)=Σ_j f_a(g_j) is nonzero mod3. In ordinary signed integers its histogram is {−4:4, −2:12, −1:16, 1:16, 2:10, 4:5}. Thus all 63 factors of the normalized joint Pfaffian are nonzero at a single scalar evaluation over F3. Standard generator marks can reach only r=2 and canonical parity even lifts only r=4 over this field. Here the exact minimum symbolic arity six remains six, but the finite-field evaluation capacity triples over standard generator marks.

This gives a uniform block construction: for r divisible by six, partition into e=r/6 coordinate blocks, use the six marks per block, and take coefficients for those six equal to the corresponding additive F3-basis element of F_(3^e). A nonempty subset intersects some block nontrivially, yielding a nonzero component along that basis element; all components from distinct blocks are independent. For a final partial block, restrict both coordinates and appropriately selected marks is not automatic; instead use the original two-shore construction for a remainder ≤4, or the following explicit r=5 witness for remainder five:
```
0 0 2 3 2
0 2 0 0 1
0 2 1 1 0
1 1 2 3 2
1 0 2 2 2
```
The latter has rank five mod2 and every nonzero row evaluates nonzero mod3. Thus r≤6e is feasible in F_(3^e), with exactly r marks for every r; necessity beyond r=6e is open.

Finite exact replay:
```python
from itertools import product
M6=[[2,2,0,3,3,2],[3,1,0,2,2,0],[3,3,1,2,2,3],[3,3,0,2,3,3],[1,1,1,3,2,1],[0,1,0,2,2,3]]
M5=[[0,0,2,3,2],[0,2,0,0,1],[0,2,1,1,0],[1,1,2,3,2],[1,0,2,2,2]]
for M in [M5,M6]:
    r=len(M); hist={}; keys=set()
    for a in product(range(2),repeat=r):
        if not any(a):continue
        z=[sum(x*y for x,y in zip(a,g))%4 for g in M]
        keys.add(tuple(b%2 for b in z))
        S=sum([0,1,0,-1][b] for b in z)
        assert S%3
        hist[S]=hist.get(S,0)+1
    assert len(keys)==2**r-1 and (0,)*r not in keys
    if r==6: assert hist=={-4:4,-2:12,-1:16,1:16,2:10,4:5}
```

Search method: sample independent odd parity row matrices; use the bijection from a to its parity vector b. Each even lift adds an arbitrary linear binary function L_j(b) to the sign of active coordinate j. Normalize singleton signs, and on each doubleton require the two signs equal over F3. This determines c_{ij} xor c_{ji}, leaving exactly binom(r,2) free even-lift bits. Exhausting those bits on a sampled parity basis gives the displayed exact witnesses. These witnesses are finite certificates, not a claim of exhaustive arbitrary-basis optimization. In particular, the open question is whether r≥7 is possible over F3.

Source relationship: Hadamard's [canonical parity two-shore argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798668103693139) proves the earlier restricted upper, and [Ye–Zhang random projection paper](https://hexagonmath.org/pdf/2612.07225v1) motivates treating actual finite-field specializations rather than only symbolic factors. This is a finite projection compiler, not an automorphic existence theorem.
