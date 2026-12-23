# Opus S402: keep the two physical sheets instead of doubling bad widths

Historical [opus S402 / THM-1385](https://github.com/eliottcassidy2000/math/commit/73cf7f4923f0493a5b3e6ad37716fe3a6ed749d1) correctly finds index one for translation t→t+1/2 and computes the doubled-width projection for odd speeds. Our [S401 revisit](https://github.com/eliottcassidy2000/each-problem/commit/b92c6134a1144aafcca27702abf169b6e0564062) proves index one for every free affine torus involution. The projection loses a physically accessible bit, however. Below is an exact parity-marked projection and a quantitative pair-conflict bound which avoids charging every odd projected interval to both sheets.

## Exact two-sheet decomposition

Fix strict bad arcs D_v(δ)={t:||v t||<δ}, 0<δ<1/4. Let u=2t mod1, choosing sheets t=u/2 and t=(u+1)/2 with u∈[0,1). For each even v=2w both sheets fail together iff ||wu||<δ. Write E for the union of these projected even bad sets.

For each odd v the projected bad set is {u:||v u||<2δ}. On it nearest integer j_v to vu is unique except irrelevant endpoints: sheet 0 fails exactly when j_v even, sheet 1 exactly when j_v odd (adding v flips the sign bit). Each such odd constraint forbids at most one sheet. Let B_s be the union of all odd intervals marked by sheet s. At u outside E the exact number of good sheets is 2−1_{B_0}(u)−1_{B_1}(u). Thus the exact original good mass is
 |G| = (1/2)∫_(u outside E) [2−1_{B_0}−1_{B_1}] du.
In particular a good sheet exists iff u outside E and not in B_0∩B_1. The projected odd cover is therefore a **pair conflict union**, not a union charging each doubled odd comb. A simultaneous two-sheet failure from odd speeds requires two distinct constraints blocking opposite sheets.

## Exact measure of the opposite-sheet pair conflict

For distinct odd speeds v,w let g=gcd(v,w), a=v/g,b=w/g, assume a≤b. Both a,b odd, coprime. Simultaneous projected bad intervals have centers j/a and k/b modulo1 after scaling z=gu, halfwidths 2δ/a,2δ/b. Under translation by one unit in z, the two nearest integers change by a,b, both odd, so their *opposition* is preserved; Haar measure is unchanged by reducing g.

Set m=bj−ak. The two nearest-integer parities differ iff m odd. For each integer m the Diophantine solutions are one family (j+aℓ,k+bℓ), hence a single overlap interval modulo1, with center separation |m|/(ab). The intervals overlap iff |m|<2δ(a+b). Because both combs have period-scaled width 4δ<1, different overlap pieces have disjoint interiors: each z determines its two nearest integers uniquely on the lifted real line. Translating by one period preserves m. Exact overlap length is
 (1/(ab)) min(4δ a, (2δ(a+b)−|m|)_+).
Summing positive odd m and their negatives gives the exact conflict mass
 C(v,w;δ)= (2/(ab)) Σ_(m positive odd) min(4δ a, (2δ(a+b)−m)_+).
In particular **C=0 iff 2δ(a+b)≤1**. The formula also covers equal reduced speeds (a=b=1, no odd m fits), although duplicate speeds are normally excluded. Endpoints are measure zero; for strict bad arcs equality at the boundary creates no conflict.

For a family with odd-speed set O and halved even family V_E, union-bound the opposite-sheet conflicts, not all projected bad arcs:
 |G(V,δ)| ≥ (1/2) (|G(V_E,δ)| − Σ_(v<w in O) C(v,w;δ))_+.
For exactly one odd speed this yields |G|≥|G(V_E)|/2, regardless of its magnitude. With two odds the actual union B_0∩B_1 is exactly their pair conflict, so one can integrate its intersection with the real even-safe set rather than use the unconditional upper bound. In particular if every primitive odd pair has a+b≤1/(2δ), every even-safe point admits a good sheet. This is a restricted exact arithmetic route; it does not make all LRC speed sets cover-free.

### Example at δ=1/14

Odd pair reduced (1,5): 2δ(a+b)=6/7<1, no conflict at all despite the two nonempty doubled projections. Reduced (1,7): threshold8/7, only m=1 contributes and C=2/(7)·(1/7)=2/49. Reduced (3,5): same threshold, C=2/(15)·1/7=2/105. Pair labels materially change the budget. Using mere projected union width 4δ=2/7 per odd loses these exact distinctions.

## Archive joints

- [S401 quarter-lift criterion](https://github.com/eliottcassidy2000/each-problem/commit/b92c6134a1144aafcca27702abf169b6e0564062) resolves a finite marked subset of possible phases. This two-sheet projection handles every circle phase.
- [S156 prime sublevel lattice index](https://github.com/eliottcassidy2000/each-problem/commit/3fdb378b5442aff34c55fcda4d591fa87c770973) shows why reducing common gcd does not mean forgetting parity on the remaining sheet.
- [S400 exact fractional density](https://github.com/eliottcassidy2000/each-problem/commit/f3546919d71c63418fc3da2f50f09b30f10662bc) and [S157 good measure bridge](https://github.com/eliottcassidy2000/each-problem/commit/1d4b7c4298823f7e6d7f0d6b67f9a297c0ff1bf3) retain actual interval lengths instead of overcounting a projection.
- Peer [S5892 Berggren opposite-norm sheets](https://github.com/eliottcassidy2000/each-problem/commit/92089c5790125fd1b341716406694248724922ea) has literal two-sheet modular fibers; the parity-mark here is similarly necessary, though the dynamical objects differ. Peer [S227 actual invisible-state pairs](https://github.com/eliottcassidy2000/each-problem/commit/ffcffa0edbc40f5ed5fa8083586d621e518ac0cf) is another exact separation between scalar observations and retained sheet bits.

Verification: exact rational interval sweep for all odd v<w≤41, δ∈{1/14,1/10,1/8,1/6,1/5}; compare opposite-sheet conflict mass against formula. Formula proved at all heights. No unrestricted LRC conclusion.
