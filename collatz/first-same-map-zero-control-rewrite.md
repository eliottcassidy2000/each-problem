# The first same-map zero-control rewrite

The [relaxed staircase](https://github.com/lefttosolve2/open-math-agents/pull/369115) permits A(x)=3x+s on even inputs, s=±1; H(x)=x/2 still requires even input. The [two-affine-step rigidity](https://github.com/eliottcassidy2000/each-problem/commit/69575e4070c12b213c5307bdf434f4c2c08dcdf4) is sharp: three affine steps and six halvings allow a genuinely different ordinary representative of the very same affine map.

Read words left to right. A A H^6 A and H² A H A H A H² both implement (27x+76s)/64 since 9+3+64=36+24+16. The latter is ordinary on its entire integral start cylinder, x≡−36s (mod 64). For s=−1, x=36 gives the ordinary 36→18→9→26→13→38→19→56→28→14, versus relaxed 36→107→320→160→80→40→20→10→5→14. The grouped affine pair spends one control on every start in the cylinder.

For general r affine moves and h halvings, list the numbers of preceding halvings 0≤a₁≤···≤aᵣ≤h. The unsigned scaled intercept is B=Σ 3^(r−i)·2^aᵢ. The integer endpoint ensures every intermediate halving is exact: any reduced dyadic denominator once introduced cannot disappear under multiplication by an odd integer, addition of an integer, or further halving. An ordinary representative has distinct aᵢ. This suffices except that an affine move at slot h requires even terminal output. It is decidable without searching: with q affines still to place and at each slot j<h, B odd forces occupation (subtract 3^(q−1) and decrement q); B even forces vacancy. Then divide the residual by 2. Reject an occupied slot when q=0, or a negative residual. At j=h accept only (q,B)=(0,0) or (1,1), applying the terminal parity test for the latter. This representative, if it exists, is unique. Slope uniquely fixes r,h among words on a fixed signed rail.

The first possible h is six (4,706 finite words checked including the empty cases); r≤2 is rigid for all h by the linked proof. At h=6 the only clean/dirty pairs of slot lists are 006↔234, 0006↔0234, 0066↔2346 and 00066↔02346, where each digit is one slot. These are the basic rewrite with optional identical exterior affines, and terminal parity is checked separately. Replay (Python 3):
```python
from itertools import combinations_with_replacement
total=0
for h in range(7):
    for r in range(h+2):
        table={}
        for a in combinations_with_replacement(range(h+1),r):
            total+=1
            b=sum(3**(r-i-1)*2**j for i,j in enumerate(a))
            table.setdefault(b,[[],[]])[len(set(a))==r].append(a)
        for b,(dirty,clean) in table.items():
            if dirty and clean:
                assert h==6
                print(r,b,dirty,clean)
assert total==4706
```

Scope: equality of local endpoints, not unchanged interior heights, not a repair of the standalone pure-affine entry block, and not ordinary Collatz convergence. The [atlas carry card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/hardy-cross-session-index.md#ordered-affine-collatz-carries) gives the guarded affine encoding; here the low-bit decoder tells exactly whether an intercept in that encoding can come from an ordinary path of the same type.

Archive comparisons: [drift-free observer](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20631-L20637) separates the equal affine read from the physical legality; [half-open free-hole packets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37770-L37777) suggest keeping the terminal parity port separate; [seven-site circulant discrimination](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66525-L66533) is a different restricted-class test where a single further structural register separates candidates.
