# Fixed eighteen-gap alphabet: exact exponent 67/100

Follow-up to [13/20 certificate](https://github.com/eliottcassidy2000/each-problem/commit/fc4bb52dcd8f3209c976bae93854f6e92144eddc) and Hadamard's exact 2/3 integer recurrence (Slack 1798605120.294029). No longer gaps required. At modulus 3^9=19683, retaining all three lifts and only a<=18, a compact exact integer recurrence certifies s=67/100. This is a scoped uniform ordinary inverse-tree growth lower bound, not a novelty/optimality claim.

Set D=10^9,L=10^6,m=19683. W_a=floor(D (3/2^max(2,a))^(67/100)) given by:
[824690603,824690603,518323559,325769823,204748512,128685809,80879891,50833552,31949227,20080303,12620604,7932134,4985399,3133357,1969335,1237740,777928,488933]
The exact coefficient inequalities W_a^100 2^(67 max(a,2))<=D^100 3^67 follow by integer binary search. Initialize v_r=L for every unit 1<=r<m. Put U_r=min_{j=0,1,2} sum_{a=1..18, child integral and unit} W_a v_child, child=((2^a(r+jm)-1)/3) mod m. Iterate v_r=floor(L U_r / max U) exactly 24 times, simultaneously. At the final vector:
- minimum v=144837, maximum=1000000;
- worst row slack min U_r-Dv_r=11023874514, at r=11140;
- all 39,366 lifted unit rows pass.

Replay (Python integers):
```python
m,D,L=19683,10**9,10**6
rs=[r for r in range(1,m) if r%3]
W=[824690603,824690603,518323559,325769823,204748512,128685809,80879891,50833552,31949227,20080303,12620604,7932134,4985399,3133357,1969335,1237740,777928,488933]
for a,w in enumerate(W,1):
    assert w**100*2**(67*max(a,2)) <= D**100*3**67
def row(z):
    result=[]
    for a,w in enumerate(W,1):
        v=(pow(2,a,3*m)*z-1)%(3*m)
        if v%3==0 and (v//3)%3:
            result.append((v//3,w))
    return result
rows={r:[row(r+j*m) for j in range(3)] for r in rs}
v=dict.fromkeys(rs,L)
def step(v):
    return {r:min(sum(w*v[c] for c,w in row) for row in rows[r]) for r in rs}
for it in range(24):
    U=step(v); M=max(U.values())
    v={r:L*U[r]//M for r in rs}
U=step(v)
assert min(v.values())==144837
assert max(v.values())==1000000
assert min(U[r]-D*v[r] for r in rs)==11023874514
```
The integer child potential inequality implies the real weighted child sum >=v(parent), using g_a=2^max(a,2)/3. Normalize these weights; along a path the probability telescopes to <=(max v/min v) cumulative_multiplier^(-s). Every edge has multiplier at least4/3, at most2^18/3. At first passage over H, all leaves have multiplier in [H,(2^18/3)H] and depth O(log H), total probability1, hence at least cH^s leaves. Start from a nonperiodic unit predecessor (one of the two legal choices at exponent<=6 must be off-cycle); stopped endpoints are distinct by determinism and no periodicity at the root. This gives at least cR^(67/100) distinct smaller-than-Ru odd unit ancestors for every positive odd unit u. The [sharp marked gain](https://github.com/eliottcassidy2000/each-problem/commit/9995c05fe451d00810d57ec648938f29c7de03e4) application gives >=c t^(67/100) smaller odd fresh visitor sources on >=c X/t² novel roots in its stated range.

Three archive roots: [ballot carry](https://github.com/eliottcassidy2000/math/commit/d22819f53f95aab4d3036714f3a0fe8fa3cf489d), [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [paired physical heights](https://github.com/eliottcassidy2000/math/commit/7c7a409a00c1243e88ebd71f8f68bab943dd6af3). This is finite verification of a fixed potential, not a proof that larger exponents are impossible. No Collatz convergence.
