# S328 extension: remove skipped 11-phases without increasing the leading dyadic clock constant

Source [S328 Fermat clock memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/FERMAT_CLOCK_MEMORY.md) supplies strong tied order-nine seeds with common four-coordinate optional-slot state. Its cheap phase-bit generator is obstructed at j≡1 mod10 if both counts must stay prime to 99; the original safe-gap repair uses up to three copies for a missing bit. Here one extra pre-seam gives a complementary legal family and restores the unrestricted leading constant log3.

## Two literal families
The first archived tied seed has H values 525,561, deleted-root counts 263,287, and rooted L values 568,607. Apply one seam of length j≥1 to obtain family A:
```
a_j=525+568·2^j, b_j=561+607·2^j.
```
Its exact shared clock q_A(j)=Θ(3^j), and paired opposing choices across j<l give H ratio (b_j/a_j)/(b_l/a_l) with first differing bit j since 525·607−561·568=27 is odd. Both counts are prime to 99 iff j ≠1 mod10, as in the source.

For family B, first apply a common Fermat seam of length 4 to the **same** two strong seeds. S328's exact four-state recurrence preserves their common clock and order and leaves them ready for any further common ordered seam. Their updated H,L are computed by H'=H+2^4L, L'=2^5 L−H(A−v):
```
(a,b)=(9613,10273), (L_a,L_b)=(17913,19137).
```
Apply a second common seam of length j≥1. The new counts are
```
a'_j=9613+17913·2^j, b'_j=10273+19137·2^j.
```
The cross determinant is −56268, with 2-adic valuation exactly 2. Therefore opposing choices across j<l give first differing bit j+2: subtract the cross products, factor 2^j(2^(l−j)−1), and divide by odd denominators. Every pair of same-order variants has exact common Q=q_B(j)=Θ(3^j) because the fixed first seam is merely a new tied source with positive R⁺(2), and the old formula reads 2^{j+1}Q+2(3^j R⁺−R⁻).

At every j≥1 both B counts are 1 mod3. Mod11 their residues over j mod10=0,...,9 are
```
a': (4,9,8,6,2,5,0,1,3,7)
b': (7,4,9,8,6,2,5,0,1,3).
```
Hence B is safe precisely j not≡6,7 mod10; its *effective bit index* t=j+2 is safe precisely t not≡8,9 mod10.

## All bits with one opposing switch, no skip

For each effective bit t≥2 choose a single opposing pair as follows:
- if t mod10 is 0,1,3,4, use B with lengths j=t−2 and j+1;
- otherwise use A at lengths t,t+1.

In the first case t≥3 (because t=2 is not in the listed residues), so j≥1; both t and t+1 are safe for B. In the second case t and t+1 are not 1 mod10, hence safe for A. Every binary option is strong separately, and the two alternatives of a given opposing pair (plus/minus vs minus/plus) have identical total order and Q. Their ordinal combination is physical, but not necessarily strong.

Seed the units mod4 with the literal equal-Q 373/379 switch from S328; both H counts are prime to 99. For each t=2,...,e−1 include once the above opposing pair. The ratio is 1 modulo 2^t and not modulo 2^(t+1). Choosing the baseline of every remaining pair first and setting each bit inductively constructs all 2^(e−1) unit residues modulo 2^e, exactly one choice per residue. Every possible H is coprime to 99 and the total tournament order is common across choices. Since q_A(j),q_B(j) are uniformly Θ(3^j) and the shift by two is constant,
```
log Q = (e²−4) log3 + O(e).
```
Indeed sum of t and t+1 over t=2..e−1 is e²−4, while using B subtracts four from that index sum for each selected bit (absorbed into O(e)). This recovers the *same leading constant as the unrestricted cheap family*, without repeated gaps. It is a concrete refinement over the archived safe O(e²) statement, not a global optimality proof for all source alphabets.

For fixed D=3^f11^g>1, raise each opposing choice to λ(D) by taking that many identical copies. Every ratio then equals one mod D and its dyadic first bit shifts by one (v₂λ(D)=1). Seed all units at 8D with S327's physical equal-clock orbit. The subsequent one-stage-per-bit construction consequently gives leading logQ=λ(D)e² log3+O_D(e), maintaining unit H at all primes. This does not claim efficiency in D or strongness for the whole ordinal source.

## Exact checks
```python
from math import gcd
def v2(x):return (abs(x)&-abs(x)).bit_length()-1
for t in range(2,100):
    alt=t%10 in (0,1,3,4)
    a,b,L,R=(9613,10273,17913,19137) if alt else (525,561,568,607)
    j=t-2 if alt else t
    h0,h1=a+L*2**j,b+R*2**j
    g0,g1=a+L*2**(j+1),b+R*2**(j+1)
    assert all(gcd(x,99)==1 for x in (h0,h1,g0,g1))
    assert v2(h1*g0-h0*g1)==t
```
Three archive roots: S328 four-coordinate Fermat memory, S326 exact dyadic source switches, S327 exact clock budget. Kaczynski's joint primary reachability and Lagrange's minimal actual Pell guard return both warn that complete programming should price the actual missing phases; here a changed ready seed fills every missing phase at the original leading cost. Not unrestricted Chan–Pak.
