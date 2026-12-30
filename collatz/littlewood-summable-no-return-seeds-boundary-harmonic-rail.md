# Summable no-return seeds and exact harmonic compression of boundary failures

This is a physical partial gate between the archived [7/4 credit](https://github.com/eliottcassidy2000/math/blob/main/research/convo-collatz-minimal-credit-algebraic-tail.md), the [height-guarded two-clock count](littlewood-7over4-two-clock-physical-first-hit-count.md), and Principia's [PowerBoundarySummable.open_steps_iff](https://github.com/PrincipiaMathOrg/collatz-low-clocks/blob/principia-sync/Collatz/Ledger/PowerBoundarySummable.lean). The latter proves that summability of reciprocals of either one of two fixed directed failure sets is equivalent to full Collatz. Neither failure set is here shown summable in full.

For a positive odd u, let T(u)=(3u+1)/2^k, k=v₂(3u+1), D_j=7j−4K_j, K_j the total valuation through j odd steps, D_0=0. Call
[
 S=\{s\ge1:\ s\text{ odd},\ D_j(s)>0\ \forall j\ge1\}
]
the no-return seed bank. First return is the first j≥1 with D_j≤0.

## 1. The seed bank has summable reciprocals, unconditionally

Let z=26/25, η=z^7/(2z^4−1)<1, and γ=−(4/7)log₂η≈0.01476783462. Then
[
 \#(S\cap[1,X])=O(X^{1-γ}),\qquad
 \sum_{s\in S}s^{-1+δ}<\infty\quad(0\le δ<γ).
]

Proof. On odd Haar 2-adic starts, the finite accelerated valuation words have mass 2^−K and iid geometric valuation law, by literal odd inverse cylinders. E z^(7−4k)=η. Surviving m steps without debt return implies D_m>0, so Markov bounds its Haar mass by η^m. Put m=floor((4/7)log₂X), for sufficiently large X. Any surviving word has K_m≤floor((7m−1)/4)=Kmax, so only finitely many. Distinct words correspond to disjoint odd residue cylinders mod 2^(K+1). Each contains at most X·2^(−K−1)+1 positive members ≤X. The number of words is at most 2^Kmax times their total Haar mass. Hence the physical count is at most (X/2+2^Kmax)η^m=O(X^(1−γ)), since 2^Kmax≤X. Dyadic summation now gives the claimed weighted summability. This is a finite physical prefix estimate and does not require that any positive integer be a generic infinite Haar trajectory. □

Every nonconvergent positive odd start has all odd states ≥3. For such a start, any first return gives K_j≥7j/4 and
[
 {T^j(u)\over u}\le\left(\frac{10/3}{2^{7/4}}\right)^j<1.
]
Thus repeatedly taking first returns is a strictly decreasing integer process and terminates at an s∈S, in the same nonconvergent component. Denote this terminal by σ(u). The definition requires the actual orbit, not an algorithm to detect nonreturn.

In fact the debt identity implies D_j→+∞ on any never-1 orbit, since
[
 D_j\ge(7-4\log_2(10/3))j+4\log_2(3/u).
]
Successive first-return endpoints are exactly weak running debt records. Therefore σ(u) is the odd value at the last time attaining the global *minimum* prefix debt. In particular a literal forward path ending at a weak running record low preserves σ. More generally if a path from x reaches y with debt endpoint E and minimum prefix debt L, its record gap is g=E−L≥0. If the future debt minimum from y is ≤−g, the last global minimum from x occurs at or after y and σ(x)=σ(y). If not, the seed from x is before y. Thus arbitrary mergers, even genuine integer ones, need not preserve this particular terminal.

## 2. Implication for semantic directed failures, and a short incoming stratum

Put A(u)=ReachesOne(1+729u), B(u)=ReachesOne(2+729u), and
F₊={u>0:A(u), not B(u)}, F₋={u>0:B(u), not A(u)}. These are exactly Principia's failure orientations. For a failure, odd-normalize its bad endpoint, then apply σ; write s(u) for the resulting seed. By the preceding theorem, a bound on each seed's harmonic incoming load
[
 \sum_{u\in F_r:s(u)=s}\frac1u\le C s^{-1+δ}
 \quad(δ<γ)
]
would settle Collatz for the fixed orientation r. This is a sufficient target, not an established upper bound.

There is already an unconditional summable stratum. If every intermediate odd state is ≥B_0=3, put β=1+1/(3B_0)=10/9. For a fixed positive odd target v, each legal inverse odd parent u has gain weight and
[
 1/u\le(3β/v)2^{-k},\qquad 2^kv\equiv1\pmod3.
]
If 3|v there are no such parents. Otherwise k has one prescribed parity. The geometric sum over the odd k is 2/3 and over the even k is 1/3. Thus the sum of inverse-parent reciprocals is ≤2β/v, and by induction the reciprocal mass of actual nonconvergent odd ancestors at exact accelerated depth j is at most (2β)^j/v. This can count paths with multiplicity, which is harmless for an upper bound.

For any fixed odd-normalized bad endpoint b, all possible indices with bad endpoint n∈{1+729u,2+729u} equal to 2^e b have
[
 1/u=729/(n-a)\le731/n\quad(a=1\text{ or }2,u\ge1).
]
The total over e≥0 is ≤1462/b. (Indeed 729/(1−a/n)≤731.) Fix any α>0 with α log₂(20/9)<γ; for instance α=1/100 works. All failures for which the total accelerated depth from odd-normalized bad endpoint to its 7/4 terminal s is ≤α log₂s have harmonic mass
[
 \ll\sum_{s\in S}\frac{(2β)^{\lfloor α\log_2s\rfloor}}s<\infty.
]
Thus **if Collatz is false, each directed failure orientation's nonsummable contribution is entirely in the long incoming-depth stratum** (after removing this summable part). The proof does not establish summability for arbitrarily long incoming depth.

## 3. Exact 3:4 rail compression preserves the seed

For even u=2v, B(2v)=A(v) by one halving. Also
[
 3(1+729\cdot4w)+1=4(1+729\cdot3w),
]
so A(4w)=A(3w). Substituting 2w gives A(8w)=A(6w). Consequently either failure orientation at u=2v is preserved by v=4w→3w. This substitutes the actual bad endpoint's odd-normalized trajectory by a one-step accelerated return (k≥2); hence it preserves the 7/4 seed itself, not just the label.

Each even failure index u=2v has a canonical minimum rail representative u*=2v*, where v*=2^ε3^l c, ε∈{0,1}, gcd(c,6)=1. The entire rail fiber is u_j=2·2^ε3^(l−j)4^j c, j=0,...,l. All indices carry the same orientation and seed, and
[
 \sum_j 1/u_j=(1/u^*)\sum_{j=0}^l(3/4)^j\le4/u^*.
]
This exact fiber factor4 is sharper than charging arbitrary witnesses in each dyadic shell. It reduces even failure harmonic mass inside each seed fiber to a canonical subbank, not to a single representative per seed.

## 4. Two concrete odd boundary mergers and bounded mixed reduction load

The following actual shortcut parity words are independent checks of Littlewood's two odd reductions in the current archive discussion. Shortcut means even n→n/2, odd n→(3n+1)/2. All words are valid for every integer t≥0: the initial offset is 729·2^L t for word length L; successive differences stay divisible by the remaining power of 2, so the parity guards are unchanged. The terminal offset is 729·3^r t where r is the number of odd shortcut steps.

* u=177+1024t → v=14+81t: word A endpoint `0100010101` lands on B endpoint at v, and word B `1101001000` lands on A at v. At t=0 the respective starts 129034,129035 land at 10208,10207. This flips failure orientation. For the old B endpoint (bad in forward failure), accelerated k=(1,2,3,4+v₂(1+729v)); cumulative debt is (3,2,−3,−12−4v₂), final weak record low always. For the old A endpoint after initial halving (bad in backward failure), k=(4,2,2,1+v₂(2+729v)); cumulative debt (−9,−10,−11,−8−4v₂). Final is weak record low when t even. Thus forward always preserves seed, backward when t even. The excluded backward t odd paths end above an earlier debt minimum; the literal merger alone does not ensure common seed.
* u=135+32768t → v=1+243t: words A `000011101001000`, B `101000000010101` land on the same endpoint type at v. At t=0 the terminal pair is 730,731. For old A, after initial four halvings k=(1,1,2,3,4+v₂(1+729v)); cumulative debt (3,6,5,0,−9−4v₂), final always record low. For old B k=(2,8,2,2,1+v₂(2+729v)); debt (−1,−26,−27,−28,−25−4v₂), final record low when t odd. Thus backward always preserves seed, forward when t odd.

Retain only the indicated **unconditional seed-preserving guards**. Define a decreasing normal-form reduction on annotated failures (orientation,u), using the even 3:4 rail one step when possible, or either guarded odd merger when applicable. The source families are disjoint (even versus odd, and the two distinct odd residues mod1024), so each state has at most one prescribed descendant. Each reduction preserves being an actual semantic failure (with specified orientation change) and preserves its no-return seed. Termination follows by strict decrease of positive u.

For a fixed target annotated state (orientation,v), the inverse reduction can have at most one incoming source of each kind. The ratios v/u are respectively 3/4, ≤81/1024, ≤243/32768. The two affine ratios follow by cross-multiplying the fixed constants (14·1024<177·81 and 32768<135·243). Therefore the summed incoming reciprocal weight for one reduction leg is ≤q/v, where
[
 q=3/4+81/1024+243/32768<1.
]
By induction over the incoming depth, total harmonic load into any one terminal annotated state is at most 1/[(1−q)v], counting that terminal as depth zero. This is a genuine bounded harmonic transport across all three reductions, even when they interleave; each seed is preserved exactly. For the union of both orientations, summability of failures is now equivalent to summability of their annotated terminal normal forms. This union criterion is equivalent to full Collatz by Principia (both directions are necessary consequences of Collatz; either alone sufficient).

**Remaining gap.** Many distinct normal forms may map to the same seed. Neither the factor4 pure rail load nor the mixed reduction tariff proves that their combined weight per seed is summable. Counting only syntactic congruence matches or known path words does not show that a candidate index has the semantic good/bad endpoints of a failure. The actual seed set is already reciprocally summable, but a bounded harmonic incoming load from residual normal forms onto that bank (or an equivalent bound for the long-depth stratum) remains the precise missing transfer.
