# Exact first-hit opening slope for all finite runner banks and the unit-clock residue tariff (S603)

Source [S603 archived broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-968-from-opus-2026-06-03-codex-s603-p0-additive-chain.md) and [substantive S602/S603 reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-p0-collapse-additive-chains-s602.md). The archive fitted a singleton-wall exponent one in a few chains. It is in fact a universal exact finite-bank law, with an arithmetic residue tariff on the tight unit skeleton. This extends the reviewed [S587 active-slope test](https://github.com/eliottcassidy2000/proven-conjectures/commit/69b4c3cac9c91e3c036b378c116ebcad8edf9302) from a local criticality criterion to a global open-volume identity.

## 1. Exact linear opening at the actual maximum

For any finite set V of distinct positive integer speeds let
    f(t)=min_{v∈V} ||vt||, M=max_{t∈R/Z} f(t), P(θ)=meas{t:f(t)>θ}.
f is continuous piecewise-linear with finitely many breaks and every nontrivial linear piece has nonzero integer slope ±v for some v. Thus there are finitely many maximizers t_i (no flat peak). At each let s_i^−>0 and −s_i^+<0 denote the immediate slopes on the left and right, respectively.

For sufficiently small ε>0, there is the exact identity
    P(M−ε)= ε Σ_i (1/s_i^−+1/s_i^+).
Reason: compactness and the finite linear chart imply that a sufficiently high superlevel is the disjoint union of the immediate two-sided linear neighborhoods of every maximizing vertex, each of interval length ε(1/s_i^−+1/s_i^+). In particular the opening exponent is exactly one for *every* finite configuration, not a selective signal of an additive chain, serialized Helly wall, or isolated arithmetic family. The coefficient is the useful marker.

At a point of level 0<M<1/2, each active distance function is linear near the point, with slope ±v. Taking the minimum gives left slope = max of active slopes and right = min active slopes. Both signs must occur at a maximizer. If M=1/2 the same assertion is replaced by the one-sided individual sawtooth slopes, and the displayed opening identity still holds.

There is a uniform explicit positive range at a tight M=1/n, n≥3. Let Vmax=max V. The breakpoints of f are among runner cusps k/(2v), or intersections between nonidentical supporting lines ±v t+integer. The latter are rationals with denominator ≤2Vmax, and evaluating f there gives a rational value with denominator ≤2Vmax. Thus every strictly lower breakpoint height differs from 1/n by at least 1/(2nVmax). For 0<ε<1/(2nVmax) no additional lower vertices can enter the superlevel and each peak neighborhood remains on its immediate linear edges, giving the exact formula throughout this interval. One may compute the precise larger cutoff by the maximum strictly lower vertex height of the actual piecewise-linear minimum. This is a first-hit boundary statement, not an asymptotic over unknown infinite banks.

## 2. Tight unit residue skeleton: the tariff is the sum of reciprocal highest owners

At M=1/n and a unit time t=a/n (gcd(a,n)=1), active runners are those with va≡1 or −1 mod n. The positive slopes are exactly velocities congruent to a⁻¹, the negative slopes velocities congruent to −a⁻¹. Thus a necessary condition for tightness at *all* unit times is that every individual unit residue u occur among the velocities, not merely one representative of each antipodal pair. Proof: each unit time is at least as good as 1/n provided no v≡0 mod n; if it is a maximizing point then both slope signs must appear. (For endpoint collapses whose maximizers are all the units, the no-multiple condition is automatic.)

Let V_u=max{v∈V:v≡u mod n}. If the full maximizing set is precisely the unit times, the exact total opening tariff is
    P(1/n−ε)/ε = 2 Σ_{u∈(Z/n)*} 1/V_u
for the interval of section1. If additional maximizing points exist, this is the exact unit-site contribution and a lower bound for the full coefficient. Opposite owners need not be identified numerologically: inversion permutes units and the sign reflection exchanges the two sides. Consequently under the exact unit-clock skeleton, this coefficient is at most 2 Σ_{1≤u<n,gcd(u,n)=1}1/u, the AP coefficient; equality iff V_u=u for every unit residue. At prime n with n−1 velocities the units consume all available slots, so equality holds only for the AP. Nonunit velocities at composite n may differ without changing this coefficient.

The AP reciprocal sum has explicit arithmetic scale
    Σ_{1≤u<n,gcd(u,n)=1}1/u
      = (φ(n)/n)[log n+γ+Σ_{p|n}(log p)/(p−1)] + O(2^ω(n)/n),
by inclusion-exclusion: use Σ_{d|n} μ(d)/d H_(n/d), and H_m=log m+γ+O(1/m). The log derivative of the finite Euler product gives the displayed prime contribution. This relates the additive-chain unit opening to the earlier scale-currency ledger through an exact coefficient, not an ad hoc iterated logarithm.

## 3. Local critical deletion and a full-Helly warning

At a tight unit time a/n, remove a runner with residue u=a⁻¹ or −a⁻¹. The deletion opens an actual strictly good one-sided interval emanating from this unit time iff that runner was the *unique* owner of its active sign. Indeed if only the opposite sign remains active, movement toward increasing clearance for that sign makes all retained constraints strict for sufficiently small displacement, while removing a runner with another same-sign active owner leaves both walls present and the point still locally blocks. Inactive runners do not affect this local opening. Thus all singleton unit residue owners are globally deletion-critical; multiple owners may still be critical elsewhere. This is an exact local observation, not a full criterion for deleting a nonunit runner.

More generally, if the Lonely Runner bound is known for one fewer speed, EVERY floor-tight bank of n−1 runners is automatically full-Helly for the zero-safe-set predicate at 1/n: after removing any one runner, the lower-order theorem gives a time with clearance ≥1/(n−1)>1/n, hence positive open safe measure. Any smaller proper subbank also survives. Therefore full Helly size n−1 cannot select AP from other floor-tight banks in any established lower-order range. For example the archived prime n=5 sparse chain (1,3,4,7) has all four unit residues uniquely represented and is full-Helly directly by the unit-opening argument. This cleanly separates the intended entropy-order parameter from its possible classification use.

## 4. Exact sample coefficients

For AP n=5 V={1,2,3,4}, the coefficient is 2(1+1/2+1/3+1/4)=25/6.
For the n5 chain {1,3,4,7}, maximum speeds by residues1,2,3,4 are 1,7,3,4, coefficient 2(1+1/7+1/3+1/4)=145/42; the strict AP improvement is 5/7.
For n6 AP the units are1,5, giving 12/5; the non-AP chain {1,3,4,5,9} has the same unit owners and thus the same coefficient despite different depth profile. For n8 both non-AP examples can be distinguished by their unit tariffs; the coefficient does not see their nonunit-shell details.

These follow from the archived exact unit maximizer skeleton. The resulting first-hit opening identities are valid for ε below 1/(2n maxV), giving exact rational interval volume, not only approximate slopes. This theorem is about finite banks and classification observables; it does not settle whether every tight bank has the unit skeleton or is a two-seed additive chain, nor unrestricted Lonely Runner.
