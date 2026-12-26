# Transfer 1109 — Named score plus switching-class reconstruction has an odd/even boundary

Source https://github.com/eliottcassidy2000/math/commit/671735fadaa7b3cb4d7394c72a1bf2b8ef25b124 (KPS S20af). It derives the score-conditioned residual from c5 at order five and asks whether it is a function of a cycle-space projection. A signed switching class is a precise cut quotient, unlike a vague cycle-space analogy. This yields an exact reconstruction boundary.

## Theorem
If two labeled tournaments differ by switching a nonempty proper cut U|V and have identical named outdegrees, both |U| and |V| must be even. Indeed for every u in U, flipping cross-incidence changes its score by (#cross losses−#cross wins). Equality means its cross-neighbor row has exactly half wins; therefore |V| is even. The symmetric argument gives |U| even. Conversely this condition on every row and column is sufficient for score preservation, and balanced cross matrices exist for any two even side sizes (e.g. alternate signs by checkerboard). Thus for odd n, the full named outdegree vector and the signed switching class determine the entire labeled orientation, no extra information. For even n this fails, and the precise possible differences are balanced cuts. This is not a statement about unlabeled sorted scores, nor a claim that a switch orbit is a vertex-permutation orbit.

## Exact residual counterexamples
Use lexicographic unordered-pair bit masks with 1 meaning lower→higher. At n5, masks 69 and 74 differ by switching vertex 0 (xor 15). Both have sorted score (1,2,2,2,3), but H=15 and 13. The score residual is therefore not a function of the switching class plus the sorted score's conditional mean. Our enumeration of all 1024 boards gives 280 labeled boards of this score: H=11,13,15 with multiplicities 120,120,40. Conditional mean 87/7, residual values −10/7,4/7,18/7, conditional variance 96/49. This is a physical counterexample, independent of the even-graph convention. From the OCF identity H=1+2(c3+c5) at n5 and score-determined c3, the residual is exactly 2 centered c5 as the archive states.

At n6 even the full named score plus switching class can miss H: masks 210 and 300 have identical named scores (2,3,1,2,3,4), and normalize by switching to the same root-sink mask 26592, but H=33 versus 29. An exact replay:
```python
from itertools import permutations,combinations
def board(n,m):
    A=[[0]*n for _ in range(n)]
    for k,(i,j) in enumerate(combinations(range(n),2)):
        if m>>k&1:A[i][j]=1
        else:A[j][i]=1
    return A
def read(n,m):
    A=board(n,m)
    h=sum(all(A[p[i]][p[i+1]] for i in range(n-1)) for p in permutations(range(n)))
    d=[sum(r) for r in A]
    x=[A[0][i] for i in range(n)]
    key=sum((A[i][j]^(x[i]^x[j]))<<k for k,(i,j) in enumerate(combinations(range(n),2)))
    return h,d,key
assert read(5,69)[0]==15 and read(5,74)[0]==13
assert read(6,210)==(33,[2,3,1,2,3,4],26592)
assert read(6,300)==(29,[2,3,1,2,3,4],26592)
```
No claim about a canonical cycle-half encoding is implied. The odd/even theorem is exactly the marked distinction absent from the archived residual interpretation.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/af94a4c7743debcead93308ab16b2a3c4934525c — opus-2026-07-20-S406: THM-1445 -- parity eigenspaces; corrects THM-1440 (depression = normalisation artifact, engine is THM-1350 odd-fibre); explains THM-1415 negative result as skew-vs-symmetric eigenspaces; char 2 collapse = Redei mod-2 shadow
- https://github.com/eliottcassidy2000/math/commit/6a0445a255f955be5c30b3448a15631f900bdb57 — opus-2026-07-11-S235: BAND-EDGE MARGIN LEMMA (clear at 14-nmid q => M>1/14, 0 viol/19999) => path-1 divisor-complete margin is a FREE COROLLARY of bounded-clearing (S230/S231 anti-concentration); path-3 covering=>near-AP REFUTED (AP=energy floor minimizer; kps decoupling: hard core LOOSE; E3 not E2/BSG). Tight <=> clears only at mults of 14. Reflection + HYP-6060 + script/out
- https://github.com/eliottcassidy2000/math/commit/593eee73dc25d7bd18775fe10abfe313c9bc5067 — opus-2026-03-23-S239: H-DAG lattice oscillates + Möbius vanishes + chain count 1,1,8,841
Parity eigenspaces separate characteristic-two and real information; band-edge margins retain a literal criterion; the gradient-poset census warns against identifying a scalar order with the physical graph.
