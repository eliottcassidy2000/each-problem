# Exact parity of the minimum 2-adic q-Burnside shell

2027-01-02. Actual archive [Oracle S1 q-Burnside](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-738-from-oracle-2026-05-07-oracle-2026-05-07-s1-q-burnsi.md) and today's peer minimum-term theorem. Let G_n(2)=Σ_λ 2^{B(λ)}/z_λ, summing ordinary cycle partitions, with
B(λ)=Σ_i floor((l_i−1)/2)+Σ_{i<j}gcd(l_i,l_j), z_λ=∏l_i ∏_l m_l!.
Put e(λ)=B−v₂z, S(λ)=n/2−e(λ), t=floor(log₂ n), v=v₂(n). All term e are nonnegative for n≥5 by the prior minimum theorem. Since the normalized individual odd-denominator terms are 2-adic units at the minimum e, parity of the set of minimizing partitions decides whether that valuation survives summation.

## All minimizing partitions, n≥16

* Powers of two: unique [n].
* Odd n or n≡2 mod4: unique [2^t,n−2^t].
* n≡4 mod8: [2^t,n−2^t], and additionally [2^t,2,2] exactly when n=2^t+4.
* n divisible by8, not a power of two:
  - If v=t−1 (n=3·2^(t−1)), [n] is unique.
  - Otherwise put R=n−2^t. There are 3φ(R)/4 partitions with largest part 2^t: namely [2^t,a,b] where a,b are odd coprime and a+b=R, or a,b≡2 mod4 and gcd(a,b)=2, a+b=R. Add the one partition [n] iff v=t−2.

In the last branch R is a positive multiple of 8. The first pair count is φ(R)/2 and the second φ(R/2)/2=φ(R)/4. The resulting minimum-shell count has odd parity precisely when either R=8 or v=t−2, but not both. This completely characterizes equality between v₂G_n(2) and the minimum individual term exponent. On the even-parity cases the minimum cancels, so the valuation is at least one more.

## Proof of the classification

For a cycle l let b(l)=v₂(l)+1 for even l, b(l)=1/2 for odd l. Then S=Σ b(l)+Σ v₂(m_l!)−Σ_pair gcd. Distinguish a cycle d of maximum 2-height h. With E the remaining cycles, define local loss δ(l)=gcd(d,l)−b(l). The exact saving is

S=b(d)−Σ_(l∈E)δ(l)−(P_E−V_E)+v₂(m_d),

where P_E is the pair gcd sum on remaining cycles and V_E their multiplicity factorial valuation. P_E≥V_E by charging equal-cycle pairs. Loss δ≥1/2 for odd l, ≥0 for height1, ≥1 for height2, ≥4 for height≥3 (provided d's height is at least that of l). If h≥2, repeated copies of d pay at least 1 each, enough for v₂(m_d)≤m_d−1; if h≥3 repeats pay at least 4 each, so any repeated d forces total loss at least 3. Thus the general saving bound is h+1 for h≥2. For h≤2 the bound S≤3 holds for n≥5: for h=0 use S≤r/2+v₂(r!)−binom(r,2)≤1; for h=1, only a repeated distinguished length 2 needs attention (every other repeated even length costs ≥1 above b). If that length occurs twice and there are ≥3 cycles, the remaining pair costs pay its extra multiplicity tax. If all distinguished multiplicities are ≥3, the leftover pair bound binom(r−1,2)−(r−2) pays v₂(m_d) for r≥5. At r=3,4 this is checked directly: a multiplicity four means all remaining cycles even, so their gcd costs are at least 2 each; a multiplicity three has v₂(m_d)=0. The two-cycle length-2 repeated deficit occurs only n=4. This establishes the required bound for low heights.

If h=t the distinguished l is exactly 2^t and occurs once. In odd n the minimum theorem requires loss 1/2: only one odd remaining cycle, since adding any further cycles either raises the local loss or pays a strictly positive remaining pair cost. In n≡2 mod4 the required loss is zero, so there is exactly one height-one remainder. At powers of two there is no remainder. Lower heights cannot tie these savings by the general h+1 bound.

For the two remaining congruence classes, when h≥3 any nonempty remainder totalling 0 mod4 forces loss≥1 (an even number of odd cycles, or a higher even cycle, or at least two height-one cycles). A remainder divisible by8 forces loss≥2: one high even cycle costs≥4; two odd cycles must be distinct and pay at least 1 pair cost; two height-one cycles must be distinct and pay at least 2 pair cost. Other two-cycle combinations cannot total 0 mod8 with loss≤2. At least three remaining cycles cannot have loss≤2: if all even, their pair cost is at least twice binom(r,2)−(r−1); if odd cycles occur there are at least two, so local loss≥1, and r=3 gives P_E−V_E≥2 (three pair gcds less at most one factorial valuation), while r≥4 gives ≥3. Repeated distinguished cycles were already excluded at such low loss.

For n≡4 mod8, h=t requires loss1. The only single remainder is height2, and the only two-cycle loss1 is equal length2,2 (their pair gcd 2 less multiplicity tax1). There is no smaller h tie: h=t−1 would need loss zero but the total is divisible4; a single cycle has v=2 and saving3<t for n≥16. For n divisible8 and not a power, any smaller h≥3 with nonempty remainder loses at least 2, and h≤2 never reaches the minimum-theorem saving max(t−1,v+1)≥4. Only the single cycle can supplement the h=t, loss2 bank when its saving ties. The two-cycle possibilities for loss2 are precisely the coprime odd and gcd-two height-one pairs listed above, which proves the classification.

## An exact first cancellation family

For n=2^t+4 with t≥5, the two minimum terms [2^t,4] and [2^t,2,2] both have odd denominator 1 after removing their common factor 2^e. Exactly two terms occur at exponent e+1: [2^t,1,3] and [2^(t−1),2^(t−1)+4]. To see this, at h=t just enumerate the partitions of remainder 4 (only [1,3] has loss2); at h=t−1 the required loss1 has a single height2 remainder, as above; lower h cannot tie (n divisible4 forces positive loss for h≥3, and h≤2 saves≤3<t−1). Hence at precision mod4 the leading sum is 2+2+2≡2, and
    v₂G_(2^t+4)(2) = 2^(t−1)+3−t   (t≥5).
At n=20 the extra cancellation is three layers rather than one; at n=12 there are three minimum terms including [12], so none. These small exceptions and the general minimum parity formula match exact partition scans through n=52.

The even-count minimum shells on general n divisible8 require higher-layer analysis; this note does not assert their exact full valuations.

Three archive lenses:
- [signed pair-orbit correction](https://github.com/eliottcassidy2000/math/commit/955f0f4d7c1b39162f87f848e79435865dfcd339): the cycle-pair register is the actual 2-adic loss.
- [integral Burnside shells](https://github.com/eliottcassidy2000/math/commit/338209ea9668528c115abe532347271cdb8a4650): distinguish termwise minima from cancellation.
- [separate Lucas/Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): dyadic height and actual parity are different marks.
No literal even-q permutation alphabet or Chan–Pak realization follows.
