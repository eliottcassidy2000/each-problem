# Six-prime width-two ribbon clock by overlap-conditioned CRT

The [four-prime ribbon clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798202520057569) uses stride T=2,859,513,623,229,900 and simultaneous unit-derivative phases for 2,3,5,7. Rather than scan every phase of an enlarged joint clock, retain only its *overlap with the next prime's period*. This adds 17 and 23 with no enlarged six-prime scan.

Use the width-two count recurrence with characteristic x^12−2x^11−2x^9−2x^8−4x^7−4x^6−4x^5+x^4+2x³+3x²+2x+1, which is the order-13 recurrence in [our preceding note](https://github.com/eliottcassidy2000/each-problem/commit/725ebabe513336c4b624673f0e8c8172bbce6946) after cancellation of the common factor (1+x). Initial vector v=(1,1,1,1,5,15,41,105,261,659,1689,4347). Let M be its forward companion matrix.

**General overlap lemma.** Suppose every desired old residue has a phase n in an actual periodic progression n≡n0 mod L, where L divides a fixed old stride times arbitrary powers of already-covered primes. For a new odd p with p∤L, find P with M^P=I mod p. Let g be a fixed multiple of all possible gcd(P,L), and require g|P (enough to keep the index residue fixed modulo g). If every pair (a mod g,b mod p) has a phase i≡a mod g with h_i≡b mod p and (h_(i+P)−h_i)/p a p-unit, then all p-power targets can be added to any old residue. Binomial lifting along stride P gives a unique parameter modulo p^(r−1) for each compatible b, and these phases form progression modulo P p^(r−1). Since i≡n0 mod gcd(P,L), generalized CRT intersects that progression with the old one. No independence assumption is made across shared index factors.

## Two concrete added channels

For p=17 take P=9,103,466,022,988=4·88741·25646167. Modular matrix powering verifies M^P=I mod17, and (M^P−I)v mod289 is
```
34,170,0,221,153,68,17,85,187,255,0,51.
```
Its overlap with all old four-prime periods is precisely g=4 (gcd(P,T)=4, no factors 3,5,7 in P, and 17∤T). Evolve v and its increment by the same recurrence mod289. Mark a phase if its increment is nonzero mod289. For each phase index mod4, all 17 output residues are seen; all 68 bins complete by index319. The first representatives in increasing residue order are
```
0: 140,0,48,16,20,4,8,64,36,56,196,120,72,12,40,24,148
1: 97,1,57,117,45,17,33,141,265,61,25,21,13,9,77,5,121
2: 118,66,114,90,26,54,206,6,14,38,142,210,50,34,78,22,130
3: 71,3,51,7,319,63,27,19,135,55,39,111,11,119,199,235,35
```

For p=23 take Q=77,375,760=2^4·3·5·7·11·53·79. Matrix powering verifies M^Q=I mod23 and (M^Q−I)v mod529 is
```
207,161,414,345,230,483,391,46,299,253,207,483.
```
Now the old stride can divide lcm(T,P)·2^a3^b5^c7^d17^e. The maximal overlap with Q is g=1680=2^4·3·5·7, since gcd(Q,lcm(T,P))=420 and no 11,53,79 appear among old primes or old stride factors. Also 23∤lcm(T,P). Exact scan mod529, marking pair (i mod1680,h_i mod23) iff the companion increment is nonzero, reaches all 38,640 classes by i=428,974 inclusive. Reproducible recurrence:
```
for i from 0:
  if increment[0] mod529 != 0: mark (i%1680, h[0]%23)
  shift both 12-vectors by the same companion recurrence mod529
  stop when all 38640 bins marked
```
Both P and Q are certified period strides, not asserted shortest orders. They can be discovered by factoring the characteristic mod each prime (degrees 5,7 at 17 and 2,3,3,4 at 23) and removing redundant prime powers from the finite-field order bound; direct modular powering is sufficient for the proof.

Thus by successive overlap-conditioned CRT **every odd class modulo 2^a3^b5^c7^d17^e23^f occurs as the Hamilton-path count of one strong width-two ribbon**, for any nonnegative exponents. A finite output index can always be made ≥4 by advancing a full period. The proof extends the shared four-prime result without assuming independent index clocks or scanning the joint 23-multiplied residue space. It does not cover 11 or 13, or establish all prime powers, and actual order may be enormous; modular coverage is not an absolute-height selector.
