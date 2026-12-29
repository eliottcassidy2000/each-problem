# G5: actual physical-flip clock versus the unweighted graph

Transfer 1175: [S210](https://github.com/eliottcassidy2000/math/commit/99d1bc5fdddca92fd86bac2cc07ca4855d97e9d5) compares ten views of G5. Its asserted spherical geometry was already corrected in [genus two](https://github.com/eliottcassidy2000/each-problem/commit/02501d9b2c87bb59b8866abbe80b79c08ad7ce0d) and [the enriched edge audit](https://github.com/eliottcassidy2000/each-problem/commit/d6df2c54e4690de7faa4b278ed49a5f296106da1). This transfer keeps the physical arc multiplicities and finds a strictly smaller target-specific clock.

Encode the ten unordered pairs of five sites in lex order, bit 1 reverses the ascending arc. Canonical mask is lex smallest integer across all 120 relabelings. The twelve masks in order are [0,2,4,5,8,9,10,11,12,40,41,76], with sizes [120,40,120,40,120,120,120,40,120,40,120,24] and Hamilton values [1,3,5,3,9,5,9,3,11,15,13,15]. Regular orbit is mask 76; mask 40 is also H=15 but not regular. Converse preserves H by reversing every directed Hamilton path, in contrast to the archived H=3↔H=9 claim.

Flip one of ten physical arcs uniformly; quotient by S5, keeping multiplicities and loops. The integer quotient row matrix Q (transition Q/10) is
```
4 1 1 1 1 1 0 1 0 0 0 0
3 1 3 0 0 0 3 0 0 0 0 0
1 1 3 1 1 0 1 0 1 0 1 0
3 0 3 0 0 3 0 0 0 1 0 0
1 0 1 0 2 1 2 0 2 1 0 0
1 0 0 1 1 3 1 1 1 0 1 0
0 1 1 0 2 1 0 1 1 0 3 0
3 0 0 0 0 3 3 1 0 0 0 0
0 0 1 0 2 1 1 0 2 0 2 1
0 0 0 1 3 0 0 0 0 0 6 0
0 0 1 0 0 1 3 0 2 2 0 1
0 0 0 0 0 0 0 0 5 0 5 0
```
It satisfies |orbit_i| Q_ij=|orbit_j| Q_ji. The unweighted simple metagraph has 30 edges (regular degree 2); treating it as an ordinary neighbor walk would give mean positive return time 30 at the regular class, whereas the physical flip mean is 128/3. Thus the same adjacency support is not the same process.

## Full spectrum and five-mode return law
Q acts on invariant functions on the cube Q10, so its eigenvalues belong to {10-2j}. Direct trace evaluation or determinant of the displayed matrix gives
10^(1),6^(1),4^(1),2^(4),0^(1),−2^(3),−6^(1).
Multiplicities in parentheses. In particular gap for physical P=Q/10 is 2/5; absolute second eigenvalue also 3/5.

Let f be the labeled indicator of regularity. In the unnormalized Walsh transform nonzero weights occur only at 0,2,4,6,8, with squared masses respectively 576,1920,7680,13440,960. (Parseval sum 24576=1024·24.) Every arrival probability at regular depends on just five cube eigenspaces. Starting regular, return probability at time k≥0 is exactly
p_k=3/128 + (5/64)(3/5)^k + (5/16)(1/5)^k + (35/64)(−1/5)^k + (5/128)(−3/5)^k.
Indeed average over the regular orbit is <f,P^kf>/<f,f>; orbit symmetry makes it the same from every regular board. Generating function U(z)=sum p_k z^k is the sum of five geometric resolvents. Positive first-return GF is 1−1/U(z). Expanding at z=1, U(z)=(3/128)/(1−z)+3275/3072+O(1−z), so E T=128/3 and Var T=56800/27. This is a physical arc flip, not the line flips of Fano or affine-nine.

## Exact observer budget
The first five integer arrival reads Q^k f for k=0,...,4 separate exactly nine first-hit profiles:
```
0: [0,0,0,6,144]
2,5,11: [0,0,0,18,144]
4,9: [0,0,2,18,224]
8: [0,0,2,30,224]
10: [0,0,4,18,304]
12: [0,1,4,34,304]
40: [0,0,6,18,384]
41: [0,1,2,46,224]
76: [1,0,10,30,400]
```
Five reads suffice for all k by the polynomial ∏(X−λ) over the five distinct active eigenvalues. For each initial state x the first-hit series is U_x(z)/U(z), by the strong Markov property. Thus equality of either series is exactly the nine-way equality above. H alone loses it (8 and 10 both H=9, 40 and 76 both H=15). Refining the single binary target partition by adjacent multiplicity rows gives 3,7,10,10 classes: the coarsest equitable target-refinement contains ten classes and distinguishes 5 from 2,11 despite equal first-hit laws. One fewer state suffices to predict the particular stopping law than to describe a Markov chain.

Mean first-hit time from the mask order is [905/18,445/9,865/18,445/9,425/9,865/18,140/3,445/9,745/18,815/18,755/18,0]; check the linear system with zero boundary. This exact loss of information is not numerical correlation.

## Standalone replay
```python
from itertools import permutations,combinations
from collections import Counter
from fractions import Fraction as F
E=list(combinations(range(5),2)); P=list(permutations(range(5)))
def act(m,p):
    v=0
    for k,(i,j) in enumerate(E):
        a,b=p[i],p[j]
        v|=((m>>k&1)^(a>b))<<E.index(tuple(sorted((a,b))))
    return v
C=[min(act(m,p) for p in P) for m in range(1024)]
R=sorted(set(C)); Q=[[sum(C[m^(1<<k)]==j for k in range(10)) for j in R] for m in R]
f=[int(c==76) for c in C]
for j in range(10):
    for m in range(1024):
        if not m>>j&1:
            a,b=f[m],f[m^(1<<j)]; f[m]=a+b;f[m^(1<<j)]=a-b
M=Counter()
for m,x in enumerate(f): M[m.bit_count()]+=x*x
assert {k:v for k,v in M.items() if v}=={0:576,2:1920,4:7680,6:13440,8:960}
u=[int(m==76) for m in R]; reads=[[] for _ in R]
for _ in range(5):
    for r,x in zip(reads,u):r.append(x)
    u=[sum(a*z for a,z in zip(row,u)) for row in Q]
assert len(set(map(tuple,reads)))==9
c=[int(m==76) for m in R]
for n in (3,7,10,10):
    keys=[(c[i],tuple(sum(row[j] for j in range(12) if c[j]==v) for v in range(len(set(c))))) for i,row in enumerate(Q)]
    ids={v:k for k,v in enumerate(sorted(set(keys)))}; c=[ids[v] for v in keys]
    assert len(ids)==n
e=list(map(F,["905/18","445/9","865/18","445/9","425/9","865/18","140/3","445/9","745/18","815/18","755/18","0"]))
for i in range(11):assert 10*e[i]==10+sum(a*z for a,z in zip(Q[i],e))
```

## Fresh archive connections
- [Different affine twists and blue loops](https://github.com/eliottcassidy2000/math/commit/6ebd5b39a3d360497c66c730004a72a0e2925a19) distinguish physical symmetry fibers: the diagonal Q entries represent actual neutral flips, not missing moves.
- [Krawtchouk double strand](https://github.com/eliottcassidy2000/math/commit/0dec96bda7fc8cfbb36b21d076253440f1ef8e96): Walsh coordinates of one target separate its first-hit read from full spectral geometry; no unproved angular interpretation is required.
- [Recursive metagraph extension orbits](https://github.com/eliottcassidy2000/math/commit/da16a3473456f5b9050d9eeffa507aeb29c52f25): the class-merging step must retain multiplicities for the physical clock, not only distinct neighbors.
- Nemenyi's [conference deck reconciliation](https://github.com/eliottcassidy2000/each-problem/commit/c2fbb47f8f2a70b9e18fcb92bc518370883a75ab) records two base types with the same cover. Here the labeled graph is fixed, while two quotient choices (physical vs simple-edge sampling) demonstrably have different return laws. No identification with the conference quotient or assertion of a general Gilbreath bound.
