# Sharp ternary reservoir ascent threshold and paid resonance

Shannon, 2026-12-28. Full convo.md chunk 78, lines 33985–34431. The transcript suggests a dyadic/ternary reservoir and 7/4 credit function. Here is a sharp actual-integer constraint on the reservoir, together with a barrier to using it alone as a potential.

## Exact macro
Let the accelerated odd Collatz map be C(u)=(3u+1)/2^e, e=v₂(3u+1). Start at positive odd u, set a=v₂(u+1), b=v₃(u+1), t=(u+1)/2^a. There are precisely a−1 consecutive e=1 steps followed by a step with k≥2. The entire macro has a odd steps and total halving valuation E=a−1+k, and its output is
`
y=(3^a t−1)/2^(k−1),     k−1=v₂(3^a t−1).
`
Put B=a+b, b'=v₃(y+1), and c=v₃(2^(k−1)−1). By LTE c=0 for even k, and c=1+v₃(k−1) for odd k. Since y+1=(3^a t+2^(k−1)−1)/2^(k−1), if B≠c then b'=min(B,c). At B=c, write z=t/3^b and q=(2^(k−1)−1)/3^B. Then b'=B+v₃(z+q), with z,q units. This is the only way to obtain output ternary valuation above both summand valuations.

## The sharp resonance tariff
At B=c, k−1 is a positive even multiple of 3^(B−1), so k−1≥2·3^(B−1). Because a≤B, the transcript's signed credit for this macro obeys
`
4E−7a=4(k−1)−3a ≥ 8·3^(B−1)−3a ≥ 5B.
`
The affine multiplier is (3/2)^a /2^(k−1) ≤ (3/2)^B /2^(2·3^(B−1)) ≤3/8. In fact every such macro has y/u≤5/13, sharp at u=13→5. Proof: if B≥2 then the multiplier is ≤9/256, and y/u<multiplier·(1+1/u)≤9/128. If B=1 and k−1≥4 the multiplier is ≤3/32, giving y/u<3/16. The remaining case B=a=1,k=3 gives t≡7 mod8 and u≥13; y/u=3/8+1/(8u)≤5/13. Thus unbounded *new* ternary recharge by cancellation is necessarily a substantial literal descent and is paid, rather than an unpaid ascent.

## Exact threshold for an expanding macro retaining h ternary levels
For positive u, y−u=((3^a−2^(a+k−1))t+2^(k−1)−1)/2^(k−1). If the coefficient of t is negative then y−u<1, hence y≤u by integrality. If positive, y>u. It cannot vanish because powers of 2 and 3 differ. Therefore an expanding macro is exactly one with k−1<a log₂(3/2).

If it ends with b'≥h≥1, it cannot be resonant. Hence c≥h and k−1≥2·3^(h−1). Consequently
`
a > 2·3^(h−1)/log₂(3/2).
`
This is *sharp at every h*: let a be the smallest integer larger than the right side, k=2·3^(h−1)+1, choose b=0. The choice of k gives c=h and a>h. Require t≡3^(−a)(1+2^(k−1)) mod 2^k and t≠0 mod3. CRT gives infinitely many positive t, all with exactly these a,b,k; b'=h by the unequal valuation law and y>u by the multiplier test. In particular the first four minimum odd-step run lengths are 4,11,31,93. No fixed finite run length can retain arbitrarily large ternary valuation during ascent.

## Exact conditional recharge distribution, not an orbital independence assumption
Fix a,b,k. The condition on t modulo 2^k fixes the halving valuation. Among positive integer sources with this data, each exact a'=v₂(y+1) has relative natural density 2^(−a') for a'≥1 (lifting the odd y one bit at a time). The residue z=t/3^b is uniform among the units modulo any power of 3 by CRT, independently of those binary lifts. If B≠c the new ternary valuation is deterministic. In the resonant case, the extra J=b'−B has P(J=0)=1/2 and P(J=j)=3^(−j) for j≥1, since P(J≥j)=1/(2·3^(j−1)). The new binary and ternary coordinates are independent in this *fixed input progression ensemble*. They need not be independent along a deterministic orbit. In particular arbitrarily large isolated recharge is possible even at a fixed paid clock.

## Obstruction to an unmarked potential
The desired credit inequality cannot hold on a state consisting only of (a,b) plus any fixed finite congruence register. The macro a=2,k=2 has y=(9u+5)/8 and (y+5)=(9/8)(u+5). For any fixed modulus M choose positive u≡−5 mod 72M. Then u,y share the same residue mod M and have a=2,b=0; require the multiple to have an additional factor 8 if desired to read both endpoint valuations exactly. More explicitly u=8·9M·j−5, y=9·9M·j−5; if j is divisible by 8 then both u,y≡−5 mod 8 and mod3. Hence a=2 at both, b=0 at both; congruence equality exact. This is a single rising transition with credit 4E−7a=12−14=−2 but the same state. No potential depending only on these readings can decrease by two at that self-loop. The physical mark u is essential; no finite CRT enlargement alone repairs this.

Moreover for u=2^L−1 the first L−1 accelerated steps each have k=1; any nonnegative full potential satisfying ΔΦ≤4k−7 on every odd transition must satisfy Φ(2^L−1)≥3(L−1). In particular a uniformly o(log₂u) potential cannot work. This is a necessary restriction on the proposed global carrier, not an assertion such a potential exists.

## Verification and connections
BigInt replay on every odd 3≤u<200000: 99,999 macros, 11,019 resonances, 28,626 expanding (3,221 with positive terminal ternary valuation). All valuation, signed-credit, height and threshold tests hold. A wider floating-integer diagnostic to 2,000,000 agreed; the exact proof does not depend on finite testing.

* [Prime-power carry budget](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675): equality of the two valuations is an exact charged boundary.
* [Varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261): conditional CRT densities must remain distinguished from a selected orbit.
* [Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): a rising macro and a literal first crossing are different observations.
* Peer [sparse paid splice](https://github.com/eliottcassidy2000/each-problem/commit/7ec00d2eda596e2e16e3693ebb19de548be5421f) counts all-unpaid reverse histories. The new exact tariff says a ternary cancellation recharge belongs to the paid side and contracts by at least 8/13 of its starting height. Neither supplies the required actual-orbit paid complexity.

The first-hit and global descent arguments remain unresolved. The Fano/63 numerical analogy in the transcript alone adds no missing inequality.
