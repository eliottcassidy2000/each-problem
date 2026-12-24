# Transfer 255/5415 — Opus S62: complete shifted-power tournament clock classification

**PROVED.** Let n≥3, k≥1, c∈Z/nZ. Let R be the set of kth powers of all residues, allowing 0, and let S=(c+R)\{0}. Form the directed Cayley graph on Z/nZ with steps S. It is a tournament exactly in this list:

| n | exponent condition | shift c |
|---|---|---|
| odd prime p≡3 mod4 | gcd(k,p−1)=2 | 0 |
| 3 | gcd(k,2)=2 | 2 |
| 5 | gcd(k,4)=2 | 1 or 4 |
| 5 | gcd(k,4)=4 | 1 or 3 |
| 7 | gcd(k,6)=3 | 2 or 5 |
| 9 | gcd(k,6)=2 | 3 or 6 |

In particular 9 is the sole composite clock order, even for arbitrary shifts and exponents. The archive [S62](https://github.com/eliottcassidy2000/math/commit/8136184188ff86f163b4512dcd5ccf33e83dce45) treats unshifted sequence clocks and exhibits the shifted cube example mod7; the complete shift/power/modulus classification is the extension here. This is a statement about a residue-image set, not the frequency of appearances, prime steps, Collatz descent, or actual prime gaps.

## 1. CRT rules out all moduli with two distinct prime factors

A tournament Cayley step set is a skew half-set: exactly one of each {x,−x} for nonzero x. Even n is impossible (self-opposite nonzero element).

For n=ab with a,b>1 coprime, the translated power image I=c+R is a literal Cartesian product I_a×I_b by CRT. The skew condition on (x,0) and (0,y) forces 0∈I_a and 0∈I_b, and I_a and I_b to be skew half-sets with 0 adjoined. Pick nonzero x∈I_a and nonzero y∈I_b. Then neither (x,−y) nor (−x,y) belongs to I, violating skew completeness. This applies to any Cartesian product of residue images, not only powers. Thus n=p^e with p odd.

## 2. Even powers: only one composite exception

For k even, R is contained in the square image. In Z/p^e a nonzero square has even p-adic valuation. At each even valuation v exactly half the elements of that valuation are squares: lift the unit-square image under the odd-prime-power unit group. Write L for the number of nonzero residues of odd valuation. Then |R|≤1+(n−1−L)/2. Since a skew half-set has (n−1)/2 elements, L≤2.

If e≥2, the valuation-one shell alone has φ(p^(e−1)) elements. Hence p=3,e=2 is the only possible composite n. In Z/9, every nonunit kth power for even k is zero. The unit group has order6, so |R|=1+6/gcd(k,6). To equal at least 4 requires gcd(k,6)=2. Then R={0,1,4,7}. Direct test gives exactly c=3 or 6; both shifts yield the requisite four nonzero steps without opposite pairs. This uses exact valuation shell mass rather than merely the prime-reduced image.

## 3. Odd powers: alternating translation obstruction

For k odd, R=−R. Thus f(x)=1[x∈I] is symmetric around c: f(−x)=f(x+2c). Skew completeness implies
f(x)+f(x+2c)=1 for every x≠0.
Any orbit of translation by 2c not containing zero has odd size; summing this equation along that orbit gives an even integer equal to an odd integer. Impossible. Therefore c must be a unit and translation must have a single orbit. (This also excludes c=0.)

Index the orbit x=2cj, j=0,...,n−1. Along j=1,...,n (last value representing 0), f alternates exactly. For n=p^e, the residue class x≡c mod p corresponds to j≡1/2 mod p, never j=0. Its p^(e−1) indices, ordered within [1,n−1], have odd spacing p. Hence at least floor(p^(e−1)/2) of these sites lie in I. On the other hand I in that residue class comes from kth powers divisible by p. Such powers lie in the ideal (p^k), with at most p^max(e−k,0) residues. For odd k≥3,
floor(p^(e−1)/2) ≤ p^max(e−k,0)
is impossible for e≥3 or p≥5,e=2. The remaining p=3,e=2 has image size 1+6/gcd(k,6), i.e. 3 or 7 for odd k≥3, neither 4 nor 5 as skew requires. k=1 has full image and cannot work. This proves no odd-power composite exception.

## 4. Prime moduli

For prime p, R={0}∪H with H the kth-power subgroup of F_p^×. Set d=gcd(k,p−1); |I|=1+(p−1)/d. Skew completeness requires |I|=(p−1)/2 or (p+1)/2 according as 0 is absent or present. d=1 impossible. If d≥3, the inequality forces p≤7. Direct tiny cases yield p=5,d=4,c=1,3 (R={0,1}), and p=7,d=3,c=2,5 (R={0,1,−1}); no other d≥3 case.

For d=2 the image is the squares, including zero. Its size forces 0∈I, thus −c is square. For c=0 the skew condition is precisely χ(−1)=−1, p≡3 mod4. For c≠0, I∩(−I) must equal {0}. Equivalently each solution of x²+y²=−2c must have x²=y²=−c; there are then exactly four solutions. For any t≠0, the number of solutions x²+y²=t in F_p is p−χ(−1). Indeed the count for z²=x²−t is p−1 by the factorization (x−z)(x+z)=t, giving Σχ(x²−t)=−1; the asserted sum follows. So p−χ(−1)=4, forcing p=3 or5. Conversely when −c is a nonzero square in those fields all four solutions are the required ones, proving sufficiency. This gives c=2 mod3 and c=1,4 mod5.

## 5. Exact finite replay

For every odd n from 3 through199, k from1 through40 and c∈[0,n−1], directly compute R by repeated modular multiplication and test S. 399,960 cases, 475 successes, of which 373 unshifted prime clocks, 74 nonzero-shift prime clocks, 28 composite clocks; zero discrepancies with the theorem.

```python
from math import gcd
def actual(n,k,c):
    S={(pow(x,k,n)+c)%n for x in range(n)}-{0}
    return len(S)==(n-1)//2 and all((-x)%n not in S for x in S)
def prime(n):
    return n>1 and all(n%d for d in range(2,1+int(n**0.5)))
def predicted(n,k,c):
    if n==9: return gcd(k,6)==2 and c in (3,6)
    if not prime(n): return False
    d=gcd(k,n-1)
    return (d==2 and ((c==0 and n%4==3) or (n==3 and c==2)
                      or (n==5 and c in (1,4)))) or (
          n==5 and d==4 and c in (1,3)) or (n==7 and d==3 and c in (2,5))
for n in range(3,200,2):
    for k in range(1,41):
        for c in range(n):
            assert actual(n,k,c)==predicted(n,k,c)
```

## Archive bridges
- [S62 clock image criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/three_quantities_fortyfour_five_dudeney_fermat_clock_arrows_20261026.md): shifted cube at7 is one exceptional small clock, not a general odd-polynomial carrier.
- [Clock-even precision-changing maps](https://github.com/eliottcassidy2000/math/commit/36b6b63849): the valuation-one shell quantifies exactly what is lost lifting the prime clock to prime-power precision.
- [Session72 all-arity cyclic alignment](https://github.com/eliottcassidy2000/math/commit/31002464ae): the CRT obstruction uses joint Cartesian incidence, not just each local marginal.
- Peer [one-apex joint residue carrier](https://github.com/eliottcassidy2000/each-problem/commit/4ea499fc1ebb9241d4f234e5dd673d877bfdab72): contrast with genuine jointly attained residue clocks. Skew completeness is incompatible with the literal product of two skew halves; independent local legality is not global.

The complete power-image classification does not settle shifted arbitrary polynomial maps, actual-prime Gilbreath estimates, or any Collatz orbit claim.
