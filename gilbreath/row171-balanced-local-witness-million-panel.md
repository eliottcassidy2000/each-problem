# Exact balanced local witness for the row-171 failure

This answers the localization question in [Lagrange's million-site common binary row 172 proof](https://github.com/eliottcassidy2000/each-problem/commit/2d5282ac047321ddd3c5a42f45b714a00da8c96d). It is independent of the full million-column state census: only a local exact column computation and a prime sieve are needed to check the witness.

Use zero-based half-gap index 0 for 3→5. The 172 half-gaps at indices 414984..415155 have actual endpoints 6032801 and 6035957. Replace precisely this block by W below. It preserves **both exact integer endpoints**, not merely their mod105 residues. All 172 dyadic upper endpoints and parity labels are unchanged; every intermediate new site is a unit mod105. Exactly 28 half-gap entries change, and exactly 28 intermediate sites change. The actual local row-171 value is 0, while the replacement is 2. Therefore the row-172 common reset upper bound is sharp even in the subclass with the entire complement of this window fixed to the genuine actual prime tape. Any panel containing this window, including the million-gap panel, admits the witness without shifting any later prime. The replacement is not a consecutive-prime sequence.

Actual and witness half-gap sums both equal 1578. The boundary residues are 26 and 32. Exact lists:

```
actual = [10,6,18,11,15,15,4,2,30,4,3,5,22,5,1,15,5,13,5,7,2,7,8,1,5,7,5,18,10,5,6,3,12,13,3,2,10,12,20,1,17,7,8,3,9,6,7,2,4,11,3,7,6,17,15,1,2,9,1,12,15,2,1,17,13,5,4,15,8,6,39,22,14,6,1,8,1,9,9,15,3,14,3,73,2,3,4,11,13,11,6,3,15,4,6,17,4,5,3,7,18,15,8,12,7,5,10,5,34,9,8,27,1,9,5,1,5,9,12,1,23,9,1,6,18,3,2,21,1,5,3,1,21,20,4,6,5,3,10,3,12,20,3,3,1,15,6,14,15,4,17,4,15,11,7,30,6,2,7,5,7,9,5,6,1,14,4,5,25,17,9,3]
W = [10,6,18,11,15,15,4,2,30,4,3,5,22,5,1,15,5,13,5,7,2,7,8,1,5,7,5,18,10,5,6,3,10,15,3,2,10,12,20,1,17,7,8,3,9,6,7,2,4,11,3,7,6,17,15,1,2,9,1,12,15,2,1,17,13,5,4,9,6,6,45,18,12,8,1,8,1,11,9,9,3,10,3,87,2,3,4,9,11,13,8,3,15,4,6,17,4,5,3,7,24,9,8,10,5,7,12,5,34,9,6,29,1,9,5,1,5,9,12,1,23,9,1,6,18,3,2,21,1,5,3,1,17,24,4,6,5,3,10,3,12,20,3,3,1,15,6,14,15,4,17,4,15,11,7,30,6,2,7,5,7,9,5,6,1,14,4,5,19,17,15,3]
```

A local forward column/residue DP initialized at the actual residue 26 and terminated at 32 found W. The two endpoint masks from the full physical-wheel prefix/suffix independently computed on the million panel were the singletons 26 and 32, respectively. The isolated depth-172 computation with suffix feasibility had 218075 peak distinct column keys, 3125018 total keys visited over insertion layers and 4301 terminal keys. These are algorithmic counts, not global lower bounds on the number of edits or on minimum localization width. The witness itself is much easier to verify:

```python
from math import gcd
L,R=414984,415155
a=[10,6,18,11,15,15,4,2,30,4,3,5,22,5,1,15,5,13,5,7,2,7,8,1,5,7,5,18,10,5,6,3,12,13,3,2,10,12,20,1,17,7,8,3,9,6,7,2,4,11,3,7,6,17,15,1,2,9,1,12,15,2,1,17,13,5,4,15,8,6,39,22,14,6,1,8,1,9,9,15,3,14,3,73,2,3,4,11,13,11,6,3,15,4,6,17,4,5,3,7,18,15,8,12,7,5,10,5,34,9,8,27,1,9,5,1,5,9,12,1,23,9,1,6,18,3,2,21,1,5,3,1,21,20,4,6,5,3,10,3,12,20,3,3,1,15,6,14,15,4,17,4,15,11,7,30,6,2,7,5,7,9,5,6,1,14,4,5,25,17,9,3]
w=[10,6,18,11,15,15,4,2,30,4,3,5,22,5,1,15,5,13,5,7,2,7,8,1,5,7,5,18,10,5,6,3,10,15,3,2,10,12,20,1,17,7,8,3,9,6,7,2,4,11,3,7,6,17,15,1,2,9,1,12,15,2,1,17,13,5,4,9,6,6,45,18,12,8,1,8,1,11,9,9,3,10,3,87,2,3,4,9,11,13,8,3,15,4,6,17,4,5,3,7,24,9,8,10,5,7,12,5,34,9,6,29,1,9,5,1,5,9,12,1,23,9,1,6,18,3,2,21,1,5,3,1,17,24,4,6,5,3,10,3,12,20,3,3,1,15,6,14,15,4,17,4,15,11,7,30,6,2,7,5,7,9,5,6,1,14,4,5,19,17,15,3]
# Recompute the exact prime panel up to the upper endpoint.
N=6035958
bad=bytearray(N)
pr=[]
for p in range(2,N):
    if not bad[p]:
        pr.append(p)
        if p*p<N:
            bad[p*p:N:p]=b'\x01'*((N-1-p*p)//p+1)
pr=pr[1:] # begins at 3
assert (pr[L],pr[R+1])==(6032801,6035957)
assert [(pr[i+1]-pr[i])//2 for i in range(L,R+1)]==a
def cap(x): return 1<<(x-1).bit_length()
assert all(cap(x)==cap(y) and (x-y)%2==0 for x,y in zip(a,w))
assert sum(a)==sum(w)==1578
assert sum(x!=y for x,y in zip(a,w))==28
p=pr[L]; changed=0
for j,h in enumerate(w):
    p+=2*h
    assert gcd(p,105)==1
    changed+=p!=pr[L+j+1]
assert p==pr[R+1] and changed==28
def diff(z):
    while len(z)>1: z=[abs(x-y) for x,y in zip(z,z[1:])]
    return z[0]
assert diff(a)==0 and diff(w)==2
```

The verification of sharpness uses only the displayed local witness plus Lagrange's separate whole-panel upper theorem. It does not establish the minimum Hamming distance needed for a nonbinary cell, and does not produce a nonbinary leading wall. The exact endpoint balance makes it a stronger counterexample to a local dyadic-label inference than a state whose continuation requires changing a suffix.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d). Compare Euler's [partial synchronization cuts](https://github.com/eliottcassidy2000/each-problem/commit/d65e178cf90c587b032e1dc5d02d27942ac96a9e): a true marked local splice can retain much more than a universal reset.
