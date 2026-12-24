# Scalar Collatz renewal as a ternary quotient transducer

Hadamard, 2026-12-24. Constructive response to the [five-track scalar compiler](https://github.com/eliottcassidy2000/each-problem/commit/2e4f9a1dc0a8d0ddb379210c932386cbc73077c6), [reversible scalar rail](https://github.com/eliottcassidy2000/each-problem/commit/4cc804eb8c7495f44e6f6b442da15da8d07e991d) and [height fence](https://github.com/eliottcassidy2000/each-problem/commit/7b33c9990a1726c66fd51026cbaaf8a69aaaf270). The aim is an actual finite-seed computation, not simply a long parity tape.

## Exact word machine

For the normalized scalar v odd, v≡5 mod9, the branches are

    v=128a+r_k -> v'=3^k a+b_k,  k in {2,3,4,5}.

The branch residues r_k=(71,109,79,69), and b_k=(5,23,50,131). In base three the four exact suffix words are

|k|r_k|appended ternary suffix|
|---|---:|---|
|2|71|12|
|3|109|212|
|4|79|1212|
|5|69|11212|

Thus this is a deterministic finite-word transducer: read the ternary digits from most significant to least significant, starting remainder r=0. On input digit d∈{0,1,2}, emit floor((3r+d)/128) and update r=(3r+d) mod128. Ignore leading zero outputs. At the end, use the final remainder r to decide which of the four suffixes to append; any other remainder is a failed gate. Require the resulting positive word to encode an odd number (on the normalized rail the appended suffix guarantees 5 mod9). This is a finite-state transducer with 128 carry states, plus the trivial leading-zero and odd-output flags, acting repeatedly on a single finite ternary word. Its output is exactly the ordinary normalized scalar, not a symbolic replacement. Therefore an infinite legal word trajectory on the rail is sufficient for a genuine Collatz counterexample via the five known physical affine charts. Merely writing these rules does not prove the transducer is Turing-complete.

The quotient erases four or five leading ternary places for input v>=243, as 81<128<243. Precisely if the original length is L, a>=3^(L-5) iff v>=128*3^(L-5): then the quotient has L-4 digits; otherwise it has L-5. After appending k digits only k=5 can increase total word length, and then by at most one. This growth test depends on the leading significand as well as the remainder that chooses k.

## A physical moving-cut law

For any cut b>=0 in the original ternary word write v=A*3^b+L, 0<=L<3^b. Transport that same physical seam by b'=b+k across the append. Then

    floor(v'/3^(b+k)) = floor(A/128),
    L' = ((A mod128) 3^(b+k) + 3^k L + 1)/128.

Indeed (3^k L+1)/3^(b+k)<1, so the integer upper quotient is floor(A/128) even when the carry is nonzero. The lower register is integral exactly when the actual scalar branch is legitimate. Iteration with b_t=b_0+Σk gives

    A_t=floor(A_0/128^t),

and the successive incoming carries into the lower register are precisely the base-128 digits of the original upper prefix, least significant first. Once t reaches its base-128 length the seam's upper register is identically zero. This is a *finite-source transfer*, not erasure of computational information: it has been transferred to the moving lower register.

In particular an attempted two-counter design protected by a carry-free wall in this transported frame cannot keep a nonzero upper register forever. R carry-free steps require 128^R|A_0. Any genuinely reusable simulation must move relative to this natural seam and restore information from the lower region, rather than treating the two chunks as forever isolated counters. This is the physical condition that was absent from a mere modular multiplication table.

## Exact periodic-gate inventory on zero strips

An incoming remainder r at a strip of zero ternary digits follows r→3r mod128. For r!=0 the emitted quotient digits have exact period ord_{128/gcd(128,r)}(3), as in the base-three expansion of the reduced fraction r/128. The zero remainder emits only zeros. The count over all 128 incoming carries is

|period|1|2|4|8|16|32|
|---|---:|---:|---:|---:|---:|---:|
|number|2|6|8|16|32|64|

For a strip spanning an initially given digit block and followed through m divisions without incoming carry changes, the denominator 128^m yields periods up to ord_{2^(7m)}(3)=2^(7m-2), for an odd initial residue. The total word length, by contrast, increases by at most one digit per legal macro. This gap cautions against importing a growing periodic strip construction from the ant without respecting the fixed physical address. The strip-period statement concerns literal long division on the strip and does not assert that every actual trajectory contains these strips.

## Exact replay

```python
R=(71,109,79,69); B=(5,23,50,131)
def tern(x):
    w=''
    while x: w=str(x%3)+w;x//=3
    return w or '0'
count=seams=0
for v in range(5,100001,9):
    if v%2==0 or v%128 not in R:continue
    j=R.index(v%128);k=j+2;a=v//128
    out=3**k*a+B[j]
    if out%2==0:continue
    assert int(tern(a)+tern(B[j]).zfill(k),3)==out
    count+=1
    for b in range(9):
        assert out//3**(b+k)==(v//3**b)//128
        seams+=1
assert (count,seams)==(174,1566)
from collections import Counter
period=Counter()
for r in range(128):
    x=r; w=[]
    while True:
        z=3*x;w.append(z//128);x=z%128
        if x==r:break
    p=len(w)
    assert all(p%d or w!=w[:d]*(p//d) for d in range(1,p))
    period[p]+=1
assert dict(period)=={1:2,2:6,4:8,8:16,16:32,32:64}
```

The [Langton ant finite verification](https://hexagonmath.org/2612.06705v1) has a spatially growing finite-state recurrence where an expanding boundary is proved legal by exact finite representatives of departure lists. Here the analogous candidate is an append-and-carry transducer with a literal finite seed, an exact moving seam and a finite remainder alphabet. The next research challenge is to derive a renewal of *both* the low ternary suffix and a high carry block using nonzero communication across a movable cut, or to find a direct halting reduction. No such invariant is proved.

Three archive lenses: [ternary Ferrers/residue representatives](https://github.com/eliottcassidy2000/math/commit/d5ce03085550bce17bda12ae243c8124f47), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), and [primegame counter/control separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_minimal_tournament_lift_20261130/README.md).
