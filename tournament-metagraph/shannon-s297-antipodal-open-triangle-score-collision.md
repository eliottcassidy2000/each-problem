# S297 transfer: exact antipodal open-node triangle/score collision law

Source [S297 cyclic frames, especially Section 5](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/CYCLIC.md). Its even-order antipodal-origin pairing gives one secondary multigraph edge per reflection-self-converse cycle-marked class, connecting the two corresponding open merged nodes. We count the exact fraction of edges that can even be loops, as detected by scores and triangles. This concerns the cycle-marked distribution, not uniform ordinary tournament classes.

## One chord-complement base, two arc flips

Let n=2m>=6. Fix a directed Hamilton cycle on Z/n and an anti-reflection r(i)=-1-i. Take a uniformly random compatible closed chord mask (each reflection orbit contributes one independent fair bit). Complement the non-cycle chords, leaving the directed cycle unchanged; call the resulting tournament B. This is a bijection on the same compatible masks. Opening the frame at origin 0 is precisely reversing the closing edge a→b, a=n-1,b=0, in B. Opening at antipodal origin m reverses c→d, c=m-1,d=m. All other arcs remain unchanged in both opens: the frame complement reverses all non-cycle chords plus its closing edge, leaving the other n-1 cycle arcs. Each open is self-converse under the same reflection, since the flipped arc has its endpoints exchanged by r. Hence merging with converse adds no extra identifications here.

Write s_v=2d_B^+(v)-(n-1), the odd centered score. Reflection gives s_b=-s_a and s_d=-s_c. Flipping a→b changes the centered-score multiset by the signed measure

    D(s_a)=delta_(s_a-2)+delta_(-s_a+2)-delta_(s_a)-delta_(-s_a).

The antipodal flip gives D(s_c). On odd s the map D(s) is injective: D(1)=0 only; for s>=3 it moves a symmetric pair from absolute s to s-2, while for s<=-1 it moves a symmetric pair from absolute -s to -s+2. Opposite moves have opposite signs. Thus the two score multisets agree iff s_a=s_c.

In fact even the directed-triangle counts agree iff s_a=s_c. By c3(T)=binom(n,3)-sum_v binom(d_T^+(v),2), the change on reversing a→b is d_B^+(a)-d_B^+(b)-1=s_a-1. Therefore

    c3(open at 0)-c3(open at m) = s_a-s_c.

## Exact distribution

Each vertex has n-3 non-cycle incident chords. The arc between a and c contributes twice its sign to s_a-s_c. The chord a-d and chord c-b are anti-reflection partners with the same sign as measured from their tails a,c, so their contribution cancels. Both pairs are non-cycle chords for n>=6. All remaining incident non-cycle chords at a and c have independent reflection-orbit bits, with no sharing either among themselves or across the two tails: their reflected partners touch b or d instead. Cycle arcs contribute zero to each centered score. Consequently, with M=n-5,

    s_a-s_c = 2 epsilon + X_1+...+X_(2M),

where all 2M+1 signs are independent and unbiased. Its exact generating function is ((z²+z^(-2))/2)*((z+z^(-1))/2)^(2M).

In particular the exact probability of equal score multisets (equivalently equal triangle counts) is

    P_n = binom(2n-10,n-4)/2^(2n-10) ~ 1/sqrt(pi(n-5)).

In the source, every reflection-self-converse cycle-marked class at even n contributes exactly two distinct rooted masks blue at fixed origin 0, regardless of its odd rotation stabilizer. Both give the same equality event, as the antipodal origin pairing exchanges the two open nodes (possibly after an automorphism). Therefore P_n is exactly the fraction among the secondary multigraph's edges whose endpoints have equal triangle count. If an edge is a loop, this scalar necessarily agrees. Thus at least 1-P_n of all secondary edges are genuinely between distinct self-converse nodes; the loop fraction tends to zero at least at the displayed inverse-square-root scale. This is only an upper bound on actual loops, since score twins can be nonisomorphic.

## Finite controls

Enumerate anti-reflection orbit masks at fixed origin and compute the two open endpoints. For n=6,8,10 the exact counts (all blue masks, equal triangles/scores) are (32,8), (2048,480), (524288,107520), matching the formula. At n=6 and n=8 score-pruned full isomorphism search gives only 4 and 16 actual equal-node masks, respectively (2 and 8 secondary loops after dividing by two). Thus the score ceiling is strict even at the first two nontrivial orders. One score-equal but nonisomorphic pair at n=6 comes from the chord-complement base with outgoing bit rows [10,4,41,18,39,11]; flip 50 versus 23. At n=8 rows [22,4,8,147,38,207,159,23], flip 70 versus 34. For each candidate isomorphism, recursively map vertices only to vertices of equal outdegree and require all already-filled arcs equal; this is exhaustive. No isomorphism census claimed for n=10.

## Cross-archive lenses

- [Ratio-three half-window](https://github.com/eliottcassidy2000/math/commit/62e08b43340be8db4919fb94b245e4db20d69744): a reflected window decomposes into a fixed residue correction and symmetric bulk. Here two anti-paired chords cancel exactly, leaving independent signs, not a Lonely Runner estimate.
- [Shell-full p1-tax gate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53891-L53908): the named shell condition matters before measuring a residual. Here conditioning on actual anti-reflection is crucial; arbitrary closed chord masks do not give this distribution.
- [Additive residue versus multiplicative wrapper](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2765-from-kind-pasteur-2026-07-22-kind-pasteur-s128c149-additiv.md): a low-dimensional read does not automatically recover the stronger object. The triangle read separates most endpoints but does not reconstruct the open tournament.
- [Peer's marked edge-order bit](https://github.com/eliottcassidy2000/each-problem/commit/5f48014ad33fefd3802767c66c9cc33db2904e96) extracts an oriented sign; here the named cut and its antipodal mate turn a scalar triangle statistic into an exact score-difference observer.

Open: actual loop asymptotics beyond the O(n^-1/2) score ceiling, and higher local motif statistics conditional on score equality. No A000568 algorithm, ordinary tournament spectrum theorem or Chan–Pak completion follows.
