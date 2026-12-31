# S5 transfer: exact two-clock stranger-decoupling and the bounded periodic correction

Source: [June 15 S5](https://github.com/eliottcassidy2000/math/commit/481a1eb574c631a1909def10a2aae6cf422fcb8c) and [sliver reflection](https://github.com/eliottcassidy2000/math/blob/481a1eb574c631a1909def10a2aae6cf422fcb8c/07-reflections/the-sliver-between-the-best-tools-and-the-exact-value.md). It proves Weyl decoupling for the growing outsider but warns of finite resonances. The [earlier all-dilation transfer](https://github.com/eliottcassidy2000/each-problem/commit/e9ebeb5208685c19e67955ddc0e8a37ed5ac7b74) already proves exact global minimum 7/1716 for the primitive interior-drop AP family and the undilated minimum 1543/294294. The new theorem is the exact correction at every height and dilation, including an exact-zero layer, not a reannouncement of those minima.

Let I⊂R/Z be the safe set of a fixed finite integer core A at threshold1/14, written as a finite disjoint interval union (l_i,u_i). Let S=d A ∪ {r}, gcd(d,r)=1, r not in d A, with positive d,r. Let L(S) be its safe measure. Write a=floor(d/7), f=(d mod7)/7 and c=0 if a even, 1/2 if a odd. Define the 1-periodic primitive G_f by G_f(0)=0 and derivative 1[||x||≤f/2]−f almost everywhere. Explicitly on [0,1],
```
G_f(x)= (1−f)x           (0≤x≤f/2),
        f(1/2−x)        (f/2≤x≤1−f/2),
        (1−f)(x−1)     (1−f/2≤x≤1).
```
For f=0 take G=0. Then
```
L(S)=(6/7)|I| + C(d,r)/(dr),
C(d,r)=−Σ_i [G_f(r u_i−c)−G_f(r l_i−c)].
```

**Proof.** Under uniform t use x=dt mod1 and uniform independent h∈{0,...,d−1}, with t=(x+h)/d. Since gcd(d,r)=1, the outsider phases modulo1 run through the translate of the d-grid. The number of grid points in its bad arc is the number of integers in the moving interval [−rx−d/14,−rx+d/14], away from the finitely many endpoints. This has length d/7=a+f: it contains a integers or a+1. When a is even, the upper count holds exactly on the ball ||rx||<f/2; when a is odd it holds on ||rx−1/2||<f/2. This follows by translating the endpoints past the neighboring integers; the center of a centered interval containing an odd number of integer sites is integral, and for an even number it is half-integral. Thus the conditional safe fraction is 1−a/d−(1/d) indicator. Integrating over I and writing indicator=f+G'_f establishes the formula.

**Consequences.**
- If 7|d, then f=0 and L(S)=(6/7)|I| exactly, for every coprime outsider r. This gives an exact all-height decoupling layer, not merely a limit.
- If I has h components, |C(d,r)|≤h f(1−f) because G_f's oscillation is f(1−f). So the actual error is O(1/(dr)), with a coefficient vanishing at d≡0 mod7. The previous separate one-clock Weyl argument had an O(1/r) cutoff.
- For fixed core with endpoints in P^(-1)Z, C is doubly periodic in d mod14 and r mod P; the formula applies only on actual gcd(d,r)=1 cards. Moreover C(d,−r)=−C(d,r) by oddness about0/half-period. For d not divisible7, C(14−d,r)=−C(d,r), since the new bad arc is the complement of the old shifted high-count arc. Both identities extend using periodicity/zero layers.
- A residue r₀ mod P admits arbitrarily large representatives coprime to a fixed d iff gcd(r₀,gcd(d,P))=1; for the remaining prime divisors of d avoid one residue of the progression index by CRT. Thus the scaled correction along any fixed d has a completely finite exact range, restricting the r-residue bank by this criterion.

## Exact coefficient deck at the historically extremal core

For C_6={1,..,13} minus {6}, the four safe intervals have endpoints on the minimal common denominator P=24024, with numerators
```
(3828,3861), (4147,4212), (19812,19877), (20163,20196).
```
Their measure is 7/858 and the baseline is 1/143. The following table gives the amplitude max |C| over the full residue bank r mod P, and number of exact-zero residues. The complementary d classes have the same amplitude and opposite correction. This deck is evaluated before a specific d's coprimality filter, so a displayed extremizer can be inaccessible for some d.
```
d mod14 (paired)   max |C|    # zero residues
 1,13               479/1001       12
 2,12               794/1001       12
 3,11               135/143        12
 4,10               932/1001       10
 5, 9               768/1001        4
 6, 8               466/1001        8
 7, 0                 0         24024
```
Independent replay additionally restricted residues to gcd(r,gcd(d,14))=1, the necessary compatibility across the two residue banks. For d=1,...,6 the amplitudes become respectively 479/1001, 775/1001, 135/143, 1819/2002, 768/1001, 905/2002; zero counts respectively 12,4,12,0,4,0. Reflected classes agree in amplitude. A fixed actual d can impose further restrictions via gcd(d,P). Every nonzero pair has equally many positive and negative residues. In particular the finite resonance correction generally does not have one sign, and the zero layer at a multiple of seven cannot be inferred from the size of the speed alone. For d=2,r=63 and 69 the formula reproduces 7/1716; d=1,r=98 gives 1543/294294.

Replay (integer arithmetic).
```python
P=24024
I=[(3828,3861),(4147,4212),(19812,19877),(20163,20196)]
from fractions import Fraction as F
def G(v,s):
    v%=P
    if 14*v<=s*P: return 2*(7-s)*v
    if 14*v>=(14-s)*P: return 2*(7-s)*(v-P)
    return s*(P-2*v)
def C(d,r):
    s=d%7; c=(d//7%2)*(P//2)
    return -sum(G(r*b-c,s)-G(r*a-c,s) for a,b in I)
for d in range(1,15):
    V=[C(d,r) for r in range(P)]
    assert max(V)==-min(V)
    assert all(V[r]==-V[-r%P] for r in range(P))
    print(d,F(max(V),14*P),V.count(0))
```
This comprises 336,336 exact integer coefficient reads on the named deck. It is a stronger exact correction than a stranger limit, but not a general assertion that other cores can be discarded or that the original signed-relation series converges absolutely. It also does not assert that phase-shifted Riesz products on all general speed sets attain a uniform bound.
