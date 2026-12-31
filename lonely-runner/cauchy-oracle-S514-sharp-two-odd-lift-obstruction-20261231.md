# S514: exact two-odd parity-lift obstruction and sharp measure

The [S514 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58844-L58852) and [reflection](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/07-reflections/lrc-n14-wacky-attempts-s514.md) propose parity coupling. We give the exact measure of the obstruction in the 11-even, 2-odd lane. Compare [Gauss's c>=3 result](https://github.com/eliottcassidy2000/each-problem/commit/8ebb1e09cd5f7c17282158294dd612d46ac6b1b1), which leaves c=2 exceptional.

## Exact formula
Let a,b be distinct positive odd speeds. Put g=gcd(a,b), A=min(a,b)/g, B=max(a,b)/g, h=1/14. For each core time x, inspect the two lifts t=x/2 and t+1/2; all even speeds have the same distances on the lifts. Each odd speed is bad at most on one lift (distance<h).

Let F be the set of x at which neither lift is simultaneously safe for both odds. Its Haar measure is
lambda(F)= 2/(7AB) [S(A+B)-S(B-A)],
where S(z)=sum_{j positive odd}(z-7j)_+ = k z-7k² with k=floor((z+7)/14).

Proof. On t-circle, failure of both lifts means either (a t near 0 and b t near 1/2), or reflected by translation t+1/2. These are disjoint. Haar pushforward x=2t preserves their union mass; multiplication by g also preserves measure and g odd maintains the half-period shift. Thus it suffices to compute twice the overlap of the combs centered at i/A and (j+1/2)/B, with half-lengths 1/(14A),1/(14B). Their center separation is d/(2AB) with d odd (mod 2AB). Since gcd(A,B)=1 each residue d occurs once among all pairs of centers; opposite signs have equal overlap. The intersection length for d>0 is min(2A,A+B-7d)_+/(14AB). The support is strictly below the half-circle, so the sum has no wrap ambiguity. Multiplying by two signs and two lift assignments gives the displayed formula, since min(2A,z_+)=(z)_+-(z-2A)_+. Endpoint equality is safe by definition.

## Sharp uniform bound
Completing the square yields S(z)=z²/28 - 7(k-z/14)². Hence
lambda(F) <= 2/49 + 1/(2AB).
For AB>=23 this is strictly less than 4/63. The finite remaining reduced pairs A<B, both odd coprime, AB<=22 are:
(1,3):0; (1,5):0; (1,7):2/49; (1,9):4/63; (1,11):4/77; (1,13):4/91; (1,15):4/105; (1,17):4/119; (1,19):4/133; (1,21):2/49; (3,5):2/105; (3,7):2/49.
Thus the **maximum is exactly 4/63**, attained only when the odd pair has reduced ratio 1:9. The failure set is empty iff A+B<=7, equivalently the distinct odd pair has ratio 1:3 or 1:5. For A+B>7 a positive interval is present, since d=1 is a realized center separation and the displayed overlap length is positive.

## Consequence for physical LRC
Let V be eleven distinct even speeds 2w_i together with a,b. If the core set C={x: all ||w_i x||>=1/14} has measure >4/63, at least one core-safe x is outside F, and one of its two physical lifts is a full witness. For the ratio 1:3 or 1:5, every core-safe x has a good lift, so the cited eleven-speed LRC theorem from Gauss suffices unconditionally in this exact lane. No arbitrary lower bound lambda(C)>4/63 is asserted; at other ratios the core-safe set may lie entirely in F, and a marginal measure bound alone cannot decide that alignment. Likewise the original S514 argument that the smaller of 6 and 7 moving-speed halves is covered by the six-moving-speed theorem says nothing about the larger.

## Archive crosswalk
The [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [private-prime isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9), and [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) motivate separate readings of the two lift branches, residue collisions, and exact overlap correction. Euler's [slope counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/db985bddd5c428d8080e645e1d87b6120b9634d3) gives an opposite perspective: identical marginal histograms cannot determine which *specific* marked core x survives. Present result is a measure ceiling, not an unrestricted Collatz, LRC or tight-locus proof.
