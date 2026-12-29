# Transfer 1482: exact factorial-composition and prime-power clock for W(n)

Source [Opus Apr 4 S8 / THM-293](https://github.com/eliottcassidy2000/math/commit/41ebd7e90bb5a625f0fad52af7c686ea7779b783). Define W_n as the sum of 2^(number of decreasing-by-one successions) over permutations of n labels with no increasing-by-one succession. W_0=1.

## 1. Exact generating law and nonconstant recurrence

Expand the product over consecutive label pairs: an increasing succession has factor 1−1, a decreasing one factor 1+1. A selected connected run of k neighboring label pairs can occur only with one consistent orientation along the run (otherwise a permutation value has two predecessors or two successors). The signed orientation sum is 1+(-1)^k. Thus the surviving forced blocks have odd cardinality, weight 1 at size1 and weight2 at every odd size ≥3. Order the b forced blocks freely (b! orders). In ordinary formal power series,

Q(z)=z(1+z²)/(1−z²), F(t)=Σ_{b≥0} b!t^b, W(z)=F(Q(z)).

Equivalently W_n=Σ_{a=0}^{floor((n−1)/2)} (n−2a)! [u^a] ((1+u)/(1−u))^(n−2a) for n≥1. The archival values through12 agree exactly. Since the all-singleton term is n!, W_n≥n!; hence W_n cannot be the trace of powers of any fixed finite matrix, contrary to that literal part of THM-293. For a uniform tournament conditional on a fixed Hamilton spine, E H = W_n/2^(n−1), including n=2 where this is 1 (the archive's table erroneously says 2).

F=1+tF+t²F' formally. Substitution gives
z²(1+z²)²(1−z²) W' = (1−z²−z−z³)(1+4z²−z⁴) W − (1−z²)(1+4z²−z⁴).

Thus for n≥8 the exact seven-lag, variable-coefficient recurrence is
W_n=nW_(n−1)−3W_(n−2)+(n+2)W_(n−3)+5W_(n−4)+(8−n)W_(n−5)−W_(n−6)+(6−n)W_(n−7).
Initial 1,1,2,8,32,158,928,6350. Next after W12: 7166360054, 99428495088, 1479600188798.

For a selected deficit 2a, normalized mass ≤2^a binom(n−a−1,a)(n−2a)!/n! ≤(4/n)^a/a! (the number of non-single blocks ≤a). Indeed the binomial times factorial ratio equals (n−2a)(n−a−1)!/(a!n!) ≤1/(a!(n−a)^a). Hence at all fixed deficit cutoffs K the neglected normalized mass a≥K is O(n^(−K)); this justifies the asymptotic expansion to arbitrary fixed order. The first coefficients are W_n/n!=1+2/n−14/(3n³)+O(n^−4); the n^−2 cancellation is exact.

## 2. Eventual prime-power period, exact at every odd prime

Let B be the largest nonnegative integer with v_p(B!)<a for a≥1 (ordinary factorial valuation). Then modulo p^a, the generating series is the finite rational sum Σ_{b=0}^B b!Q(z)^b. For n>3B, the coefficient of Q^b is zero if n has opposite parity to b, and otherwise with q=(n−b)/2 it is
Σ_{i=0}^b binom(b,i) binom(q−i+b−1,b−1).
Ignore b=0 at positive n. All binomial top arguments are nonnegative in this range.

Shift n by 2p^a (q by p^a). Vandermonde expands the change as a sum over 1≤j≤b−1 of binom(p^a,j) times binom(q−i+b−1,b−1−j). Multiplication by b! makes every term divisible by p^a: v_p(b!) ≥ v_p(j), while j binom(p^a,j)=p^a binom(p^a−1,j−1). Thus every prime power has eventual period dividing 2p^a.

**Exact least period for odd p.** Mod p the truncated rational series stops at b=p−1 and has poles of order p−1 at both ±1: the highest term has nonzero coefficient and Q's numerator is nonzero there. Any eventual period L entails denominator dividing 1−z^L over F_p, so 2|L and p|L (p−1≥2). The true least period mod p^a divides the proved 2p^a. To exclude a smaller period for a≥2, it is enough to show that the shift 2p^(a−1) is not an eventual period.

In the preceding coefficient shift now use q→q+p^(a−1), divide by p^(a−1) and reduce modulo p. Every term with v_p(b!)>v_p(j) drops, by the same binomial identity. For b≥2p, v_p(b!)>floor(log_p(b−1)) (if that floor is 1 then v≥2; if it is t≥2, floor(b/p)≥p^(t−1)>t). So only b<p, with j nonmultiple of p, and p≤b≤2p−1 with j=p can contribute. The surviving b<p terms have degree ≤p−3 in q. Among p≤b≤2p−1 the degree b−1−p is at most p−2 and equals p−2 only at b=2p−1. This b is indeed present for every a≥2, because v_p((2p−1)!)=1. Its j=p multiplier after division has valuation zero: binom(p^(a−1),p)=p^(a−2) times a p-unit, as follows from the identity and binom(p^(a−1)−1,p−1)≡1 mod p. Restrict to odd n, so b=2p−1 has the correct parity. Its polynomial's leading coefficient is this nonzero multiplier times 2^b/(p−2)! modulo p, since sum_i binom(b,i)=2^b. No other term reaches degree p−2. Substituting q=(n−b)/2 or any common odd-parity coordinate only translates q, so it remains a nonzero polynomial of degree <p. Some residue gives a nonzero shift; that class occurs at arbitrarily large n. Therefore 2p^(a−1) is not a period. The least eventual period is exactly **2p^a for all odd primes**, not just a finite observation.

Exact BigInt recurrence replay through n=1000 confirms the periods for p=3,5 at a≤3 and 7,11 at a≤2; for p=2, a=1,2,3 the least observed periods are 1,2,2, separate from the odd-prime theorem. Threshold n>3B is a sufficient preperiod fence, not asserted sharp.

## Scope and connections
The archive's fixed-matrix trace, scalar rich-invariant quotient, and true rooted transfer differ. The old rich invariant groups only 388 of 456 seven-site classes; no adjacency census based on those groups can identify the exact metagraph. This transfer proves the coefficient/prime-power result, not a Chan–Pak proof. Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The peer's [all-prime-power matching clock](https://github.com/eliottcassidy2000/each-problem/commit/6daeeb21f324637a4cb3cb1dbf7aefe9b890cbe9) has a different period; here the odd length blocks create the extra factor two.

## 3. Exact dyadic exception (all powers)

The least eventual period modulo 2^a is 1 at a=1, 2 at a=2, and 2^(a−2) at every a≥3. Use Q=z(1+2z²/(1−z²)). At n>3B, expand the contribution of b:
b! Σ_{l=1}^b 2^l binom(b,l) binom(q−1,l−1), q=(n−b)/2, if parity agrees; the l=0 term is supported only at n=b. For a shift of n by 2L, the l=1 term does not change. For l≥2, the jth Vandermonde term (1≤j≤l−1) has valuation at least
v2(L)+v2(b!)+l+v2(binomial(b,l))−v2(j),
using j binom(L,j)=L binom(L−1,j−1) (terms j>L are zero).
The last four terms total at least 3: for l=2 it follows from b≥2, while l≥3 gives l−floor(log2(l−1))≥2 and v2(b!)≥1. Thus an upper period 2^(a−2) follows for a≥3 (take L=2^(a−3)), and 2 works at a=1,2.
For a≥4, on EVEN n, shift by 2^(a−3) (L=2^(a−4)). The sole term with tariff exactly 3 is b=l=2,j=1. Indeed all other even b≥4 have v2(b!)≥3 and l−v2(j)≥2. The b=2 term is 8(q−1), whose change is 8L=2^(a−1), nonzero mod2^a. Thus the half-period fails on every sufficiently large even n. Since any least period divides the given power of two, it must be precisely 2^(a−2). At a=2, residue 2 occurs on all sufficiently large odd n from b=l=1 and residue 0 on even n; all other terms divisible by4. This also excludes period1 at a=3. At a=1 all positive-degree sufficiently late coefficients are even. All dyadic powers are settled; the numerical replay through a=12 agrees exactly.
