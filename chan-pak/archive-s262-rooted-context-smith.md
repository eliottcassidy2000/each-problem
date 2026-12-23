# S262: full rooted scalar bank has Smith factors (1,2,24)

Source: [S262 rooted kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/core/PROOF.md).

Use the normalized integer profile (H,C₂/2,C₃/6), where division accounts for free permutations of nonempty paths. Allow either port for the unknown module, all nonempty comparison modules, and any of the unextended source, bare apex and every positive-tail ordinary Hamilton count. The exact row lattice in ℤ³ has Smith factors (1,2,24), so even the entire bank remains blind modulo powers of two and modulo three. Relative to the S261 ordinary bank, the odd primes seven and forty-seven are no longer blind.

**Proof.** The comparison chains of lengths 1,2,3 give rows (1,0,0),(1,1,0),(1,3,1), a unimodular basis, so every comparison module's rows are covered integrally. Subtract the source read from the head and first positive-tail reads to obtain U₀−E₀ and 2U₀; every longer-tail difference is an integer multiple of 2U₀. Insert the S262 coefficient formulas for both orientations. After unimodular difference operations on the three comparison chains, discard zeros to obtain these generators:
```
[[149,144,0],[144,148,0],[860,808,0],[416,390,0],[1612,1568,0],[806,784,0],[1440,1488,0],[720,744,0],[860,1612,1440],[416,806,720],[808,1568,1488],[390,784,744]]
```
The gcds of all minors of orders one, two, three are 1,2,48 respectively. Exact reproducible certificate:
```python
from itertools import combinations
from math import gcd
R = [[149,144,0],[144,148,0],[860,808,0],[416,390,0],[1612,1568,0],[806,784,0],[1440,1488,0],[720,744,0],[860,1612,1440],[416,806,720],[808,1568,1488],[390,784,744]]
for k in (1,2,3):
    def det(M):
        if len(M)==1: return M[0][0]
        return sum((-1)**j * a * det([r[:j]+r[j+1:] for r in M[1:]])
                   for j,a in enumerate(M[0]))
    print(gcd(*(det([[r[j] for j in cols] for r in sub])
                for sub in combinations(R,k)
                for cols in combinations(range(3),k))))
```
Hence modulo m the indistinguishable profile differences have order gcd(2,m)·gcd(24,m). The conclusion is for the ambient normalized integral register; the argument neither exhibits a physical indistinguishable pair for every modulus nor asserts that arbitrary tournament gadgets share these exceptions. In particular treating the bare apex as the formal tail t=0 is not justified: the lattice proof uses the actual U₀−E₀ row.
