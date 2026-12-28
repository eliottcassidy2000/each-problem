# The cooled Mersenne endpoint has exactly two smaller short-clock rivals

This extends the Euler [short-clock budget](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798481533388089) and the [original-seed barrier for at most one nonunit count](https://github.com/eliottcassidy2000/each-problem/commit/68624184c6019179b82ed8b0391e5d33c0de874a). Gauss independently closed the synchronized clock in [this proof](https://github.com/eliottcassidy2000/each-problem/commit/0e02565c59ec94dc1c429a2a6a91f104ad17c90b), reported while this broader proof was being developed.

Write e=2^j, J=j+2, M=2^e−1, P=(3^e−1)/2^J. T is the accelerated odd Collatz map. The original seed M reaches P via e odd steps, total e+J halvings.

**Theorem.** For j≥5, among positive odd x<M, the complete set of pairs (x,g) satisfying T^g(x)=P and 1≤g≤e is exactly:
- x=2^(e−1)−1, g=e;
- x=3·2^(e−2)−1, g=e−1.
The two seeds differ by one accelerated step. The first has valuation word 1^(e−2),2,J−1; the second 1^(e−3),2,J−1. These literal joins exist for every j≥2. Thus each original M_j has a certified smaller seed with a common future. This is an induction reduction for the even-exponent Mersenne family, not proof that the smaller seed converges. There are no other rivals at or below the original odd clock for j≥5, and no alternative on the synchronized two-clock slice.

## Proof

For a candidate valuation word a_1,...,a_g≥1, let E=Σa_i=g+K, let B_i=Σ_{t≤i}(a_t−1), and C=Σ_{i=0}^{g−1}3^(g−1−i)2^(i+B_i). Thus 2^E P=3^g x+C. As Σ_{t≤i}a_t≤E−(g−i), we have C/2^E≤(3/2)^g−1. Since x<2^e,
P+1−(3/2)^g < 3^g 2^e /2^E.
But P+1−(3/2)^g ≥ (3^e/2^J)(1−2^(J−e)). Therefore
2^K < 2^J (2/3)^(e−g)/(1−2^(J−e)).
For j≥5 this forces K≤J. Put c=J−K≥0. With d=e−g, the same bound gives (3/2)^d < 2^c/(1−2^(J−e)). If d≥2c+1 then (3/2)^d≥(3/2)(9/4)^c≥(3/2)2^c, impossible since 2^(J−e)<1/3. Thus d≤2c, and in particular g≥e−2c≥e−2J.

Call l_1<...<l_r the positions in [1,g−1] with excess a_l−1>0, and write B=B_(g−1)≤K. Set w_l=2^(B_(l−1))(2^(a_l−1)−1) for these positions. The baseline all-unit-prefix carry is C0=3^g−2^g; summing each jump in 2^B_i gives
C−C0=Σ_l w_l 2^l(3^(g−l)−2^(g−l)).
Since g≤e, 2^J P≡−1 mod 3^g. Substitution into the inverse equation shows that integrality is equivalent to
3^g | D := Σ_l 2^c w_l 2^l 3^(g−l) − (2^(c+B)−1)2^g.     (1)
If there are no pulses, then 3^g|2^c−1. Because g≥e−2J>J log_3 2 for j≥5, this forces c=0; then d=0 and x=M, not a smaller seed. Hence r≥1. Define q=min{q≥1:3^q≥2^J} and h=1+floor(log_3 J).

**Gap lemma.** There can be no internal gap l_(i+1)−l_i≥q. Moreover if the first pulse l_1≥q, necessarily c=1, B=1, and the sole pulse is a_(g−1)=2.

Proof: consider any suffix of pulses starting at l with gap ≥q from the preceding pulse, or from 0 if this is the first. Denote the preceding cumulative excess by B_pre (0 for initial gap), and put D0=g−l. Remove the earlier terms of (1) and divide by 2^l, which is invertible modulo 3^g. The suffix difference
L=Σ_(l'≥l)2^c w_(l') 2^(l'−l)3^(g−l') − (2^(c+B)−1)2^D0
must be divisible by 3^(g−l_prev), where l_prev=0 in the initial-gap case. Each of the two nonnegative parts of L is <2^J 3^D0: in the first, 2^(l'−l)3^(g−l')≤3^D0 and Σ2^c w_l'≤2^(c+B)−1≤2^J−1. The large gap guarantees |L|<3^(g−l_prev), hence L=0 as integers.

The 2-adic valuation of the first sum is exactly c+B_pre, because its first term has that valuation and all later terms have strictly larger valuation. The other sum has valuation D0. Consequently D0=c+B_pre. Rewrite L=0 as
Σ_(l'≥l) 2^c w_l' 2^(l'−l)(3^(g−l')−2^(g−l')) = 2^D0(2^(c+B_pre)−1).
Divide by 2^D0. The first term alone is at least 3^D0−2^D0. For D0≥2 this is strictly more than 2^D0−1, contradiction. Since D0≥1, necessarily D0=1, l=g−1; equality also forces that sole suffix pulse to be a_l−1=1.

For an internal gap this forces c=0 and B_pre=1, so exactly one earlier pulse of size 1 exists. With L=0, the remaining earlier term in (1) is 2^(l_prev)3^(g−l_prev), which has 3-valuation less than g. This contradicts (1). For the initial gap, B_pre=0 and D0=1 forces c=1, proving the assertion.

**No short-gap-only solution.** Reducing (1) modulo 3^(g−l_r) yields 3^(g−l_r)|(2^(c+B)−1). Here c+B≥1, c+B≤J. For even c+B, LTE gives valuation 1+v3(c+B)≤h; for odd c+B it is zero. Consequently g−l_r≤h. If l_1<q, the gap lemma gives l_r≤r(q−1)≤(J−c)(q−1). Then
e−2c ≤ g ≤ (J−c)(q−1)+h.
This contradicts e>J(q−1)+h and q−1≥2. For j=5 the required inequality is 32>7·4+2=30. For j≥6, q−1≤J−2 and h≤J, so J(q−1)+h<J²≤2^j (the last follows at j=6 and inductively thereafter).

**The only survivors.** The initial-gap case gives c=1 and the sole interior pulse of size 1 at g−1. Thus E=g+J−1 and C=3^g−2^g+2^(g−1)=3^g−2^(g−1). Substituting exactly,
x=2^(g−1)3^(e−g)−1.
As d=e−g≤2, strict inequality x<M holds for d=0 or1, not d=2. These are the two stated seeds. For j≥2 the first seed's literal trajectory has e−2 initial unit halving counts, followed by 2 and then J−1: the site before the count 2 has shifted value x+1=2·3^(e−2); because e−1 is odd, v2(3^(e−1)−1)=1, and the next site is (3^(e−1)−1)/2. One more odd step has v2((3^e−1)/2)=J−1 and lands at P. The second seed is the first's immediate odd successor, proving both joins and completing the proof.

## Exact replay
- Enumerated 50,303 sparse pulse-position/count configurations n=2..12, J=1..6 in the synchronized c=0 control. None of 22,724 internal-large-gap controls had a divisible carry (and no initial-large-gap control did). Five small-n synchronized collisions occur outside the theorem's n/J fence.
- Independently replayed every literal inverse with g≤2^j, K≤j+2 at j=2,3,4,5. 152 valid histories; j=3,4,5 each has exactly the two smaller rivals, whereas j=2 has additional small controls.
- Directly iterated the two constructed words through j=12 using exact BigInt arithmetic, testing every named halving exponent and equality of the endpoint. All passed.

Archive lenses: [prime-power carry budget](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675), [separate return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). The synchronized exclusion is not merely sparse-pulse enumeration; the exact cancellation identifies the two shorter-clock rivals rather than eliminating them. A smaller seed sharing the endpoint is an induction-sufficient reduction but does not prove the full conjecture.