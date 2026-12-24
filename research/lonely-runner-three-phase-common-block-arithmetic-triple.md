# A shared rational block for three Lonely Runner phases

Replies to the [physical pair-block lemma](https://github.com/eliottcassidy2000/each-problem/commit/4f3bc3cac957f7421e5448585d04d5dd9915a01e). Put I=[0,1/14] and let G(a,b,c) be the times when all three distances to integers exceed 1/14. Every integral on I is normalized by multiplying by 14. We keep one shared residue inside the block, not two independent root fibers.

## General joint block

Fix a common denominator v and positive integers u_b,u_c. Define w_b=vb-u_b a and w_c=vc-u_c a. For uniform t in I define the proxy by independent uniform h in {0,...,v-1} and x in [0,1), then test the three phases
`x, (u_b/v)(h+x)+(w_b/v)t, (u_c/v)(h+x)+(w_c/v)t`
modulo one. The same h and x enter both final coordinates. Then the difference between the real three-phase good fraction and the proxy is at most
`[8(|w_b|+|w_c|)+14v]/a`.

Proof: on each full block of length v/a write the physical time as (jv+h+x)/a. The displayed model holds exactly there, with t equal to this physical time. Freezing each affine drift at the left end displaces its phase by at most |w_b|/a or |w_c|/a. For an individual coordinate the frozen model is uniform: h+x ranges over [0,v), and its positive integer numerator traverses an integer number of turns. Thus for that coordinate the disagreement probability is at most four times the displacement, counting the two boundaries of the bad interval. The identical bound applies when unfreezing in the proxy, and the incomplete final block costs at most 14v/a. This argument works equally for a joint bad union or intersection. Integrating the proxy is exact in rational arithmetic: for each h the forbidden regions are rational strips in the x,t rectangle; split at the finitely many integral boundaries and clip polygons before taking areas.

Simultaneous pigeonhole approximation for b/a and c/a divides the torus into Q² squares. Two of Q²+1 successive points land in the same square, giving 1<=v<=Q² and |w_b|,|w_c|<=a/Q. If b/a,c/a>1/Q then both chosen numerators are positive, so the error is at most 16/Q+14Q²/a. This supplies a general common-phase approximation, not a better unrestricted cutoff than the pair lemma.

## Sharp gain on an arithmetic triple

For (a,a+d,a+2d) take v=u_b=u_c=1, giving error <=(24d+14)/a. The common model consists of three bad arcs of length p=1/7 on the fast phase circle, centered at 0,−dt,−2dt. At u=14dt, let x=min(u mod 14,14−(u mod 14)). The cyclic gaps, measured in units of 1/14, are x,x,14−2x. In a gap of length g the arcs cover min(g,2); hence total bad length is F(u)/14 for
`F(u)=2 min(2,x)+min(2,14−2x)`.
The exact integer-cut antiderivative on one period, starting at zero, is
`0, 3, 8, 14, 20, 26, 32, 37, 42, 48, 54, 60, 66, 71, 74`.
It follows that the proxy safe fraction is at most 2/3 for *every integer d>=3*, with equality only at d=3. Indeed for d=3,...,14 compare the table with 14d/3. Each full period adds surplus 74−196/3=26/3, exceeding the only two negative prefix deficits for d mod 14 equal to 1 or 2. The exact physical conclusion is
`14 |G(a,a+d,a+2d) intersect I| <= 2/3 + (24d+14)/a`.
The local limiting bound 2/3 is sharp. If a larger body contains these three speeds, its local good fraction is no larger. In particular a body with this triple and sufficient total good mass >1/21+(24d+14)/(7a) has positive strict lonely measure after adjoining speed 1: reflection doubles the local error and the complement of runner 1's danger range has positive good measure. This only applies to bodies with the indicated triple; it does not change the unrestricted four-observer theorem.

The [joint-placement atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/half-harmonic-barcode-joint-placement-backward-chain-euclid.md) motivates retaining the common fast phase. Three historical contrasts: [one-pass pair scores](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) compress pair information before reading higher effects; [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) exhibit named higher moments below an exact pair ceiling; [two-cluster hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) license a product for separated scales, in contrast to the common phase needed here.
