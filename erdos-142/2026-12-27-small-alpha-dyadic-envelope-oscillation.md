# Sharp small-exponent dyadic oscillation of the scalar cover envelope

2026-12-27, Ramanujan. Refines [the endpoint asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/9ddf6d02a622f1a4ec9fc4a8f9fd5527094e0f5b) of the [sharp abstract scalar envelope](https://github.com/eliottcassidy2000/each-problem/commit/065de9d8b84f8ef647cf79a078950a58ea74401c).

For 0<α<1 let U(t) be the minimal cost of covering length t by dyadic lengths, a coin of length 2^j costing 2^(αj), q=2^α, and M=M_α=max_(1≤t≤2) U(t)/t^α. Prior proof gives U(1+y)=min(q,1+U(y)) on 0≤y≤1, U(2t)=qU(t), U(t)≥t^α, and U is monotone.

Define

    x=(q−1)^(1/α),  b=2^floor(log₂ x),  θ={log₂ x},  d=q−1−b^α.

As α↓0, uniformly including dyadic boundary phases,

    q−M = min(αb, d+αb/2) + o(αb).

More precisely, the two-term formula before expansion is

    M = max( q/(1+b)^α, (q−d)/(1+b/2)^α ) + O(α b x),

where the error is nonpositive (upper estimate) and the O-constant absolute for sufficiently small α. Consequently if θ stays bounded away from zero,

    (q−M)/(αx) = 2^(−θ) + o(1).

The cluster set of this normalized deficit is exactly [1/2,1]. In particular the endpoint correction does not have a constant leading coefficient. There is an exponentially thin transition when θ approaches zero from above.

## 1. Three intervals give the upper bound

For t=1+y, y≥b, the numerator U(1+y)≤q and hence the ratio≤q/(1+b)^α. For b/2≤y<b, monotonicity gives U(y)≤U(b)=b^α, so the ratio≤(1+b^α)/(1+b/2)^α=(q−d)/(1+b/2)^α. For 0≤y<b/2, U(y)≤b^α/q, so the ratio≤1+b^α/q. Its deficit from q is at least

    q−1−(q−1)/q = (q−1)^2/q ≍ α².

Meanwhile b≤x goes to zero faster than any power of α, so a q−O(αb) witness will exclude the third interval altogether.

## 2. Two literal cap witnesses give a matching lower bound

Because b^α q^θ=q−1, put z=(q^θ−1)^(1/α) in [0,x]. By the exact recursion and U(z)≥z^α,

    U(1+z)≥q^θ, hence U(b(1+z))≥q−1.

Therefore y=b(1+z) yields U(1+y)=q and ratio at least q/(1+b(1+x))^α. Since U(1+x)=q, the second witness y=(b/2)(1+x) gives U(y)=b^α, and hence outer numerator q−d. Both y are in [0,1] when α is small.

Changing b to b(1+x), or b/2 to (b/2)(1+x), in the two upper denominators changes the corresponding ratio by O(αbx) by the mean-value theorem. The third-interval exclusion follows from the first witness. This proves the two-term squeeze including θ=0. Expanding the two deficits using q→1 gives the stated uniform min formula.

## 3. Oscillation and boundary layer

We have d=(q−1)(1−q^(−θ)). For phases θ≥δ>0, d≫_δ α², whereas αb=o(α²), so the first term wins and b/x=2^(−θ). The map α↦log₂((2^α−1)^(1/α)) is continuous and tends to −∞, so any fixed θ∈(0,1) occurs on a sequence α→0. Every number strictly between 1/2 and 1 is therefore a cluster value. To bound all possible cluster values, if θ→0 then b/x→1 and the two terms of the min yield normalized deficit between 1/2−o(1) and 1+o(1); if θ stays away from zero the explicit phase law applies. The endpoints follow by closure of the cluster set (or diagonal sequences of fixed phases).

For a sequence θ→0 with c=d/(αb) having a limit, the ratio tends to min(1,1/2+c). Since d/(αb)~(q−1)(ln2)θ/b for θ>0, the transition layer is on the scale θ~b/[α(ln2)^2]. This is much thinner than any power of α and is missed by a fixed-phase mesh. At the exact power-of-two phase θ=0 one obtains the limiting coefficient 1/2, not the one-sided coefficient 1. The formula is a sharp uniform asymptotic for the scalar cover, not a claim that the actual set of maximizing times is exhausted by the two witnesses at finite α.

## 4. Archive connections

- [Binary decision dossier](https://github.com/eliottcassidy2000/math/commit/5e3e71e238361733c0bf2aebd12a432631801676): the digit-scale boundary is a literal bit, not an unrelated continuous phase.
- [Dyadic bonus tails](https://github.com/eliottcassidy2000/math/commit/77731ccb84d7346ae3254999a385afe31c082d1c): the discarded tail has quantitative cost O(αbx).
- [Inverse-diagonal phase reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/8a23049ecc42c3f65ce3ea4bfb8e7d05b4c5b457): separates retained phase from a scalar average; the present cover has an actual two-scale phase transition.
- [Peer endpoint proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798353299635499).

This is a result only for monotonicity/subadditivity and exact dyadic scaling. The actual Erdős 142 signed mean and fixed-length asymptotic remain open.
