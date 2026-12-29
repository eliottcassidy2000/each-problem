# Ternary equal-clock Collatz trails: exact shape bank

By the [two-ended physical bound](https://github.com/eliottcassidy2000/each-problem/commit/eb212223a4d6a6cd5af5e5b216eb4b8ec837f6dd), every primitive cycle using exactly three equal-clock block types is a cyclic word with no repeated directed consecutive pair, of length at most nine. Up to cyclic rotation and renaming the three types, the complete bank is
```text
3: 012
4: 0012 0102
5: 00102 00112 00121
6: 001022 001102 001122 001221 010212
7: 0010212 0011022 0012021 0012102
8: 00102112 00102122 00102212 00110212 00112021 00120221 00121102
9: 001021122 001022112 001102122 001120221
```
There are 26 shapes. None at length four or five is possible for a positive integer cycle, leaving at most 21 shapes. The possible length-three word is not excluded here.

At length four, 0012 has a rotation agreeing in one position, so its other three positions constitute a contiguous permuted window. Apply the [short-window obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7dc5665104ff2de67d6e4371dd270ddffc4314ff). For 0102 compare the rotation 0201: the numerator difference is, up to sign, EB(E²−B²)(N_1−N_2), with E=2^K and B=3^h. Since E⁴−B⁴ must divide it and is coprime to EB, E²+B² must divide N_1−N_2. This is impossible by the strict numerator-width bound EB/4 and distinct block types. All three length-five words have a nontrivial rotation agreeing at one position (offsets 1,1,1 respectively in the displayed representative words), and so the four-slot window obstruction applies. The same local-window test does not eliminate the listed length-six through length-nine shapes.

The full finite replay is:
```python
from itertools import product
def canon(s):
    key={}
    return tuple(key.setdefault(c,len(key)) for c in s)
for n,z in zip(range(3,10),[1,2,3,5,4,7,4]):
    bank=[]
    for s in product(range(3),repeat=n):
        if len(set(s))!=3: continue
        if len(set(zip(s,s[1:]+s[:1])))!=n: continue
        if s!=min(canon(s[i:]+s[:i]) for i in range(n)): continue
        bank.append(s)
    assert len(bank)==z
    print(n,bank)
```
This uses necessary physical conditions and finite symbolic exclusions, not a test of whether any remaining shape is realized by a positive Collatz cycle.
