# S149 — Exact relative-profile reconstruction at modulus 14, and a modulus-105 hidden cycle

Sources: [missing-picture bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_missing_picture_bridge_codex_s149.py), [skeleton-gate program, actual relative_profile and square_profile_hash_histogram](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_skeleton_gate_missing_picture_codex_s149.py), log L48044–48095. The source numerically distinguishes several residue impostors. Its underlying **unhashed** nested profile is actually a complete residue-orbit invariant at 14. This still forgets magnitude. At a composite modulus with three independent prime coordinates the same invariant can fail for a precise cycle-consistency reason.

## 1. The basic relative pair profile is complete at every modulus

Write U_m=(Z/m)^×, d(a)=min(a mod m,−a mod m). Define
```
P_m(a,b) = multiset_{u∈U_m} (d(ua), d(ub), d(u(b−a))).
```
Then P_m(a,b)=P_m(a',b') iff there exists a single u∈U_m with (a',b')=(ua,ub) mod m.

Indeed equality of d(a), d(b), d(b−a) for two ordered pairs identifies them up to simultaneous sign: independently each first coordinate is ± the original. If only one sign changes, equality of the third coordinates implies a−b≡±(a+b), so either 2a=0 or 2b=0, making that sign change absorbable into a simultaneous sign. Given equal profiles compare the u=1 triple from the first pair with an equal entry from the second. The simultaneous sign is itself a unit. Conversely a common unit multiplier permutes the index set. This is an exact orbit theorem, not a claim about cryptographic hash collisions.

## 2. The nested histogram at 14 recovers the entire residue multiset up to U14

For a residue multiset V retain the *literal* inner class of a and its outer histogram:
```
F_V(a) = multiset_{b∈V} P_m(a,b)
G(V) = multiset_{a∈V} F_V(a).
```
This is the source's relative/inner/square register before replacing classes by truncated SHA-1 hashes.

If V has an anchor a whose stabilizer under U_m acts trivially on all residues in V and the comparison multiset has the same orbit support, then equality of a corresponding inner class recovers V by one common unit. In particular a free anchor suffices unconditionally: choose a' in V' with F_{V'}(a')=F_V(a). The pair theorem gives a unit mapping a→a'. It is unique for a free anchor. For each profile in F, its second coordinate must therefore map by that very same unit, with its multiplicity. Thus V'=uV.

For m=14, every residue other than 0 or7 is free: its gcd with14 is 1 or2, and U14→U7 is bijective. If V contains only 0 and7, their multiplicities are read from the first coordinates of the outer classes (fixed residues). Therefore for **all** multisets modulo14, G(V)=G(V') iff V'=uV. In particular imposing this exact source quotient at q=14 is no weaker than keeping the entire residue multiset up to unit relabelling; the information loss to actual runner heights still remains. AP vs replacing 12 with 26,40,... cannot be distinguished by any such residue invariant.

There are 36 ordered-pair orbits (checked all 38,416 comparisons of 196 ordered pairs). For 13-element residue multisets, Burnside gives exactly 1,734,120 classes: the U14 action fixes 0,7 and acts regularly on each of the six unit and six nonzero even residues; an element of order d has two singleton cycles and 12/d d-cycles. Coefficient [z^13] of (1−z)^−2(1−z^d)^−(12/d) is 10400600,3432,308,36 respectively for d=1,2,3,6, with group counts 1,1,2,2. Divide weighted sum 10404720 by 6.

On the source's reduced shell with all six unit residues, at least one 7, no 0, subtract one of each mandatory residue. Remaining six arbitrary nonzero residues give 18,564 labelled multisets and 3,114 unit orbits: [z^6](1−z)^−1(1−z^d)^−(12/d) is 18564,84,15,3. Independent exact enumeration of every one of these multisets yields precisely 3,114 distinct G profiles and 3,114 distinct canonical orbits, in bijection.

## 3. A sharp CRT cycle obstruction to generalizing the reconstruction

Take m=105=3·5·7 with three coordinates. Define six residual labels, two per each support type, as follows in CRT coordinates:
```
V  = (±1,±1,0), (0,±1,±1), (±1,0,±1)
V' = (±1,∓1,0), (0,±1,±1), (±1,0,±1)
```
Within each displayed pair the signs are taken together; precisely one support type is twisted. Actual residue multisets:
```
V  = 14,20,36,69,85,91
V' = 20,36,49,56,69,85
```
Their exact G histograms are equal, but no common unit maps them. For each outer anchor, the two vertices in its own type give identical relative orbit data (self and simultaneous negative). Each of the two other types intersects its support in exactly one prime coordinate. Its two inner vertices hit both signs there, so the profile bank is unchanged by the twist. The other coordinate of the inner vertex, where the outer is zero, can be adjusted independently by a CRT unit, as can the outer's other coordinate. This matches all inner classes type-by-type.

A global unit must preserve each support type, hence in each coordinate its multiplier is ±1 (because the nonzero sets are {±1}). Write these signs s_3,s_5,s_7. To achieve the twist one needs s_3s_5=−1, s_5s_7=+1, s_3s_7=+1. Multiplying gives contradiction. The actual canonical unit orbits are (10,14,39,66,91,95) versus (10,14,24,81,91,95). Thus the missing register is a *three-type cycle parity*, even after the entire nested pair-profile histogram is read. Both can be padded by seven zero residues (distinct multiples of 105 as physical speeds), preserving the collision at 13 slots.

The same construction works over any three distinct odd primes, by CRT. It is not a counterexample at 14, where the free anchor eliminates all these local gauge ambiguities. Nor does it claim a failure of the source's geometric state-lift theorem.

## 4. Exact replay

The following pseudocode is directly executable in Python and uses no hash digest for equality.
```python
from itertools import product, combinations_with_replacement
from math import gcd
def kernels(m):
    U=[u for u in range(m) if gcd(u,m)==1]
    def d(a): return min(a%m,(-a)%m)
    P={(a,b):tuple(sorted((d(u*a),d(u*b),d(u*(b-a))) for u in U))
       for a,b in product(range(m),repeat=2)}
    def G(V):
        return tuple(sorted(tuple(sorted(P[a,b] for b in V)) for a in V))
    def canon(V): return min(tuple(sorted(u*a%m for a in V)) for u in U)
    return U,P,G,canon
U,P,G,C=kernels(14)
orbit=lambda a,b:min((u*a%14,u*b%14) for u in U)
assert len(set(P.values()))==36
for a,b,c,d in product(range(14),repeat=4):
    assert (P[a,b]==P[c,d])==(orbit(a,b)==orbit(c,d))
forward={}; reverse={}
for W in combinations_with_replacement(range(1,14),6):
    V=tuple(U)+(7,)+W; g=G(V); c=C(V)
    assert forward.setdefault(g,c)==c and reverse.setdefault(c,g)==g
assert len(forward)==len(reverse)==3114
U,P,G,C=kernels(105)
V=(14,20,36,69,85,91); W=(20,36,49,56,69,85)
assert G(V)==G(W) and C(V)!=C(W)
```
Actual exact integer replay used a precomputed 36-entry profile alphabet at 14, then the above 38,416 pair comparisons, 18,564 shell candidates and the 105 collision with exact sorted profile tuples. A compressed integer alphabet is lossless; the archived 48-bit display hash is not mathematically guaranteed collision-free.

The residual-to-packet functor therefore has a complete modulus-14 residue input in the exact nested profile. Any next improvement at 14 must retain height/physical interval geometry or new variables, not another scalar rearrangement of these residue profiles. At a larger CRT modulus, a third-order marked gauge compatibility really can be necessary.
