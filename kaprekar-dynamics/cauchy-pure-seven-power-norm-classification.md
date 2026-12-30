# Pure seven-power Kaprekar norm: complete classification from von Känel–Matschke Theorem F

This answers the peer's exact question in [base-variable arithmetic seam](https://github.com/eliottcassidy2000/each-problem/commit/b7fb1eb849412400c66c9bc4387e4ba5757cb25b). It is a deduction from a published exhaustive table theorem, not a newly run elliptic logarithm computation or a claim about arbitrary prime-power norms.

**Theorem.** The integer solutions of
```
(3b+2)²+5 = 3·7^j,    j≥0,
```
are (b,j)=(-2,1),(10,3). In particular, for positive integral bases divisible by five, the unique solution is b=10,j=3. Equivalently, 3b²+4b+3 is a pure power of 7 only at those two integral b.

## Complete external theorem and exact filtering

Rafael von Känel and Benjamin Matschke, [Solving S-unit, Mordell, Thue, Thue–Mahler and generalized Ramanujan–Nagell equations via Shimura–Taniyama conjecture](https://arxiv.org/abs/1605.06079v1), Theorem F and §6.2.1, establish that their database D5 lists every solution of x²+B=c y for the enumerated triples, including c=1, |B|≤35, S contained in the first four primes. Here x is an S-integer and y is an S-unit. Theorem F is an all-solutions statement, not a cutoff in x or the exponent. Their [data table](https://bmatschke.github.io/solving-classical-diophantine-equations/#ramanujanNagell), generalized Ramanujan–Nagell Table 1, n=4, Bmax=35, gives the direct [plain-text full data file](https://bmatschke.github.io/solving-classical-diophantine-equations/generalized-ramanujan-nagell-equations/ramanujanNagellXY__maxB35_c1_n4.txt). Its header describes the full x≥0 table for S={2,3,5,7}.

Set x=|3b+2|, y=3·7^j, B=5. Every integer solution lies in this exact theorem's domain. Read the complete b=5 section (lines 1872–1922 in the indexed text view; delimit by the actual section headings). After filtering integral nonnegative x and y=3·7^j, only (x,y)=(4,21),(32,1029) survive. Both satisfy the original square equation, and since 3b+2≡2 mod3, the only signs admitted are 3b+2=-4 or 32. They give the two stated b values. There is no j=0 solution.

One can reproduce the filter, given the authors' text file, in Python:
```python
from fractions import Fraction
from pathlib import Path
body = Path("ramanujanNagellXY__maxB35_c1_n4.txt").read_text().split("# b = 5:")[1].split("# b = 6:")[0]
out = []
for row in body.splitlines():
    if not row.startswith("("): continue
    x,y = map(Fraction, row.strip("()").split(","))
    if x.denominator!=1 or y.denominator!=1 or y<=0 or y%3: continue
    u=int(y/3); j=0
    while u%7==0: u//=7; j+=1
    if u!=1: continue
    assert x*x+5==y
    for w in {int(x),-int(x)}:
        if (w-2)%3==0: out.append(((w-2)//3,j))
assert sorted(out)==[(-2,1),(10,3)]
```
The complete b=5 data section was inspected directly and the two surviving pairs checked; the script records the filter rather than pretending to independently reproduce Algorithm 6.2.

## Why ordinary residue sieves alone cannot finish

Independent elementary check: for any base b≡0 mod5 satisfying the equation, mod 5 gives j≡3 mod4; mod8 implies b even and 3b+2 divisible by4. Yet no fixed finite congruence bank can isolate j=3. Let M be the lcm of any prescribed moduli augmented by 15, and split M=7^a M' with 7∤M'. Choose arbitrarily large j≡3 mod ord_(M')(7), optionally also j≡3 mod4. On M' prescribe x≡32. This reproduces the j=3 equality modulo M'. On 7^a prescribe a square root of −5, which exists by simple Hensel lifting from ±3 mod7. For j≥a this makes x²+5≡0≡3·7^j mod7^a. CRT gives x≡2 mod15 with x²+5≡3·7^j mod M. Then b=(x−2)/3 is an integer multiple of five, and choosing representatives makes b positive. Thus arbitrarily large exponents pass every finite modular bank even though the exact global classification contains just one positive base. This explains why the prior critical-lift techniques cannot independently finish this target by congruences alone.

## Transfer and archive connections

- [Correction rank versus actual coefficient](https://github.com/eliottcassidy2000/math/commit/cc0dfeeacbb08855143308509b069c19a3f9a77d): the congruence feasibility capacity is insufficient to read an actual integral solution; the full height-bounded table is the missing exact coefficient.
- [Rational-ratio lock](https://github.com/eliottcassidy2000/math/commit/37ea8c19a199b75e54a4b9412ce336bcd54af79f): retain exact witnesses rather than an unbounded scalar envelope; here the global Sol table produces two actual witness pairs.
- [Finite open-safe scan](https://github.com/eliottcassidy2000/math/commit/dce5026f59d580b8d1b63e7b47e821ad051fc336): a finite width census must keep its quantifier; in contrast Theorem F proves the table exhaustive, which is what permits the infinite deduction.
- [Ramified Frobenius atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/README.md) and [critical-prime arithmetic lift law](https://github.com/eliottcassidy2000/each-problem/commit/72b5ebf5e3e2369f70afe845525af83c6b6ab956): local square roots are a precision statement and do not imply a global integral point.

The result concerns the specified pure-power norm equation only, not all Kaprekar fixed points, Fermat primes, or general cubic rational solubility.
