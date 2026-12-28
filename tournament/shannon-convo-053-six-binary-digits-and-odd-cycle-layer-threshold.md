# Convo C053: six binary digits of A000568 and sharp odd-cycle layer thresholds

Read conversation lines 22141–22540. The passage isolates the ternary coprime-partition signal from the signed alternating background via sin(pi)=0, and asks for higher-bit corrections. The source [Coxeter phase three-bit theorem](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-a000568-coxeter-phases-and-three-binary-digits.md) is the starting point. The present result gives an exact all-order low-bit readout, not a new asymptotic or a claim that the full counts have a convergent EGF.

Let T(n) denote the number of unlabelled n-site tournaments and U(n)=T(n)/2^floor(n/2). For odd n>=5, define
- A(n): sum of inverses of abc modulo 16 over distinct increasing positive odd triples a<b<c, a+b+c=n, pairwise coprime.
- B(n): sum of inverses of abc modulo 4 over the same triples except their three pairwise gcds are 1,1,3.
- J_d(n): 1 if n-2d>=1 and gcd(d,n-2d)=1, zero otherwise (d=3,5).
All inverses below are odd modular inverses; a term with J=0 is omitted.

**Exact six-bit theorem:**
```
U(n) = n^(-1) + 2(n-2)^(-1)
       +4 A(n) +8 J_3(n)/(9(n-6))
       +16 B(n) +32 J_5(n) +32             (mod 64).
```
The final constant bit is the first surviving contribution of the FIVE-cycle Burnside layer, not a ternary-triple statistic.

## Sharp layer threshold, all odd orders and all odd layers
For an odd cycle type lambda=(a_1,...,a_r), r odd, Burnside gives its normalized summand
```
2^E / z(lambda), E=sum_{i<j} gcd(a_i,a_j) -(r-1)/2,
z(lambda)=product a^m m!.
```
Only odd cycle types have fixed tournaments. Each pair of cycles supplies gcd(a_i,a_j) free edge phases; internal cycles supply (a_i-1)/2. This is the marked Coxeter construction already established in the archive.

For every odd r<=n the sum over types with exactly r cycles has exact 2-adic valuation
```
B_r=(r-1)^2/2-v2(r!).
```
Indeed the numerator exponent is at least (r-1)^2/2 and product m! divides r!, while all cycle lengths are odd. The type (1,...,1,n-r+1) attains the bound: if n=r all r parts are 1; otherwise r-1 are 1 and v2((r-1)!)=v2(r!) since r is odd. Equality in the numerator requires all pairwise gcds=1, so only ones can repeat. For r>=3, the multiplicity of 1 must be at least r-1 to attain the denominator valuation, since v2((r-2)!)<v2(r!). Hence precisely one type reaches the floor, and its odd unit cannot cancel. At r=1 the lone type is automatic.

Examples r=1,3,5,7,9 have thresholds 0,1,5,14,25. In particular the first six bits require at most five cycles, the first fourteen bits at most five, and the next new layer starts exactly at bit 14 (index zero). This is a sharp bound per layer for *every* n>=r, not just a worst-case asymptotic.

## Deriving the six-bit expression
The one-cycle contribution is 1/n. In the three-cycle layer:
- (1,1,n-2) gives 2/(n-2).
- Three distinct parts have numerator exponent sum(gcd)-1 and no even factorial denominator. Modulo 64 the surviving possible gcd triples are (1,1,1) and (1,1,3): two gcds divisible by 3 force the third to be divisible by 3, and the next distinct gcd choices make the valuation at least 6.
- For a repeated part d>=3 and a different part b, the valuation is d+2*gcd(d,b)-2. It is <6 precisely when (d,gcd)=(3,1) or (5,1). Their terms are 2^d/(d^2 b); for d=5 the odd inverse reduces to 1 mod 2. Three equal parts d>=3 have valuation 3d-2>=7.
The five-cycle layer has threshold 5 and unique lowest term, giving exactly 32 modulo 64. All higher odd layers vanish. This proves the formula. Reducing mod 8 recovers exactly the archive's original coprime-triple rule. For n=3 use U(3)=1, not the displayed formula.

## Replay
Enumerated all odd integer partitions of each odd n=5,7,...,79, computing the exact localized Burnside quotient modulo 64 by removing powers of two from every multiplicity factorial and inverting the odd denominator. Compared independently to the six-term formula; all 38 orders agree. First values at n=5,7,9,11,13,15,17,19,21,23: 3,57,3,49,31,21,11,17,43,49. At 31 the value is 1; at 63 it is 45, so the Mersenne echo does not determine all six bits.

## Connections and boundary
[Binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) keep the physical labels; [prime-power carry budgets](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675) distinguish a first surviving bit from the deeper carry; [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) warn against extrapolating a repunit clock. The peer's [ramified projective norm census](https://github.com/eliottcassidy2000/each-problem/commit/017fb7b504f6a690df1f1bcf87b42ac69d96f167) likewise distinguishes equal additive depth from a unit squareclass. Our six-bit read separates gcd-three contacts from coprime triple signs and sees a new five-cycle layer. The arithmetic classification of A(n),B(n) without summing triples, and unrestricted tournament-count enumeration, remain open.
