# S6 transfer: exact modular pin branches and one-unit replacement by a multiple of the denominator

Source: [June 15 S6 session letter](https://github.com/eliottcassidy2000/math/commit/112b3e0faeb0a85191ac64bdc377a67c1086184e), which reports the three 1/14 pins of AP {1,...,13} and a broad finite failed counterexample search. The earlier [all-dilation restricted family theorem](https://github.com/eliottcassidy2000/each-problem/commit/e9ebeb5208685c19e67955ddc0e8a37ed5ac7b74) already treats the exact *integrated measure* on these cores. Here is a different exact local maximum formula and a correction to the informal claim that a single perturbation can suppress at most one pin.

Let S be any finite collection of positive integer speeds, q>=3 integer, and t0=k/q with gcd(k,q)=1. For either direction σ=±1 set r_v≡σkv mod q in {0,...,q−1}. On the first phase branch, t=t0+σδ, δ>=0, require 0≤r_v/q+vδ≤1 for every v. This retains the physical identities of the first upper boundary and lower boundary for each runner, rather than following its subsequent periodic copies.

## Exact first-branch optimum

The maximum clearance on that branch is
```
theta*(k,σ)=min(
  1/2,
  min_w (1−r_w/q),
  min_{v,w} [v(1−r_w/q)+w r_v/q]/(v+w)
).
```
Indeed for trial clearance θ∈[0,1/2], the necessary and sufficient conditions are the interval inequalities
```
max(0,max_v (θ−r_v/q)/v)
 ≤ min_w (1−r_w/q−θ)/w.
```
The pair inequalities and upper inequalities are exactly the displayed minima. The optimal δ is any point in this nonempty interval at θ*. Thus the bound is attained, even if the first branch has length zero. The formula is a finite rational computation using the actual opposing pair, not a statement about the global periodic maximum M(S).

## Pin fate is classified by named residues

If no speed is divisible by q, all unit phases k/q are feasible at threshold1/q. For a pin k define opposing and rising residue marks as v≡−k^{-1} and v≡k^{-1} mod q. If both occur, clearance decreases strictly in either adjacent direction, so the pin is a strict local maximum with value1/q. If precisely one occurs, the direction away from that marked boundary opens a strict interval. If neither occurs the pin itself is strictly above 1/q. This follows from the actual slopes of the active runners, while all other runners have slack≥1/q.

In particular a tight set with no q-multiple must contain EACH unit residue modulo q. For the AP {1,...,13}, the three antipodal unit pins correspond to the three disjoint pairs {1,13}, {5,9}, {3,11}. A replacement not divisible by14 cannot destroy any of the pin times at threshold1/14; removing a unit residue and not restoring it opens one pin in one direction. Removing a nonunit leaves all three local extrema. In contrast inserting a single 14-multiple kills **every nominal unit pin at once**, not merely one. The mechanism that repairs the neighborhood uses the following distinct geometric observation.

## Unit deletion plus a large multiple: strict and exactly priced

Take the AP {1,...,q−1}, delete a unit j and insert r divisible by q. Let V=q−1, so r>V. Choose k,σ with σkj≡−1 mod q. On this directed branch the retained speed v₀=q−j is the sole rising marked runner (residue1); every other retained speed has residue between2 and q−2. The inserted speed starts at residue0. Choose
```
1/(q r) < δ < min(1/(q V),(q−1)/(q r)).
```
The interval is nonempty; all nonactive core runners remain strictly safe (the displacement is <1/q), the rising runner moves inward strictly, and the outsider is strictly between1/q and1−1/q. Hence every such AP unit deletion by a multiple of q is strictly loose, independently of its height. This is a direct constructive certificate avoiding a finite residue census.

Moreover if
```
r ≥ (q−1)V+(q−2)v₀,
```
the exact optimum on that directed first branch is
```
δ*=(q−1)/(q(r+v₀)),
θ*=1/q+(q−1)v₀/(q(r+v₀)).
```
The rising retained runner and the outsider's upper boundary meet at δ*. No greater value can satisfy those two inequalities. For every nonactive core runner v, the condition (v+v₀)δ*≤1/q (implied by the stated threshold) guarantees the upper boundary; its lower boundary is already ≥2/q. The outsider lower boundary is safe because (q−2)r≥q v₀, also implied by the threshold. Thus this two-contact upper bound is achieved. If j is not a unit, every unit pin retains both opposing active core residues and the initially adjacent strict opening is absent. That does not imply tightness elsewhere.

Direct rational interval-feasibility replay over q=3,...,24, every one-deletion AP with outsiders r=q,2q,...,12q, every unit phase and both directions checked 65,616 exact local branch optima and 316 large-threshold instances. Independent proof review checked the interval formula, active-sign classification, strict opening and exact two-contact maximum. The empirical unrestricted secondary floor 2/27 is not asserted from this result. The theorem only prices the first named phase branches; later wraps, general perturbations, and unrestricted LRC remain open.
