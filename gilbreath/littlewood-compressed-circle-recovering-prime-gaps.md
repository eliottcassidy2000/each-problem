# Compressed root circle: exact marked integer recovery from a chord

Conversation passage 6, lines 1553–1970 (12481 UTF-16 units): nonuniform angular increments, a pointed root-of-unity circle, logarithmic covering, and two interpenetrating tetrahedra. This note uses only mathematical constructions, not the metaphorical interpretations.

Put u_n=exp(2πi/n). For 2≤p<q≤2p, define c=|u_p−u_q|=2 sin(π(q−p)/(pq)). **The chord and the first endpoint's integer label p recover q by the simple rational decoder**

    q = nearest_integer( 1/(1/p − c/(2π)) ).

There is no arcsine and no second integer mark. Even if the chord has an additive measurement error of absolute size at most 1/(20p²), the same decoder is exact. In particular, starting from p=2, successive chord measurements at this adaptive precision recover the complete prime-gap sequence (using Bertrand's q<2p for consecutive primes). This is a representation theorem, not a deterministic prime-gap bound or a proof of Gilbreath.

## Proof and precision cost

Write g=q−p, t=g/(pq), and δ=t−sin(πt)/π. Taylor's elementary sine bound gives 0≤δ≤π²t³/6. The noiseless estimate is q_hat=q/(1+qδ). Therefore

    0 ≤ q−q_hat ≤ q² δ ≤ π²g³/(6p³q) ≤ π²/(12p).

The last inequality follows because g³/(p+g) increases for 0≤g≤p, maximized at g=p. At p≥2 this error is at most π²/24<0.412. Let e be the chord perturbation. The denominator changes by −e/(2π), giving

    |q_hat(e)−q_hat(0)| ≤ q² |e|/(2π(1−q |e|/(2π)))
                         ≤ 1/(10π(1−1/(20π p))) < 0.033.

The total error is strictly below 1/2. Exact rounding therefore recovers the next marked number; induction recovers every subsequent gap under the ratio assumption. The proof is uniform, even when the prime gap is of size p.

The p^−2 order of the precision is unavoidable for uniformly decoding arbitrary integer successors q in [p+1,2p]. Two adjacent possibilities q and q+1 have chord differences at most 2π/[q(q+1)] by the sine Lipschitz inequality; choose q=2p−1. Any bank with absolute error tolerance at least half this difference cannot distinguish their midpoint. A ratio bound on the actual prime gaps alone does not lower this encoding cost; primality/adjacency restrictions would be additional information. A local angular or tetrahedral projected colour is not the missing mark.

## Nonuniform pitch and the third-step threshold

For the natural sequence itself, the ratio of the three-step chord to the one-step chord is

    R_n=sin(3π/[n(n+3)])/sin(π/[n(n+1)]),    n≥2.

It is strictly increasing to 3, not constant at the silver ratio. Indeed let x=π/[n(n+1)] and k=3(n+1)/(n+3), so R=sin(kx)/sin x. Here 1<k<3, 0<kx<π/2. R increases with k, and decreases with x because x cot x is strictly decreasing on (0,π/2) (differentiate, using sin(2x)<2x). As n increases k increases and x decreases, proving strict growth. Both tend to k=3,x=0, giving the limit.

This sharpens the previous equal-octant exterior-creation model: its silver-ratio calculation does not survive the reciprocal angular pitch, even though the third odd interaction remains larger. The tetrahedral realization (x,y,xy) gives the four characters 1,x,y,xy of C2²; the two-sheet extension (x,y,sxy) retains an independent sign s. The compressed phase does not itself supply that extra sheet or an independently justified prime-gap law.

## Replay

All 375,747 noisy/zero chord tests for 2≤p≤500 and p<q≤2p agree (three errors, the two extremal signs and zero for each pair). This finite check only illustrates the analytic uniform estimate. The precision lower bound concerns arbitrary successor integers, not a lower bound for a special oracle for actual primes.
