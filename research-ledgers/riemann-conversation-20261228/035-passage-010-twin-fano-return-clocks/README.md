# Corpus 35, passage 10 (lines 2957–3605) — exact modular displacement clocks

Passage SHA256 cb93700f9d8c3d0f67b6faed5aaf0d04185bdcd63a6377c48335f12b3546d863. Mathematical extraction: the twin-prime Fano line modulo 24, the 2/4/8 displacement directions, primitive-depth clocks, and the distinction between independent and closed triples. The original [Zsigmondy power-orbit result](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/zsigmondy_clock_geometry_natural_numbers_20261209.md) establishes exact prime-power birth periods; here the clock is a different literal displacement operator. No nonmathematical claims.

## 1. Every modulus, every admissible integer gap

Let m>=2 and h be an integer, take the admissible modular starts a with both a,a+h units mod m, and define
```
D_h(m)={(a+h)/a mod m : both are units}.
```
The set is empty iff 2|m and h odd. Otherwise use CRT. At a local modulus p^k write s=min(v_p(h),k), interpreting v_p(0)=infinity. Define H_0=(Z/p^k)^*, H_j={x unit:x=1 mod p^j} for 1<=j<=k. If s=k, D={1}. If s<k, then precisely
```
D=H_s \ H_(s+1).
```
Proof: d−1=h/a has valuation exactly s; conversely solving for a modulo p^(k−s) yields a unit, with exactly p^s lifts (at s=0, x−1 must be a unit). Since d is a unit, each lifted a+h is a unit as well. Therefore uniform admissible starts give uniform displacements, independently across CRT prime powers. When p=2,s=0 the two nested groups coincide and no displacements exist.

Put r=[H_s:H_(s+1)] (r=p for 1<=s<k, r=p−1 at s=0), omitting trivial local cases s=k. Then D occupies all nonidentity cosets in H_s/H_(s+1), uniformly within each.

## 2. Exact generated group and two-step law

Locally if r>2 then D occupies more than half of H_s. Hence D·D=H_s: for any x the sets D and xD^(-1) have intersection. If r=2 then D is the unique nonidentity coset and D²=H_(s+1). For s=k both are trivial. Define K to be the CRT product of H_s at r>2, of H_(s+1) at r=2, and the trivial groups at s=k. Thus D_h(m)^2=K exactly. Every odd-length product of >=3 displacement factors is D_h(m)K, a coset of K; each positive even-length product gives K. If no r=2, D K=K and H=<D>=K. If at least one r=2, their bits are locked together: H=K union dK for any chosen d in D. Consequently there is ONE joint period-two line, not an independent evolution bit at each binary gate. The only potential r=2 gates are the active 2-adic level (1<=v2(h)<k at 2^k) and the prime 3 when 3 does not divide h. This is a literal all-precision generalization of the Fano displacement plane.

The conserved multiplicative observables are exactly the characters of the ambient unit group trivial on H: their values are unchanged by every possible one-step modular transition. Proof in both directions is immediate from the generating definition. This is necessary conservation on physical sequences of admissible starts; the generated group by itself does not assert such sequences exist.

## 3. Complete independent-draw clock (all frequencies)

Take independent draws from the uniform admissible-start displacement distribution, not a correlated walk along actual primes. A local character trivial on H_s has expectation 1. For a character nontrivial on H_s but trivial on H_(s+1), the expectation is −1/(r−1) by subtracting the subgroup sum from the whole-group sum. For a character nontrivial on H_(s+1), it is 0. The exact local k-step law (here write j for step count to distinguish the prime exponent) is supported on H_s, uniform within each H_(s+1)-coset, and on the quotient:
```
P_j(identity)= (1+(r−1)(−1/(r−1))^j)/r,
P_j(each nonidentity)=(1−(−1/(r−1))^j)/r .
```
For j>=1 this follows from the full nonidentity uniform transition matrix, or directly from Fourier inversion. For r=2 it is deterministic parity, at r>2 the total variation from uniform equals (r−1)/r·(r−1)^(-j). CRT products give exact independent frequencies; with binary gates present the asymptotic distribution alternates between two uniform cosets of K, with quantified convergence on the other factors. No assumption about prime frequencies is involved.

## 4. The Fano planes and the actual 2,4,8 seam mod 24

The unit group E=C2³ has all additive gaps even, classified by gcd(h,24):
| gcd | D | H |
|---|---|---|
|2|11,23|1,11,13,23|
|4|5|1,5|
|6|7,19|1,7,13,19|
|8|17|1,17|
|12|13|1,13|
|24|1|1|

The two rank-two planes intersect in {1,13}; as Fano lines their nonidentity parts share point 13. The 2-gap invariant character equals the quadratic 3-character on odd prime residues as stated in the source. Two independently marked 2-displacements have product in {1,13}, explaining the remaining even-return line.

More unexpectedly, take the three gap sizes 2,4,8 once each. To have a *literal* sequence of unit residues modulo 24, the only possible orders are 2,4,8 and 8,4,2. Modulo 3 the two increments +2 and one +1 must alternate: from a nonzero residue the only nonzero increment which avoids zero flips it to the other nonzero residue. Any allowed start is 2 mod3, odd. Modulo 8 all gaps are even, so no further obstruction. The three multiplicative displacements on either admissible order are {5,17,11} or {5,17,23}, as an unordered set. The subgroup generated by 5,17 is {1,5,13,17}; neither 11 nor 23 belongs, so both triples are bases of E. Their exterior volume in F2³ is nonzero. This is an actual independent triple in the same cube where the twin displacement line is dependent: a closed twin line has product 1, whereas the marked 2,4,8 triple spans all three directions. Their sequential order is not arbitrary; exactly two out of six permutations physically survive. For example 5,7,11,19 are actual prime sites with those ordered gaps, but not claimed consecutive.

## 5. Replay

All moduli m=2,...,120 and h=0,...,m−1: 7,259 literal displacement banks against the local CRT characterization. On every nonempty bank independently multiply the full displacement multiset twice and three times; compare every unit residue with the rational product formula above. 10,858 exact bank/step checks. The six mod24 rows verified by direct enumeration. The analytical formulas apply at arbitrary height and modulus.

## Three archive lenses and peer connection

- [Truncated coset joint-parity spectrum](https://github.com/eliottcassidy2000/abstract-structures/commit/03ad26093fa6b5bbcc10e2b3d9259160ff4d9c85): preserving an entire frequency register is stronger than only testing exact parity; here Fourier distinguishes all nonbinary relaxation eigenvalues.
- [24/48 cubic trace-plane carrier](https://github.com/eliottcassidy2000/numerology/commit/0be21b4a22179a854ddd09c440f06b2751310412): the number 24 can be a literal marked carrier without identifying distinct groups. Here CRT and group generation, not raw cardinality, determine the two binary gates.
- [Dyadic carry and Monsky character on the same word](https://github.com/eliottcassidy2000/translations/commit/7c357210c0bd3ca368e34491dbd059d7f2be5010): joint phase marks must live on the same physical sequence. The two admissible 2,4,8 orders show why unmarked independent steps cannot certify chronological survival.
- Peer's [exterior algebra cyclic seam](https://github.com/eliottcassidy2000/each-problem/commit/b0a5e67076ebe985ec8913066f67b7c5a6974706) finds rank loss when three independent directions do not synchronize with period eight. Here an actual three-gap order admits a full exterior rank but the two local binary return clocks remain locked. Different exact modes of observation.

No claim of infinitude of twin primes, actual prime-gap distribution, Fermat cutoff, or Collatz convergence.
