# S305: exact cap-three stopping time 51 on a full infinite dyadic cylinder

[Archive S305](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session305_collatz_core_changes_20261113/CAP4.md) gives a cap-four mixed-sign, hole-safe uniform descent of ≤26 odd edges and rules out cap two, while leaving cap three open. We give a substantially longer **exact cap-three obstruction and matching route**, holding on an infinite residue cylinder. Cap-three uniform boundedness still not decided.

## Statement

Let

    r = 0x6dd7c56c41eee232e0b5 = 518718222426456091451573.
    n ≡ r (mod 2^82), n>0.

Use the mixed signed odd update x→(3x+s)/2^a, s=±1, a=v2(3x+s) restricted to 1,2,3. **Every strict first descent below n requires at least 51 odd steps**, even without excluding 7,21 or bad reverse ladders. Conversely a concrete 51-step word attains descent on this entire cylinder and all its odd endpoints and reverse ladder odd counts avoid 7 and 21. Thus the cap-three hole-safe minimum stopping time is exactly 51 for every positive source in this cylinder.

This contrasts sharply with the existing uniform cap-four upper bound 26. It is a finite certified obstruction to shorter cap-three compilers, not a proof that cap three lacks a uniform bound.

## Complete affine tree on the cylinder

After t moves write x=(p·n+b)/2^A, p=3^t. Starting (A,b)=(0,0), for s=±1 the new numerator has coefficient p'=3p and b'=3b+s2^A. Its valuation relative to the old denominator is read from p'r+b'. As every relevant exponent satisfies A+4≤82 at the parent, the residues through the fourth possible valuation are fixed on the whole cylinder: accept exact increments a=1,2,3, reject a≥4. Two paths with the same (A,b) at the same depth are identical affine functions on every source in the cylinder and have exactly the same permitted descendants.

The independent exhaustive verifier below retains **all** distinct pairs, with no search pruning except this exact equality. It gives 879,164 admitted outgoing affine edges and 631,528 cumulative noninitial distinct states through depth 50, including the 129,073 states at depth 50. At every noninitial state

    p−2^A > 0 and −b < 42(p−2^A).

In fact the maximum intercept threshold −b/(p−2^A) is
174143268941222862709109 / 4208579350958186444225 <42,
attained at depth48, A=76. The maximum A at depth50 is79. Therefore x>n for all these states and every positive n in the specified cylinder (the least positive representative r already exceeds 42). Positivity also follows inductively, so the odd maps are well-defined. We allowed all cap-three signs whether or not a ladder is hole-safe, so the lower bound applies a fortiori to the guarded language.

## Explicit first-descending word

Encode a minus edge of valuation 1,2,3 by digits 0,1,2, respectively; plus by 3,4,5. The word is

    033201000340003333343522201230031020310203102031541

It has 51 moves, cumulative exponent81, affine endpoint

    (2153693963075557766310747 n − 4172963215331617029211991) / 2^81.

The leading coefficient is less than 2^81 and intercept negative. Each prefix's exact valuation is checked mod2^82 (even the final numerator's parity is determined), so the same word works on every n in the cylinder. The endpoints are affine increasing in the start; starting at r, the final value is 462046672364587887113645, and the maximum odd endpoint is 80853340318993425490771421. Every positive input in the cylinder is ≥r, and every prefix endpoint at r is >12. Therefore the hole-safe reverse ladder condition follows also from S305's explicit bad-ladder classification, or directly from 2^i m−s>21 for m>12 and i≥1. This certifies length exactly 51, not just a bad finite sample.

## Independent Python replay

```python
from fractions import Fraction
r=0x6dd7c56c41eee232e0b5
K=82
Q={(0,0)}
p=1; tot=edges=0; threshold=Fraction(0)
for t in range(1,51):
    p*=3; R=set()
    for A,b in Q:
        assert A+4<=K
        for s in (-1,1):
            B=3*b+s*(1<<A)
            y=p*r+B
            assert y>0 and y%(1<<A)==0
            a=((y&-y).bit_length()-1)-A
            assert a>=1
            if a>3: continue
            AA=A+a
            D=p-(1<<AA)
            assert D>0 and -B<42*D
            threshold=max(threshold,Fraction(-B,D))
            R.add((AA,B));edges+=1
    Q=R;tot+=len(Q)
    if t in (10,20,30,40,50):
        assert len(Q)=={10:12,20:133,30:1301,40:13127,50:129073}[t]
assert tot==631528 and edges==879164
assert threshold==Fraction(174143268941222862709109,4208579350958186444225)<42
assert max(A for A,b in Q)==79
word="033201000340003333343522201230031020310203102031541"
p=1;b=A=0;peak=r
assert len(word)==51
for d in map(int,word):
    s=1 if d>=3 else -1;a=1+d%3
    p,b,A=3*p,3*b+s*(1<<A),A+a
    assert A<K
    y=p*r+b
    assert y%(1<<(A+1))==1<<A
    m=y>>A
    assert m>12
    assert all((m<<i)-s not in (7,21) for i in range(1,a+1))
    peak=max(peak,m)
assert (p,b,A)==(2153693963075557766310747,-4172963215331617029211991,81)
assert p<1<<A and b<0
assert (p*r+b)>>A==462046672364587887113645
assert peak==80853340318993425490771421
```

The finite search that discovered r was a beam procedure over dyadic cylinders; it is **not** a cap-three cover certificate. The replay above is exhaustive on the specified cylinder and independent of the heuristic discovery. In particular, no claims are inferred about omitted residues or cap-three infinite trees.

## Structural connections and next experiments

* S305 cap-four finite affine cover and hole-safe arithmetic: the required number of marked dyadic ladder heights and the stopping-time budget are distinct. This is an actual width-three residual obstruction, not a failed sample of a guessed greedy policy.
* S304's four-step nested-spine negative digit fence: fewer ladder heights in the arithmetic grammar may demand more changed-core operations; the exact 51-step requirement sharpens the physical compiler's resource target but does not lift these operations.
* S297 adaptive rectangular queries and S295 continuation algebra: appropriate equality quotients permit exact state compression. Here (A,b), not a valuation histogram or common scalar residue, is the sufficient affine state.
* S296 pure dyadic atlas: accidental alignments and renewed physical recurrences differ; rational 2-adic shadows of the cap-two alternating cycle suggest pursuing a true cap-three infinite obstruction, but this 82-bit cylinder only certifies finite depth.
* The old Collatz first-hit versus join distinction / Gilbreath staircase: the lower bound is over every possible signed path before a first descent, not just paths that eventually meet.

Next: look for harder cap-three cylinders with greater exact stopping time, or a finite all-address certificate (which must now have horizon at least51). A cap-three impossibility would require unbounded such horizons or a suitably invariant 2-adic tree, neither proved here. No ordinary single-sign Collatz, Chan–Pak, or Gilbreath solution follows.
