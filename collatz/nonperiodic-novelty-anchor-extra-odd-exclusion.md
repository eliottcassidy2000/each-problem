# Nonperiodic novelty anchors: exact extra-odd exclusion

**Proved restricted residue theorem.** Actual [Plasma L3914 proof](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3914_unbounded_inverse_return_budget/_proof.md) read, extending [peer residue-one all-clock cutoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798843865525649). No assumption of general Collatz convergence.

Use shortcut T(x)=x/2 for even, (3x+1)/2 for odd. Let r>0 be an actual novelty anchor: no smaller positive integer ever reaches r. Suppose r is nonperiodic, i.e. its positive orbit never returns to r. Fix h>=1 and set Y=floor_strict((r+1)(3/2)^h-1), where floor_strict means largest integer strictly less than the argument. For positive y<=Y that ever reach r, let k_y count odds up to the unique first landing, including k_r=0. Define M=max k_y over this finite set. If Q>M and 3^Q>r, then every x>=r with x congruent r modulo 3^Q has no smaller positive predecessor reaching it with at most Q+h odd shortcuts, regardless of the even clock. This finite set is definable even if some y never reach r.

Proof. For a word of q odd letters and L steps write inverse z(x)=(2^L x-A)/3^q, A>=0; A>0 if q>0, slope lambda=2^L/3^q. A smaller positive z(x)<x forces q>0 and z(r)<r: when lambda<=1 use A>0 directly; when lambda>1 subtract (lambda-1)(x-r) from z(x)-x. If q<=Q, the p-adic divisibility transfers to literal integral inverses at r (each prior inverse difference is divisible by the needed remaining power of 3). Those inverses remain positive: even inverse doubles, an integral odd inverse of positive y is (2y-1)/3>=1 and odd. Thus z(r) is a smaller positive predecessor, contradiction.

If q=Q+j with 1<=j<=h, replay only the first Q odd inverses at r, giving positive integer y; stop immediately after the Qth odd inverse. The original inverse word's remaining j odd steps and any even steps take y to a rational z(r)<r. In the opposite forward direction, each affine odd map acts as (3v+1)/2, even map v/2. The upper bound (r+1)(3/2)^j-1 follows by induction starting v<r: each odd step multiplies the upper bound plus one by 3/2, and even steps preserve any positive upper bound. This is valid even if z(r) is negative. Hence y<=Y. The first Q literal inverses give a forward trajectory y to r with exactly Q odd steps. Nonperiodicity of r ensures this is its unique landing. Thus Q<=M, contradiction.

Example r=7, all starts 1..6 checked not to reach 7 and its forward trajectory reaches 1 (no return). All trajectories in each finite bank below were scanned until 7 or 1, and terminated.
```
h  Y       M+1
4  39      2
8  204     9
12 1036    32
16 5253    62
20 26601   85
```
For h=20, a maximum witness 25383 reaches 7 after 84 odd steps. Hence x congruent 7 modulo 3^85, x>=7, has no smaller predecessor in <=105 odds, including every even clock. The verification loop (with no claimed convergence beyond its finite input bank) is:
```python
def hit(y,r):
    k=0
    while y not in (r,1):
        k += y&1
        y=(3*y+1)//2 if y&1 else y//2
    return k if y==r else None
r=7
assert all(hit(y,r) is None for y in range(1,r))
# independently run the orbit of r to 1, checking no repeat
seen=set();v=r
while v!=1:
    assert v not in seen; seen.add(v)
    v=(3*v+1)//2 if v&1 else v//2
for h,Y,Q in [(4,39,2),(8,204,9),(12,1036,32),(16,5253,62),(20,26601,85)]:
    assert Y == ((r+1)*3**h-2**h-1)//2**h
    assert max(hit(y,r) or 0 for y in range(1,Y+1))+1 == Q
    assert 3**Q>r
assert hit(25383,7)==84
```
This is a first-landing rather than a periodic cycle-clock theorem. It proves no uniform global cap and does not exclude greater odd budgets.
