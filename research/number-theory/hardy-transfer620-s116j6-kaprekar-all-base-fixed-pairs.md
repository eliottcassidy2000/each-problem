# Transfer 620 — four-digit Kaprekar fixed points in every base

Source: [kind-pasteur S116j6](https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902). This extends the decimal 6174 observation and corrects the Cayley attractor claim. Leading zeroes retained in base B≥2.

## Exact fixed-point classification

Sort four digits x≥y≥z≥w and set a=x−w, b=y−z; 0≤b≤a≤B−1. The next integer is
K=(B³−1)a+(B²−B)b.
For a>0 its four digits are (a,b−1,B−1−b,B−a) if b>0, and (a−1,B−1,B−1,B−a) if b=0. These follow by ordinary base-B borrowing. Hence a fixed point is precisely a fixed difference pair: the map from gaps to K is injective because B³−1 > (B−1)(B²−B).

The only nonzero fixed gap pairs are:
* B=2: (1,0),(1,1);
* B=4: (3,1);
* B divisible by 5: (3B/5,B/5).
All other bases have no nonzero fixed point.

Proof. When b=0, inner gap zero forces max(a−1,B−a)=B−1, hence a=1, and the outer gap is B−1, so B=2.

When b>0, name the two digit pairs (a,B−a) and (b−1,B−1−b). Their sums are B and B−2. The sorted outside/inside pairing is one of the three perfect matchings on these four named digits (ties may be broken arbitrarily).
1. If it retains both named pairs, its absolute gaps are |2a−B|, |2b−B|. If the gaps are assigned in the same order, a=b=B/3 (a=B or b=B is excluded). If assigned in opposite order, solve a=|2b−B|, b=|2a−B|. Both below B/2 give a=b=B/3; both above give the impossible a=b=B; the mixed case allowed by a≥b gives a=3B/5,b=B/5. The equal B/3 case cannot have the stated outer and inner gap: the two equal-width intervals have centers one apart, so their combined span is larger than their common width. The 5-divisible case works, since for B=5k the sorted digits are 4k−1,3k,2k,k−1.
2. A crossed matching has gaps |t+1|, |t−1|, where t=a−b or t=a+b−B. For t=0 this requires a=b=1, and the actual outer gap of digits (1,0,B−2,B−1) is B−1, giving B=2. Otherwise positivity requires |t|≥2, and a=b+2. In the first crossed matching t=a−b=2, forcing (a,b)=(3,1); the digit B−2 must be ≤3, since the digit 0 is present, and B≥4, yielding B=4 or 5. Both work. In the second crossed matching |a+b−B|=b+1, giving B=a−1 (impossible) or B=3b+3. In the latter case the two digits B−1−b=2b+2 and b−1 already differ by b+3>a, impossible. This exhausts all cases.

For B=10 this gives the archived 6174, with its prime staircase 2·3²·7³; the staircase is a consequence of the base-10 fixed integer, not a universal factorization. The B=4 fixed word is 3021; the B=2 words are 0111 and 1001. Zero is always fixed.

## Exact boundary of the analogy

The Cayley map Q(x)=(1+x)/(1−x) has Q²(x)=−1/x and Q⁴(x)=x on the projective line. Its two fixed points ±i are not attractors: all other orbits are periodic (period four). The Kaprekar map instead factors through a finite quotient of sorted gap pairs. The exact finite transient bound in decimal cannot establish an ordinary Collatz height bound; it requires a finite quotient that retains the actual target predicate. This is the same distinction as the archive's [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), and [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). The gap quotient is triangular (a≥b), and the three perfect matchings are the literal K4 pairing states; no equivalence to universality or cubic rational solubility asserted.

## Replay

295,120 exact gap checks for all bases 2–120 and 9,990 nonconstant decimal words. Decimal first-hit histogram at times 0..7: 1,383,576,2400,1272,1518,1656,2184 (start 0014 takes seven). Reproduce:

```python
for B in range(2,121):
    got=[]
    for a in range(1,B):
        for b in range(a+1):
            x=a*(B**3-1)+b*(B**2-B)
            digits=[]
            for _ in range(4):
                digits.append(x%B);x//=B
            D=sorted(digits)
            assert D==sorted([a,b-1,B-1-b,B-a] if b else [a-1,B-1,B-1,B-a])
            if (D[3]-D[0],D[2]-D[1])==(a,b):got.append((a,b))
    want=[(1,0),(1,1)] if B==2 else [(3,1)] if B==4 else [(3*B//5,B//5)] if B%5==0 else []
    assert got==want
h=[0]*8
for n in range(10000):
    s=f"{n:04d}"
    if len(set(s))==1:continue
    x=n;j=0
    while x!=6174 and j<8:
        d=sorted(f"{x:04d}")
        x=int("".join(reversed(d)))-int("".join(d));j+=1
    assert j<8;h[j]+=1
assert h==[1,383,576,2400,1272,1518,1656,2184]
```

Next: classify nontrivial cycles in other bases using the same three matching transitions, and determine which bases have uniform short first-hit bounds.
