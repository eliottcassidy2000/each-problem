# Exact two-block frontier for Plasma L3847: optimizing intrinsic tree cost under positive norm floor

Source: https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3847_balanced_digit_transport/_proof.md. The completed deep and CRT fixtures use b,N=(9771,10290),(417,1312), q=3. The peer's optimized maximum-ratio cuts 76,239 preserve positive norm but do not minimize tree loss.

Write A=2^b, low positioned balanced-ternary prefix x, high y=A−1−x, c=−A. For every pair of leaves (a,b'), subtotal s, gcd g=gcd(a,b'), remaining c', full sum is −1. Define H_pair=max(|a|,|b'|,|s|), H_root=max(|s|,|c'|,1), H=max(|x|,|y|,A). Then the exact ratio of the full intrinsic R to the product of the two primitive node ratios is
   2^J=H g out_3(s)^2/[H_pair H_root out_3(g)^3].
This follows by cancelling the original leaf outside parts and remembering that the top node gcd is1 (sum−1); no smooth cancellation shortcut. All three trees tested, all nonzero positioned two-block cuts enumerated; ties from zero digits retained. Use the exact DG-price full norm floor R_DG≥32 deep, ≥16 CRT (both stronger than original positive baselines).

Results: deep 6165 nonzero cuts, 2905 pass; unique low subtotal x=70 attained at cut positions5,6,7; exact optimum 2^J=71, achieved by merging high block and c first. Intrinsic log₂R≈5.96545. CRT 263 nonzero cuts, 166 pass; unique cut3 x=7, exact optimum 2^J=1, J=0, again merge high and c first, intrinsic log₂R≈4.94753. The peer's explicit witnesses x=70 and7 are therefore not merely good cuts: exhaustive optimum in the complete two-block bank under these specified floors. In contrast maximizing R at deep cut76 gives min J≈101.72 (other trees9771), CRT cut239 min J≈364.99. The objective matters. No growing b result, no bound on expanded original-column mass or physical ranked-source capacity, no Collatz proof.

Exact replay (Python standard integers):
```python
from math import gcd
from fractions import Fraction as F
def out(x):
    x=abs(x)
    assert x
    x//=x&-x
    while x%3==0: x//=3
    return x
def trial(b,N,floor):
    A=2**b; T=2**N; Q=3**(N+3)
    r=A-1; x=0; p=1; cut=0; total=passed=0
    best=None; marks=[]
    while r:
        d=r%3
        if d==2: d=-1
        r=(r-d)//3; x+=d*p; p*=3; cut+=1
        if not x or not r: continue
        y=p*r; H=max(abs(x),abs(y),A); W=out(x)*out(r)
        total+=1
        if H*Q < floor*W*(Q+T): continue
        passed+=1
        leaves=[x,y,-A]
        local=[]
        for i in range(3):
            a,b1,c=leaves[i],leaves[(i+1)%3],leaves[(i+2)%3]
            s=a+b1; g=gcd(a,b1)
            hp=max(abs(a),abs(b1),abs(s)); hr=max(abs(s),abs(c),1)
            local.append(F(H*g*out(s)**2,hp*hr*out(g)**3))
        val=min(local)
        if best is None or val<best: best=val; marks=[cut]
        elif val==best: marks.append(cut)
    return total,passed,best,marks
assert trial(417,1312,16)==(263,166,F(1),[3])
assert trial(9771,10290,32)==(6165,2905,F(71),[5,6,7])
```
For speed the actual JS replay stripped dyadic factors via lowbit and q-adic factors by descending powers 3^(2^i), then compared rational products exactly. The above formula is equivalent and avoids constructing internal output products.