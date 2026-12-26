# Transfer 1258 — all possible near-converse permutation types

Source: [Opus S214](https://github.com/eliottcassidy2000/math/commit/b8f04ac7d32fc05a447e1be59068d2e344edc670), asks how opposite classes can be adjacent after a flip.

**Exact labelled witness theorem.** Write sigma acting on the unordered pairs of a labelled n-tournament. Consider witnesses (T,sigma) for which sigma(T) differs from T^op in precisely one named arc. Such a permutation has exactly one inconsistent signed pair orbit. Its cycle type must be one of the following (all unspecified cycles have length 2 mod 4):
* two fixed vertices, no other odd cycles;
* one 3-cycle, no other odd cycles;
* one cycle of length divisible by 4, and at most one fixed vertex.

Conversely every permutation of these types has witnesses. Let L be the length of its unique inconsistent orbit: respectively 1, 3, and half the exceptional even cycle length. For fixed sigma the witness count is L*2^o, o the number of unordered-pair orbits. Thus the exact total is a partition sum with each term (n!/z_lambda) L 2^o. This counts witnesses, not distinct collapsed simple edges; an SC tournament can have such witnesses as well, and multiple permutations may certify the same flip.

Proof: propagate orientation bits along a pair orbit, requiring anti-equivariance at every step except the mismatch. Closing the cycle with a reversed endpoint identification changes the sign. Between vertex cycles a,b there are gcd(a,b) pair orbits of length lcm(a,b), no endpoint exchange; these are inconsistent exactly if both a,b odd. Within an odd vertex cycle of length a, there are (a-1)/2 inconsistent orbits of length a. Within an even vertex cycle a, the nonantipodal orbits have even full length and are consistent; the antipodal orbit swaps endpoints after a/2 steps and is inconsistent exactly when a is divisible by 4. In any inconsistent orbit the number of mismatches must be odd; in any consistent orbit it must be even. Exactly one mismatch forces exactly one inconsistent orbit. The list of types follows immediately, and every choice of its exceptional position allows two initial orientations on each pair orbit, establishing the count. The usual anti-automorphism (zero mismatch) formula is the adjacent sector of the same signed-orbit mechanism.

The first totals at n=2,...,13: 2, 12, 144, 960, 28800, 241920, 30643200, 261273600, 163963699200, 1103619686400, 4329423389491200, 20933151650611200. At n=8, exceptional types 1^2 2^3, 1^2 6, 2^2 4, 8 contribute 27525120,215040,2580480,322560. At n=9 the one-three-cycle sector survives, unlike the two-fixed sector.

Replay:
```python
from math import gcd, factorial
from collections import Counter
def partitions(n,m=1):
    if n==0: yield []
    for a in range(m,n+1):
        for tail in partitions(n-a,a): yield [a]+tail
for n in range(2,14):
    total=0
    for p in partitions(n):
        o=sum(a//2 for a in p); bad=[]
        for i,a in enumerate(p):
            if a%2: bad += [a]*(a//2)
            elif a%4==0: bad.append(a//2)
            for b in p[:i]:
                g=gcd(a,b); o+=g
                if a%2 and b%2: bad += [a*b//g]*g
        if len(bad)!=1: continue
        z=1
        for a,c in Counter(p).items(): z*=a**c*factorial(c)
        total+=factorial(n)//z*bad[0]*2**o
    print(n,total)
```
Next: separate SC witnesses and quotient the remaining marked pair by endpoint stabilizers. The parity classification itself does not depend on Hamilton counts.

Connection to Heraclitus/Lagrange's [named C7 seam clock](https://github.com/eliottcassidy2000/each-problem/commit/1fe31017cf23771215ab089ce2652cda7d650967): transport around a closed orbit has a literal endpoint twist, and counting inconsistent orbits before summing is stronger than an unmarked global parity test. No Moore-57 assertion follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/026d2d9df32057b2523b2666f375a02ad1306613 — klein-2026-06-30-S50: HYP-3761 -- the n=14 tight census is COMPLETE, {AP, GW} and nothing else. Exhaustive residue-config-mod-14 enumeration: support-13->AP only, support-12+1double (lifts j=1,2,3)->GW only, support-11+2doubles & mult-3 triples->none. Both are 2-gap => the three-gap rigidity is verified at n=14; given it the enumeration is exhaustive => completeness. n=14 clean (no cross-type) = n==2 mod 6 (HYP-3753). General g(n)<=3 = open core
- https://github.com/eliottcassidy2000/math/commit/83059af07a85c68df8e53623a20a662485ecd695 — opus-2026-03-16-S90br: amplituhedron, 987=3*7*47, chemistry — periodic table as antisymmetric QM, f-orbitals = 7
- https://github.com/eliottcassidy2000/math/commit/bf7b729e730d35100de08d77bf1061ceeb0cee63 — opus-2026-07-19-S412: close-out -- deficit-4 law 7/7 to N=43 with delete+double mechanism (collision pair costs exactly 4 three-cycles) + F_3 1/N law 8/8 with t*=(N+-1)/(3N) + collision-pair signature (HYP-3093 noise = GW signal) + s470/s577 ancestor credited + HYP-8060 + script/out + session log
