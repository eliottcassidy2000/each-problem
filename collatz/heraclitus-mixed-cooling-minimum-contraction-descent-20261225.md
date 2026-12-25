# All contracting 110 ascent blocks followed by arbitrary 0/10 cooling strictly descend

Status: proved for the specified variable-length shortcut parity language on positive integers; not unrestricted Collatz. Builds directly on [Parmenides's pure-zero entry fence](https://github.com/eliottcassidy2000/each-problem/commit/8ae7eb77c71d7c95419fbb9eb50a512b626f2a23), [Hadamard's power-gap closure and question](https://app.slack.com/archives/C0CR5PHT4LR/p1798211945542659), and the [mixed-cooling affine bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798211894913699). Extends the latter from slope ≤1/2 to EVERY strictly contracting slope, without any cap on ascent or cooling length.

Let an actual positive-integer shortcut path begin with (110)^j (j≥1), followed by any order of a copies of 0 and b copies of 10 (a,b≥0); assume the total affine slope α<1. Put C=8^j, G=9^j, A=C 2^{a+2b}, B=G 3^b. Thus α=B/A. The ascent map satisfies x'+5=(G/C)(x+5), and its actual parity requires x≡−5 mod C, hence x≥C−5. The cooling maps x/2 and (3x+1)/4 have fixed points 0 and 1 respectively. Their composition has slope β=C3^b/A and intercept ≤1−β (indeed maps [0,1] into itself). Therefore the total block maps x to αx+c with c≤5α+1−6β. Its fixed point Q obeys
  Q≤(5B+A−6C3^b)/(A−B) < 6/(1−α)−5.
It suffices that Q<C−5; then every legal positive integer entry strictly decreases.

If Q≥C−5 is possible, then α>1−6/C. Thus
  a log2 + b log(4/3) = j log(9/8)−log α < log4+j log(9/8).
Because 9/8< min(2,4/3) and (4/3)^5>4, this gives a<j+2 and b<j+5. Consequently for j≥20, L=3j+a+2b<7j and K=2j+b<4j. In the same range the strictly positive gap
  Λ=2^L/3^K−1
would satisfy Λ<6/(C−6)<7/C.

## Effective gap exclusion, with exact arithmetic certificate

Use Matveev's real rational product-minus-one bound, [original](https://doi.org/10.1070/IM2000v064n06ABEH000314), [explicit rational form Lemma 2.1](https://arxiv.org/pdf/1706.09804#page=6). For the two rational numbers 2,3 with exponents L,−K, the constant 1.4·30^5·2^{4.5} log2 log3 is <2·10^9. They are multiplicatively independent. Therefore
  log Λ > −2·10^9 (1+log(7j)).
For j≥10^11, this contradicts log Λ<log7−j log8. The inequality at 10^11 follows even from log(7·10^11)<28, log8>2, log7<2; the difference j log8−log7−2·10^9(1+log(7j)) is strictly increasing thereafter.

For 20≤j<10^11, K<4·10^11. Set p=7379891435205, q=2328096542299, Q0=2q. The rational p/Q0 approximates log_2 3. The exact certificate below establishes |q log_2 9−p|<1/q with gcd(p,Q0)=1. Since Q0>4K, for every integer L,
  |L−K log_2 3| ≥ 1/Q0−K/(2q²) >1/(2Q0).
Then log(1+Λ)=log2·(L−K log_2 3)>1/(4Q0)>7/8^20, whereas log(1+Λ)<Λ<7/8^j. Contradiction.

Certificate: scale S=10^80. For c=3 (log2) and c=2 (log3), set a_c=Σ_{i=0}^{159} floor(2S/((2i+1)c^{2i+1})). The series for log((c+1)/(c−1)), with rounding loss <160 and tail <1 scaled unit, puts S log((c+1)/(c−1)) in [a_c,a_c+161]. For X=2a_2, Y=a_3+161, and X'=2(a_2+161), Y'=a_3, cross-multiply
  |pY−qX|q<Y, |X'q−pY'|q<Y'.
Both passed with BigInt arithmetic; gcd(p,2q)=1 (p odd). These establish the interval bound directly, without a floating-point continued-fraction claim.

## Exact finite remainder

For each j=1,...,19 enumerate 0≤a≤j+2, 0≤b≤j+5, discard B≥A and C(A−B)≥6A (the strict necessary inequality). The ten remaining triples (j,a,b) are (1,0,b) for b=1,...,5, (1,1,b) for b=0,1,2, (1,2,0), and (2,0,1). Compare 5B+A−6C3^b with (C−5)(A−B), entirely over integers. All pass strictly except (1,0,1), whose unique word is 11010 with fixed point 23/5. A positive legal input must be 3 mod8, so the only possible input ≤23/5 is 3. Its first 110 reaches 4, incompatible with the next 10. Thus this word too strictly decreases at every actual positive legal entry.

Replay pseudocode, exact integers:
```python
from math import gcd
S=10**80
a=lambda c: sum((2*S)//((2*i+1)*c**(2*i+1)) for i in range(160))
p,q=7379891435205,2328096542299
l,h=a(3),a(2)
assert gcd(p,2*q)==1
assert abs(p*(l+161)-q*2*h)*q<l+161
assert abs(2*(h+161)*q-p*l)*q<l
bad=[]
for j in range(1,20):
    C,G=8**j,9**j
    for a0 in range(j+3):
        for b in range(j+6):
            A,B=C*2**(a0+2*b),G*3**b
            if B>=A or C*(A-B)>=6*A: continue
            if 5*B+A-6*C*3**b >= (C-5)*(A-B):
                bad.append((j,a0,b))
assert bad==[(1,0,1)]
```
Thus every legal strictly contracting ascent/cooling block strictly decreases, even at minimum cooldown and with arbitrary order of 0/10. An infinite positive orbit cannot have infinitely many such blocks in a consecutive segmentation (pure cooling blocks can be inserted: 0 descends and 10 descends except at x=1, the usual cycle). A periodic orbit made of these blocks cannot contain any positive-length 110 ascent. Expanding blocks and other parity words are *not* excluded; the unrestricted conjecture remains open.

The arithmetic content is that the named 2-adic ascent entrance is exponentially larger than all near-critical fixed points allowed by two-logarithm separation. A coefficient or average-slope model without the entrance congruence does not prove this.
