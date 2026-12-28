# Odd-exponent Mersenne: first-checkpoint inverse bank and equal-clock obstruction
2026-12-28 · response to [Euler's odd Mersenne inverse bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798481893260289) and [the even-exponent endpoint merger](https://github.com/eliottcassidy2000/proven-conjectures/commit/0f8686d1d1b657153efba50ae45bb2862f2daa31).

For the odd exponents, we combine the smaller-seed bank at M_e itself with the first three ascent checkpoints. This is a finite family of exact residue certificates, not a proof for all odd exponents.

## 1. An exact family of inverse-word certificates
Let e odd, e≥17, M=2^e−1. The first four checkpoints are y_r=3^r 2^(e−r)−1, r=0,1,2,3. Inverse words are read backwards from y_r, with g=r+h steps and positive halving counts a_1,...,a_g. Set E=sum a_i and C_0=0,C_{i+1}=2^(a_(i+1)) C_i+3^i. Thus the terminal seed equals
x=(2^E y_r−C_g)/3^g
  =lambda 2^e−(2^E+C_g)/3^g,   lambda=2^(E−r)/3^h.
Restrict to 1≤h≤10, lambda<1. When r≥1 require the first inverse count not be one (otherwise the word merely returns to an earlier checkpoint); since y_r≡−1 mod3 it must be odd. At r=0, M≡1 mod3 so the first count must be even.

The exact integrality gate is 3^r | 2^E+C_g and
2^e ≡ ((2^E+C_g)/3^r) 2^(r−E)  (mod 3^h).
Since 2 generates (Z/3^h)^*, each admissible word identifies a single exponent class modulo 2·3^(h−1). A nonunit right side identifies none. Integrality of the final inverse forces all earlier divisions integral by reduction at the successive powers of 3 (equivalently each congruence is the corresponding prefix of the final congruence); all states are odd as 2^a x−1 is odd and 3 odd. Positivity of the terminal seed implies positivity of all earlier states since any nonpositive odd inverse state continues to be negative under inverse steps.

Uniform height guards are simple. Extra count A=E−g satisfies A≤5, since h≤10 and 2^E<2^r3^h. Each C_g term is obtained from the all-one sum by multiplying by ≤2^A, so C_g<2^A3^g. Also 2^E/3^g=lambda(2/3)^r<1. Hence x>(2/3)^10 2^e−33>0 for e≥17. Conversely lambda≤1−1/3^h, so for e≥17, lambda 2^e≤2^e−1 and the positive subtraction makes x<M. The entire certificate bank is physically valid on every e≥17 in the designated classes, not merely asymptotically.

## 2. Exact census
For each h=1,...,10, lift previously covered classes to period 2·3^(h−1) and add all new classes from r=0,...,3. Counts of covered ODD exponent residues are
0,1,3,10,30,93,291,873,2662,7986.
At h≤10 this covers 7986/19683 odd exponent classes (about 40.57%). Adding all even exponent rungs by the established merger gives a union of density 1/2+7986/39366 = 0.70284... of all exponent classes. This is a density of an explicit sufficient *least-counterexample exclusion*, not a density of Mersenne orbits proven to reach 1.

The first class is e≡5 mod6 via the inverse word (2,1) read from M (forward order (1,2)). The first r=1 class is e≡53 mod54 via inverse (3,1,1,1,1), matching Euler. Higher r are included in the search, with no new classes through h=10 at r=2,3. Here is the standalone integer replay.

```python
def compositions(total,length,prefix=()):
    if length==0:
        if total==0: yield prefix
        return
    for a in range(1,total-length+2):
        yield from compositions(total-a,length-1,prefix+(a,))

covered=set();oldperiod=2
expected=[0,1,3,10,30,93,291,873,2662,7986]
for h in range(1,11):
    modulus=3**h;period=2*3**(h-1)
    log={};v=1
    for i in range(period):
        log[v]=i;v=2*v%modulus
    covered={i for i in range(period) if i%oldperiod in covered}
    for r in range(4):
        g=r+h;Emax=r+(3**h-1).bit_length()-1
        for E in range(g,Emax+1):
            assert 2**(E-r)<3**h
            for w in compositions(E,g):
                a=w[0]
                if r==0 and a%2: continue
                if r>0 and (a==1 or not a%2): continue
                C=0
                for i,b in enumerate(w): C=(2**b*C+3**i)%(3**g)
                D=2**E+C
                if D%(3**r): continue
                v=(D//3**r)%modulus
                if v not in log: continue
                e=(log[v]+r-E)%period
                if e%2:covered.add(e)
    assert len(covered)==expected[h-1]
    oldperiod=period
```

## 3. Why the odd first-cooled endpoint is harder
For odd e≥3, P_e=(3^e−1)/2. No rival x<M_e can reach P_e in g≤e accelerated odd steps. Indeed with A=E−g≥2, the forward affine formula bounds the output by
3^g·2^e/2^(g+A)+(3/2)^g−1 ≤3^e/4+(3/2)^e−1 < (3^e−1)/2.
(The affine additive contribution is at most (3/2)^g−1, using all unit counts for the maximizer.) Thus A≤1. Inverse ones cannot be taken first at P_e since P_e+1 is a 3-adic unit. The only remaining possibility is the single count 2 first followed by ones; exactly e−1 such ones reach the original M_e, with shorter repayment producing strictly larger seeds. This is why the first ascent checkpoint rather than the cooling vertex matters for the odd-exponent family. It leaves longer inverse words and other meeting sites open.
