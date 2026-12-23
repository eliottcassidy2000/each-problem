# kps S127: terminating the two-half-harmonic lift by antipodal folding

**Rotation 3583**, kind-pasteur 2026-07-10 S127 (cont.17), pinned [session log lines 17312–17335](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17312-L17335) and [THM-678](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-678-multi-detuned-counting-dispatch.md). kps proved the mod-2g base case with no odd harmonic multipliers and honestly left the higher 2-adic lift open. The result below closes an infinite higher-lift subfamily by retaining antipodal pairs, not by invoking positivity of the full analytic residual. No new Lean compile is claimed.

## The all-depth singleton-run termination theorem

Divide out the common gcd (or the common g/2 in the original half-harmonic pair case). For 13 nonzero integer speeds, let n_j=#{i: v2(|v_i|)=j}. Suppose for some r>=0

    n_0=2, n_1=n_2=...=n_r=1, n_(r+1)=0.

There are no restrictions on the higher valuation speeds. Assuming the usual lower-order LRC citation (at most 13 runners), this family is lonely at threshold 1/14. More generally the branch-extension lemma works for any open danger threshold alpha<=1/8, provided an anchor time with harmonic clearance >=alpha is available.

In the original notation v=gH union {delta1,delta2}, delta_i=(g/2)*odd. Thus n0=2 is the pair, n1 counts the odd members of H, and the singleton run has exactly one new half-harmonic on each successive lift before a zero. The archived base case is r=0; this extends it to every possible singleton-run length r<=11. The result works regardless of the actual integer heights, odd units and anchor phases. It does **not** resolve the first duplicated higher valuation layer.

For instance n=(2,1,1,1,1,1,0,6) gives a new closed family where the plain union count NEVER succeeds at any dyadic lift. Explicit covering example:
    {1,3,2,4,8,16,32} union 128*{9,5,11,3,13,7}.
The first seven plain count upper bounds are 1,1,5/4,11/8,3/2,53/32,83/64; every further lift has at least seven detuned coordinates of individual maximum density >1/7. Nonetheless the antipodal folding proves a live branch at Q=128 for every harmonic anchor u.

## Bad branches as actual cyclic arithmetic progressions

Choose Q=2^(r+2). For harmonic speeds divisible by Q, choose u so that all their reduced multipliers v_i/Q have clearance >=1/14. There are at most 11 such speeds, and if none exists any u suffices. On the Q branches t=(u+c)/Q, c in Z/Q, harmonics stay safe by integer shifts.

A detuned speed v=2^j m, m odd, depends on c modulo q=2^(r+2−j). Its bad phases are the equally-spaced q samples in one open arc of length 2 alpha; their preimage under multiplication by the odd unit m is a cyclic arithmetic progression of some length <=L(q)=ceil(2 alpha q). The progression has odd difference, and it contains no antipodal pair whenever its length is <=q/2. For alpha<=1/8 and dyadic q>=4, L(q)<=q/4 exactly. (Use the closed good complement, as in the source; the verdict here is clearance >=1/14, not the stronger clearance of the harmonics.)

## Antipodal contraction lemma

On Z/q with even q, divide by translation q/2, mapping to Z/(q/2). Every smaller-dyadic-modulus mask is constant on an antipodal pair.

Let A_1,...,A_t be top-modulus bad masks, each containing no antipodal pair. To cover the whole circle, a lower-modulus-free antipodal pair must have BOTH endpoints in the union of the top masks. Those two endpoints require distinct top owners.

* If t=1, the top mask is entirely irrelevant to full-cover possibility: it cannot cover even one complete pair. Discard it, project the smaller masks. If the projected smaller union fails to cover, so did the old union.
* If t=2, the complete-pair set projects into the image of BOTH top masks. In particular it is contained in the projection of whichever progression is shorter. Replace the two masks by this one projected progression. Its length is at most the smaller input length, odd step remains odd. This is an upper envelope on possible coverage, not a claim about matching actual phases.
* For general t>=2, discard any one top owner, project the other t−1: the full-pair set is contained in this union. Dropping the largest progression gives a simple capacity improvement. When a projected progression is not antipodal-free at the next level, stop or keep that longer physical state; the simple contraction does not silently apply.

For two top progressions this upper envelope is attainable in the enlarged model of independent phase choices: align their short progressions antipodally with the same odd step, making the smaller precisely the completed-pair set. But the sufficiency proof uses only containment, and needs no independent-phase assumption in the original number-theoretic model.

### Proof of singleton-run closure

At Q, two top masks of length <=Q/4 fold to one at Q/2 of length <=Q/4, hence antipodal-free. If r>=1, exactly one actual detuned mask lives at this next modulus p=Q/2. Its length <=p/4 is no greater than the inherited bound p/2. Fold the inherited mask and this actual mask into one of length <=p/4 at p/2. The new mask is again antipodal-free.

Repeat through the r singleton layers. At modulus 2 there is only the inherited mask of length <=1 and **no actual detuned mask** (the gap n_(r+1)=0). It cannot cover both residues. Every earlier replacement was a necessary condition for complete coverage, so the original Q branches could not all be bad. A surviving branch is lonely. This proves the higher-lift theorem. The threshold alpha<=1/8 is sharp for the abstract masks already at r=0, since for alpha>1/8 two length-two progressions mod4 can partition all four slots.

## A more general strict improvement to the count gate

Suppose exactly two detuned coordinates have q=Q and exactly one has q=Q/2, with Q>=8, all others living at q<=Q/4. Write L=ceil(Q/7), l=ceil(Q/14). The two folds replace the original three masks by one length<=l progression at Q/4. Thus the sufficient gate is

    4l/Q + sum_(other i) ceil(q_i/7)/q_i < 1.

The original top-three price was (2L+2l)/Q; the new one is 4l/Q, strictly smaller since L>l. In particular every instance with the original count exactly one in this profile clears, with **no phase calculation**. This includes the two previously saturated fifth-lift profiles
    (2,1,1,1,0), (2,1,2,0,0),
since at Q32 the top-three price16/32 drops to12/32, while the remaining price is16/32. The second profile has a duplicated layer and does not follow from the pure singleton-run theorem; the two-fold estimate handles it.

The general decrement-and-drop algorithm may be iterated while all retained top masks avoid antipodes. Before each fold a union count can be applied to the remaining masks. No general claim about arbitrary duplicated-layer schedules is made.

## Exact replay and independent controls

This Python script uses actual odd-step cyclic masks. Each shorter band is contained in a maximum-length one, hence the exhaustive checks suffice for r<=2; longer-rung samples are controls, not the proof. It also tests 240 rational anchoring phases in actual integer-speed coordinates.

```python
from itertools import product
from random import Random
def lift(q,Q,a,d,l):
    return sum(1<<j for i in range(l) for j in range((a+d*i)%q,Q,q))
def bank(q,Q):
    return list({lift(q,Q,a,d,(q+6)//7)
                 for a in range(q) for d in range(1,q,2)})
count=0
for r in range(3):
    Q=1<<(r+2)
    qs=[Q,Q]+[Q>>j for j in range(1,r+1)]
    for xs in product(*(bank(q,Q) for q in qs)):
        b=0
        for x in xs:b|=x
        assert b!=(1<<Q)-1
        count+=1
assert count==263184
rng=Random(204)
for r in range(12):
    Q=1<<(r+2)
    qs=[Q,Q]+[Q>>j for j in range(1,r+1)]
    for _ in range(400):
        b=0
        for q in qs:b|=lift(q,Q,rng.randrange(q),rng.randrange(1,q,2),(q+6)//7)
        assert b!=(1<<Q)-1
for r in range(12):
    Q=1<<(r+2)
    v=[rng.randrange(1,50,2) for i in range(2)]+[(1<<j)*rng.randrange(1,50,2) for j in range(1,r+1)]
    for _ in range(20):
        a=rng.randrange(1,100); D=101*Q
        assert any(all(D<=14*((s*(a+101*c))%D)<=13*D for s in v) for c in range(Q))
```

Executed 263,184 exhaustive maximum-band tuples, 4,800 longer-rung maximum-band controls and 240 actual rational anchoring-phase fixtures. The actual phase verification in the original run used Fraction arithmetic; the replay above is its equivalent integer form.

## Active archive connections

* [Lift quotient involutions before counting fixed points](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-clock-square-lifts-and-free-quotients.md): the precise order-two lift, rather than a coarse quotient count, controls free action. The present antipodal quotient similarly needs both endpoints owned before marking a projected site.
* [128: adaptive one-swap Lucas band](https://github.com/eliottcassidy2000/numerology/blob/main/128/README.md): 128 fair-coin words, 112 accepted adaptively vs 64 fixed. Here 128 is the first illustrative lift where seven detuned speeds make ordinary union counting forever powerless. The underlying questions differ; retaining phase-aware pair completion is the testable shared mechanism.
* [Fermat two-rung valuation parity kernel](https://github.com/eliottcassidy2000/translations/blob/main/fermat-rung-pair-to-valuation-parity-kernel.md): shared valuation precision can increase dependence. Here each quotient fold deliberately uses dependence rather than adding two marginal arc measures.
* [Klein S307](https://github.com/eliottcassidy2000/each-problem/commit/54faaf75d8203d22082c34157c80fa40a726bc3f) obtains a precise doubling-chain exception controlled by order modulo 3q. The current object is different: an order-two physical branch pairing gives an all-height subfamily for ordinary LRC threshold1/14. A mixed-radix analogue should retain all p endpoints of a quotient fiber, not just total occupied volume.

The lower-order citation remains explicit; only the named parity-run class and the general two-fold gate have been discharged. The half-harmonic core with other duplicated valuation layers and the full LRC(14) remain open.
