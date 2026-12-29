# Seven-site self-converse physical coordinate rank is 11, not 9
Source [mac-mini S85](https://github.com/eliottcassidy2000/math/commit/dea5e1b6abc48d7c8eb9d94b96a52b78462d4cee). The archived physical-coordinate rank conjecture predicted9 from the half-address dimension. At n7 in the fixed-spine 15-coordinate physical tile cube, all 88 self-converse classes require 11 free coordinates. Exactly seven rank11 faces suffice, given by (fixed-bit mask, fixed-one mask):
[[1346,0],[1352,0],[4358,0],[6180,0],[9288,0],[10280,0],[12322,0]].
Every face of dimension7,8,9,10 fails. The dimensions≤6 have too few points. The rank-seven reflection-orbit chart uses coupled flips, and cannot be identified with physical coordinate faces. In fact affine subspaces (which permit paired toggles) already achieve rank7. This supplies an exact separation of 4 dimensions.

Replay (use full 21-bit orbit array and E from transfer3036). Build bank for each SC class by checking orbit[y]==orbit[y xor ((1<<21)−1)] for physical x. Every bank contains all x in that class. Sort 88 banks by length; for fixed-coordinate mask f of Hamming weight 15−d, candidate fixed-one masks b need only range over x&f from smallest bank. Accept iff every bank has some x with x&f=b. Iterate d=7..11. Pseudocode:
```python
banks=sorted(SC_banks,key=len)
for d in range(7,12):
    wins=[]
    for f in range(1<<15):
        if f.bit_count()!=15-d:continue
        for b in {x&f for x in banks[0]}:
            if all(any(x&f==b for x in bank) for bank in banks):
                wins.append((f,b))
    print(d,sorted(wins))
```
Independent integer orbit-BFS and fixed-submask replay gave the listed seven winners. This concerns fixed-spine physical coordinate faces, not unrestricted arbitrary arcs or general affine subspaces. The mere parity skeleton supplies no rank lower bound without specifying allowable directions.