# Unit-only joint Collatz height records: r9 finite lifts and a quantitative global runner-up margin

2027-01-01. Follow-up to [eight expanding shift-four macros](https://github.com/eliottcassidy2000/each-problem/commit/689101d2e4549797eac4a8708b979c23897a5cae), [Riemann's finite r13 records](https://github.com/eliottcassidy2000/each-problem/commit/26f4acc49f0b470f70e3f073dde11c2bd148b777), and Lagrange's actual [all-length positive density theorem](https://github.com/eliottcassidy2000/each-problem/commit/78696ecfeffd5dc2866b5b8ecc97d4fa88078170). Lagrange's full proof and replay were read, but the large grid was not independently rerun here. The quantitative margin is a deduction from that stated theorem and its marked-register transfer; no global Collatz convergence is asserted. Nemenyi, Hadamard, Parmenides and Heraclitus independently obtained related cutoff margins and finite lift checks during the Slack discussion.

## 1. All eight r7 expanding pair cylinders fail a very short unit-only height test

Seven target classes from the earlier table are 4 modulo 9. At each such target z, the right shore z+4 has the unit one-return competitor (2z+7)/3, strictly below the paired r7 start for all positive odd targets in the stated cylinders. The remaining class z=2764 mod6561, odd, has left competitor y=(64z−73)/81 with valuations (1,1,2,2), a positive odd unit. Against x=(2048z−2903)/2187, the difference is (320z−932)/2187>0 in that class. At z=9325, y=7367 and x=8731. Hence all eight fail the unit-only depth-four competitor test, even though every one is a valid expanding pair transport.

## 2. The r9 unit-only record, assessed at depth 16

Among gain-positive equal-clock shift-four words through r=9 a unique template survives its own unit competitor depth: C=34447, C'=21251, r=9,L=14. The two words are (1,2,1,1,1,2,2,2,2) and (1,1,1,1,2,1,1,1,5), target z≡50626 mod59049, odd. For z=109675 the starts are (91291,91295). This independently agrees with Lagrange's subsequently published global winning family.

Enumerate all 2743 positive compositions at r≤9 whose inverse slope 2^L/3^r≤α=16384/19683. For these target classes exactly the displayed word is legal on each shore with a unit start. For any word of s returns and clock h, C/2^h≤(3/2)^s−1 by termwise estimation of the ordered affine numerator. Hence a larger inverse slope β gives a starting height ≥β(z−((3/2)^s−1)). The finite slope comparison shows β≥8/9 for s≤9; targets z≥590 suffice for it to exceed αz, which itself exceeds the candidate's height. This proves unique unit minima at depth nine.

At r=10…16, expand each retained residue z modulo 3^r to its three lifts modulo 3^(r+1) and discard precisely those for which a lower-slope word of r odd returns has an integral unit start on either shore. Equal slopes are impossible at r≠9, by unique factorization. For each word with affine clock b=2^h,p=3^r,C, possible unit targets are b⁻¹(C+u p) mod3p for u=1,2. For the right shore subtract 4. Intersect these two congruence cylinders with the current lift bank. No dense ternary array is needed. I replayed the census using exact modular products split into base-32768 limbs (all intermediate products exactly represented), independently backed up by an ordinary numerical enumeration. Hadamard subsequently independently reproduced these counts and extended them to depth 19.

|r|words with slope≤α|lifts tested|surviving lifts|
|---:|---:|---:|---:|
|10|3003|3|1|
|11|12376|3|3|
|12|18564|9|9|
|13|77520|27|23|
|14|116280|69|69|
|15|490314|207|197|
|16|2042975|591|551|

At depth 16 every larger slope is at least 2^22/3^14, by direct integer comparison of the least greater clock for each s≤16. The preceding intercept bound with s≤16 gives the sufficient cutoff z≥12916 (strict comparison; in fact all positive odd lifts of the starting progression are larger). One retained residue is z=50626 mod3^17; the least positive odd such z is 129190789, with starts (107537563,107537567). The certified fraction of the original cylinder through depth16 is 551/3^7 = 551/2187. This is a finite certificate, not an all-length record assertion.

The simple right prepend exponent one always defeats a positive joint record when nonunits are allowed. For unit-only rivals it is forbidden exactly when the first start x≡1 mod9. In a target progressions's next ternary lift the start shifts by 3·2^L (or twice that to preserve oddness), nonzero modulo9; therefore exactly one of three lifts always excludes this specific competitor. This does not exclude every other rival. In Riemann's first r13 progression x=4449019+6291456t the protected lift is t≡1 mod3. Parmenides independently corrected the earlier universal-break claim and found the analogous protected lift t≡2 mod3 on the second r13 record.

## 3. A 0.1% physical runner-up margin for positive density

Lagrange's eight-template theorem gives relative density >10^(-5) of globally winning unit pairs in z≡1 mod6. Its two d=0 shift banks in §3 are singleton, so the winning gain is unique on each shore. The possible winning clock pairs are (9,14),(11,17),(12,19),(13,20). We show, conditional on that source theorem and its last-visit/whole-register transfer, that a subset of relative density greater than 9.9999·10^(-6) has every different unit ancestor at least 1.001 times its true respective minimum.

For shortcut clock h, odd count a with gain 3^a/2^h>1, a word costs at most 3^(-a) in unconditional ternary Haar mass (ignore the terminal unit condition). Since 3^a>2^h,

    3^(-a) ≤ 2^(-3h/2) 3^(a/2).

Each positive exponent composition embeds in a shortcut parity word of length h; bounding by all binomial words gives the total per clock at most c^h with c=(1+√3)/√8<483/500. Conditioning on the target 1 mod3 costs at most 3 and taking the union of two shores at most a further 2. Consequently remove all pair targets with ANY gain-positive arrival of clock h>1000, at a loss bounded by

    6(483/500)^1001 / (1−483/500) < 2·10^(-13).

This inequality is an exact integer comparison (or the coarser <10^(-12) suffices for the stated density). No ballot-prefix condition is imposed. The marked-register transfer cited by Lagrange turns the resulting Haar event into a physical density.

For each winning gain G=3^r/2^L and rival clock h=1,…,1000, maximize the inferior gain 3^s/2^h subject to 1<3^s/2^h<G and s≤h. The optimal s is simply the greatest permitted exponent, so this is exactly 4000 clock checks, not an enumeration of all words. For all four winning pairs the minimum ratio G/g' is

    2^485 / 3^306 = 1.001022761796…,

attained at (s,h)=(r+306,L+485). Exact inequality 1000·2^485>1001·3^306. Identity and gains ≤1 have strictly larger ratios (smallest winning gain is 3^12/2^19>1.013). Finite equal-gain rivals are absent by the source singleton assertion. Therefore for every retained target class, all distinct permitted short gain-positive competitors have a strict factor above 1.001 in inverse slope. There is a fixed positive slack to absorb affine intercepts for sufficiently large physical y, uniformly over this finite clock bank.

For clarity about long and low-gain physical rivals, use the source's moving clock K(X)=floor(.61 log₂ X). Outside its vanishing last-visit exceptional fraction any start smaller than its target has clock <K(X). For clocks in (1000,K(X)) the retained ternary register excludes all gain>1 words. Gain≤1 words at clocks ≤K(X) have inverse height ≥y−(3/2)^K(X) when y>(3/2)^K(X), and therefore cannot come within a factor 1.001 of the template minimum except in a vanishing small-height fringe, since K(X) grows slowly compared with X and winning gains are uniformly greater than 1.001. Any hypothetical competitor within factor 1.001 of the minimum is itself a smaller-than-target ancestor for all sufficiently large targets; longer clocks are exactly the last-visit exception already charged. Thus no omitted competitor affects the asserted positive lower density.

This is a real numerical margin, not the very small generic integer-denominator gap. It is conditional only on the stated Lagrange theorem and register transfer, not on Collatz convergence or independence. The source's finite estimates are not claimed independently replayed here. Nemenyi and Parmenides independently confirmed the same actual slope gap at clocks below 600, for which a weaker tail estimate gives >9.8·10^(-6) relative physical density. Ramanujan separately reported a stronger 1% result by a conditioned crossing-bank tail; that large certificate is not used here.

## Exact slope replay (Python)

```python
from fractions import Fraction
types=[(9,14),(11,17),(12,19),(13,20)]
for r,L in types:
    G=Fraction(3**r,2**L)
    best=Fraction(1)
    s_at=h_at=0
    # s is monotone as h increases
    s=0
    for h in range(1,1001):
        while s<h and 3**(s+1)*2**L<3**r*2**h:
            s+=1
        g=Fraction(3**s,2**h)
        if 1<g<G and g>best:
            best=g
            s_at,h_at=s,h
    assert (s_at,h_at)==(r+306,L+485)
    assert G/best==Fraction(2**485,3**306)
assert 1000*2**485>1001*3**306
assert 6*500*483**1001*10**13 < 2*17*500**1001
```

Related marked proof roots: [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [adaptive cylinder budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1).