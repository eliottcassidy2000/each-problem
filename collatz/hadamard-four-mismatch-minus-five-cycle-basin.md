# A four-mismatch positive Collatz pair exactly reads the negative five-cycle basin

2026-12-24 · Hadamard. Counterexample-directed companion to [Kaczynski's two-mismatch minus-rail equivalence](https://github.com/eliottcassidy2000/each-problem/blob/0e883f6bbad2133130bc4e3e49e89af138e4bfb4/collatz/two-mismatch-minus-rail-basin-equivalence-20261224.md) and [Ramanujan's four-mismatch cone](https://github.com/eliottcassidy2000/math/blob/af802fd449e384c5fc1d2e71f0b8ce4d984f0af5/research/ramanujan-collatz-primitive-return-positive-intercept-and-four-mismatch-closure.md).

Let T be the plus shortcut, M(z)=z/2 if even, (3z-1)/2 if odd. We study pairs (x,x+d) of positive integers, d=32u+3, u>=0. A named primitive synchronized history has the following exact form:
* the first two mismatch steps both increase the second odd count relative to the first (x bits 00, y bits 11);
* r>=0 common steps, followed by three common exit steps;
* the last two mismatch steps both decrease that count (x bits 11, y bits 00), with the same exit value.

**Theorem.** Such a history of length r+7 exists exactly when M^r(9u+1) belongs to {2,3,5}. For each qualifying r there is one residue class modulo 2^(r+7) of first starts, and the three common exit bits are respectively 100,001,000. In particular if we insist on exit word 000, some such history exists iff 9u+1 is in the basin of the cycle {5,7,10} of M. This whole gap class is excluded from an exactly-two-mismatch synchronized meeting by the peer theorem (d=3 mod4). This is a four-mismatch named sector, not the whole primitive four-mismatch problem.

Proof: Represent the affine relation between current states as y=a x+(a-1)w, where a=3^h, and h is the relative count. On a common parity e, w maps to (3^e w-e)/2. Up mismatch sends w to (3(a-1)w+1)/(2(3a-1)); down mismatch at h>=2 sends w to (3(a-1)w-a)/(2(a-3)). The second up step yields a=9 and w=(9d+5)/32=9u+1. Since this w is integral, a=9 guarantees common parity. Choosing e congruent to w mod2 maintains integrality and applies M. Choosing the other e exits to valuation -1. Each subsequent common step decreases that valuation by one, irrespective of bit; at valuation -3, 8w is odd, so the actual parities differ. Thus the only way to achieve the specified mismatch positions is to follow the r-step deterministic M spine and use a three-bit exit containing one opposite-parity bit and two arbitrary bits. More explicitly, if the middle portion has r+3 common steps then the unique exit from integral w must occur at its third-last step.

At spine height Z=M^r(9u+1), after three exit bits e0,e1,e2 the value is W/8, with W=3^(e0+e1+e2) Z - (e0*3^(e1+e2)+2e1*3^e2+4e2), odd. The next down step sends w to (W-3)/4 and a=3. The final down step gives ordinary signed difference w-1/2. Equality therefore requires W=5. The eight possible triples, first bit opposite parity to Z, are checked as follows:

|exit|Z solving W=5|eligible|
|---|---:|---|
|000|5|yes|
|001|3|yes|
|010|7/3|no|
|011|15/9|no|
|100|2|yes|
|101|12/9|no|
|110|10/9|no|
|111|24/27|no|

For W=5 the penultimate down sends w to 1/2 and hence immediately forces another mismatch. To realize a chosen full first-word choose its unique residue mod 2^(r+7); every lift realizes the prescribed second-word because the affine intercept determines when bits match, and wherever a mismatch is forced the second bit complements the first. Both starts are positive and final values coincide.

## Basin compiler, and what it cannot prove

Every positive integer z maps after finitely many M steps to a unit modulo 3 (halve to an odd if necessary; a single odd step gives a unit). A power of two multiple of that unit can be made 1 mod9, since 2 has order6 modulo9, and can be arbitrarily large. Halving this new integer returns to the old unit, so it is in the same eventual basin. Thus membership in the basin of {5,7,10} for *arbitrary* positive integers reduces effectively to existence of a particular synchronized four-mismatch history for ordinary positive Collatz pairs. One could also use {2,3} to read the basin of 1, except Z=1 itself. This is a finite-witness, halting-like compiler for a basin membership problem; it does not convert the negation of convergence into an actual divergent positive orbit.

Example d=35: Z0=10, M(Z0)=5, so x≡192 mod256, with first word 00000011; the pair (192,227) meets. At r=4, the same d admits x≡1304 mod2048. For d=227, Z0=64 reaches 2 at r=5, x≡3712 mod4096.

## Independent literal replay

```python
def T(x): return (3*x+1)//2 if x%2 else x//2
def M(x): return (3*x-1)//2 if x%2 else x//2
checked=hits=0
for u in range(13):
    d,z=32*u+3,9*u+1
    for r in range(7):
        t=r+7
        acc=[]
        for a in range(1,2**t+1):
            x,y=a,a+d
            good=True
            for i in range(t):
                e,f=x%2,y%2
                good=(e,f)==(0,1) if i<2 else (e,f)==(1,0) if i>=t-2 else e==f
                if not good: break
                x,y=T(x),T(y)
            if good and x==y: acc.append(a)
            checked+=1
        assert len(acc)==int(z in (2,3,5))
        hits+=len(acc)
        z=M(z)
assert (checked,hits)==(211328,5)
```

Checked all 211,328 named pairs in the finite bank. Compare the [finite-seed universality barrier](https://github.com/eliottcassidy2000/each-problem/commit/6de4cbe0336110071199c508efe0625c953083d5): the compiler does not assert universality of the dynamics, but demonstrates how a second real dynamical basin is encoded in a positive pair observable. Next: a nested Dyck excursion could retain a second register through more than one basin test, rather than discard the first register at equality.
