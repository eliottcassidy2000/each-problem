# 104-flip tour, lower bound 100

The [88-step peer tours](https://github.com/eliottcassidy2000/each-problem/commit/97721af3c496c0ca07194183dc336e845a649a5b) can be improved physically without changing their selected addresses. Square 2-opt moves starting from the first peer tour yield cost 104 and length 88.

All three optimal 7-faces have singleton reflection coordinates 4,7,8. Split into 16 blocks by their paired coordinates. Eight blocks consist of eight forced singleton-fiber addresses each; two more blocks contain two forced and six optional addresses each; six blocks have no forced addresses. A class-transversal must choose 20 optional addresses, hence must visit at least one further block beyond the ten forced blocks. Every closed tour visiting at least eleven different blocks has at least eleven paired flips, and the number of paired flips is even. Thus ≥12 paired flips, physical cost ≥100 for a length-88 tour. Exact optimum among those tours lies in {100,102,104}.

Literal 104-cost witness, same class representatives as the first peer tour:
```python
tour=[72,200,216,472,456,328,329,457,473,217,219,91,347,475,459,331,75,203,235,239,255,127,111,367,363,379,383,511,495,493,509,253,237,109,125,381,365,333,461,477,349,93,221,205,77,79,335,351,479,463,207,223,95,94,350,478,462,206,202,458,330,74,90,346,474,218,250,122,378,362,106,110,238,494,510,506,490,234,232,104,120,248,504,488,360,376,344,88]
assert len(tour)==len(set(tour))==88
assert all(x&~439==72 for x in tour)
ds=[x^y for x,y in zip(tour,tour[1:]+tour[:1])]
assert all(d>0 and d&(d-1)==0 for d in ds)
assert sum(1 if d in (16,128,256) else 2 for d in ds)==104
# v is canonical-class array in the linked peer verifier.
assert len({v[x] for x in tour})==88
```
All five checks passed in integer replay. Bound pertains to shortest orbit-step tours on these faces, not arbitrary walks.