# Pass 257 — upper-ratio-free witness ladder and exact multiplicative chain caps

Source final-index3968, July17 death-star S41 [THM-949](https://github.com/eliottcassidy2000/math/commit/b130a4bedec89d12930d1971daa3a72cf3fd0ad2). Its window positivity and lower witness-ladder statements are valid; the ratio-13 upper bound is unnecessary for the actual integer growth implication. The [exact fixed-witness arc wire](https://github.com/eliottcassidy2000/each-problem/commit/c4190a30b0190203c655210e7d783b5d5e839e33) and the all-ratio count give a stronger cap on a literal multiplicative chain.

## 1. No upper compression ratio is needed

Write delta=1/(2h), h>=2. If simultaneous strict failures at speeds a,b>0 have integer witnesses n,m, the interval constraints imply
m > (b/a)(n-delta)-delta.
When n>=1, the right side is increasing in b/a. If b/a>=k where k is a positive integer, then
**m >= k n-ceil((k+1)/(2h))+1.**
In particular for all 1<=k<=2h-1, m>=k n, with no upper bound on b/a. For h=7, b>=3a alone forces m>=3n; the source's upper bound 13a was only an artifact of separately bounding the pair-constraint error. The bound for arbitrary k is sharp for exact ratio b=ka: the minimum allowed integer m is the displayed one because strict overlap is equivalent to |m-kn|<(k+1)/(2h), and any nonempty open intersection contains a rational. This generalizes to chains with any chosen per-step integer lower ratios k_i, recursively applying the integer affine lower bound. For k_i<=2h-1, their product is inherited without loss.

Inside the original denominator window q<=2h min v_i, p=1,...,q-1, the canonical witness satisfies the sharper 1<=n_i<=v_i-1: n_i=0 is prevented by v_i p/q>=delta, and n_i=v_i by v_i(1-p/q)>=delta. Applying the lower ladder both to t and 1-t gives simultaneous lower and upper pins on the top witness (the reflected witness is v_top-n_top), not just a near-zero exclusion.

## 2. Exact no-wrap carry law for a chain of small integer dilates

Suppose v_{j+1}=k_j v_j with integer 2<=k_j<=2h-1. For simultaneous failures let E_j=v_j p-n_j q, so |E_j|<q/(2h). Then
E_{j+1}-k_j E_j=q(k_j n_j-n_{j+1}),
and its magnitude is strictly less than q. Hence it vanishes identically: n_{j+1}=k_j n_j, E_{j+1}=k_j E_j. This no-wrap recurrence is exact, including the upper endpoint k_j=2h-1. Conversely the whole chain fails exactly when ||v_0 t||<1/(2h K), K=product k_j; then every intermediate multiple stays inside its strict bad interval.

For positive denominator q, put g=gcd(v_0,q) and Q=q/g. The exact number of nonzero multipliers p for which EVERY chain runner fails is
**g [2 ceil(Q/(2h K))-1]-1.**
The reduced centered residue must have absolute value <Q/(2hK), including zero, each repeated g times; remove p=0. In particular for Q<=2hK the only possible failure points are the g-1 nonzero zero-residue multipliers. If v_0 is a unit mod q, there are NONE in this q-window. Thus a seven-term exact tripling chain is impossible as a fully failed subchain on a unit denominator q<=14*729=10206; a seven-term doubling chain on q<=896.

For a detuned step v_{j+1}=k_j v_j+r_j, the exact receipt becomes E_{j+1}=k_j E_j+r_j p-d_j q, d_j=n_{j+1}-k_j n_j, required |r_j p/q-d_j|<(k_j+1)/(2h). When k_j<=2h-1 this allows at most two consecutive integer carry labels d_j. Given their actual values, the open-interval witness feasibility of Pass256 applies. The underlying speed ratio may be arbitrarily large; this two-carry statement specifically assumes the small integer multiplier/base residual representation.

## 3. Explicit coverage bound for a whole geometric ruler

Let v_i=a m^i, 0<=i<n, integer 2<=m<=2h-1. Fix q and reduce Q=q/gcd(a,q). Assume gcd(Q,m)=1 and p is nonzero mod Q. Define
s=max{j>=1:m^j<=2h-1},
D=max{j>=0:2h m^j<Q}, with D=-1 if the set is empty.

Connect two failed indices if their gap is at most s. In any component, list failed indices in increasing order; consecutive gaps <=s permit the exact no-wrap multiplication by m^gap just proved. A component of span d therefore has top signed residue equal to m^d times its first. Since gcd(Q,m)=1 and p is nonzero mod Q, that initial reduced residue cannot vanish. The top failure requires 2h m^d<Q. Thus every component has span <=D, at most A=D+1 failed positions, and distinct components are separated by at least s *unfailed* positions.

The total failure depth is consequently bounded by
**floor(n/(A+s))*A + min(A,n mod(A+s))**, for A>0, and zero when D=-1. To maximize the abstract count compress each component to consecutive positions, spend s separator positions between components, and fill full A-blocks before the last partial one (or use the equivalent requirement n>=F+s(ceil(F/A)-1) for F failures). We do not assert every abstract packing can be physically realized.

At h=7 for 13 dyadic speeds, s=3. For odd unit denominators q<=28, D<=0 so at most four failures; q<=56 gives D<=1 so at most SIX, giving a cap-6 stratum on the entire geometric ruler. At q=15,p=1 the four-failure bound is attained, and q=31,p=1 the six-failure bound is attained (a=1). For tripling, s=2, q<=42 coprime to3 and with a unit gives at most FIVE. These are actual named ruler coverage caps, not an unrestricted condition on arbitrary chains in a 13-speed family. They can be plugged into the archived Bonferroni identities or the direct live-mass bound without imposing an unrelated compression ceiling.

## Exact replay

Checked 229,347 simultaneous bad witness pairs for the general ratio lower bound, 151,328 incidences in the q-window for reflected witness ceiling, and 103,680 complete mixed small-dilate chains for the exact multiplier count. Independent 25,992 geometric-ruler tests across h=2..10, m=2..2h-1, Q<=120 coprime to m and lengths 5,7,13,20 verified the coverage bound. All integer tests passed. No new Lean check is claimed.

Cross-lenses: [literal witness arc wire](https://github.com/eliottcassidy2000/each-problem/commit/c4190a30b0190203c655210e7d783b5d5e839e33), [direct cubic live certificate](https://github.com/eliottcassidy2000/each-problem/commit/ac4dfa0b96dcd65cad9e9bccca5e5545d5e73bb9), [dyadic 14-state phase transfer](https://github.com/eliottcassidy2000/each-problem/commit/9ec317ef99f1d10a4fe5a30ca11d536cd79531d6). The dyadic failure cap is an exact grid/dilated-carry statement, distinct from the continuous moment bound or actual Collatz descent.
