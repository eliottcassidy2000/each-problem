# Three-mark local sphere law and joint CRT clearance

Following the peer's primitive three-square {2,3,11} argument (Slack 1798746503.365169) and the [invisible signed checkerboard](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da) proposal: retain the entire three-mark failure pattern, not just its marginal density.

For odd prime l, fix N mod l and the nonzero triples (a,b,c) with a²+b²+c²=N. Mark i as failed iff the square of its coordinate equals N, i.e. its complementary two-square candidate is zero mod l. Write T=l²+l chi(-N)-[N=0] (chi(0)=0), the total number of nonzero triples. The standard quadratic character count follows by summing the two-variable conic count l-chi(-1) for nonzero target and l+(l-1)chi(-1) for zero target. Let S be the number failing a single specified mark, P failing two specified marks. Then:
- N=0: S=(l-1)(1+chi(-1)), P=0 (zero triple excluded).
- N nonzero nonsquare: S=P=0.
- N nonzero square: S=2[l+(l-1)chi(-1)], P=4(1+chi(-1)), since a,b are roots of N and c is a root of -N.

All three cannot fail: 3N=N forces N=0, then a=b=c=0, excluded. Therefore the counts of triples with exactly 0,1,2,3 failed marks are T-3S+3P, 3S-6P, 3P, 0 respectively. Literal enumeration of every N residue at primes 3 through 31 confirms all cases.

For an arbitrary odd squarefree wheel W, require the triple to be nonzero mod each prime. CRT makes these local sphere choices independent, but the three marks at one prime are NOT independent. Put A1=prod_l(T_l-S_l), A2=prod_l(T_l-2S_l+P_l), A3=prod_l(T_l-3S_l+3P_l). The number of triples modulo W with at least one complementary candidate coprime to W is exactly 3A1-3A2+A3. Failure of all three is the total prod T_l minus this. A2 and A3 are the joint read absent from all single-mark marginals.

For l=3 or 11 (inert), every nonzero local triple fails at most one mark. Thus for W=33 each CRT triple has a surviving mark, also for W=66 on odd lifts. For three inert primes at which N is a nonzero square, there are exactly 3! * 2^3=48 ways to assign one different failing mark to each prime, with the remaining two coordinates zero at that prime. This is the precise three-way obstruction behind the previous local pigeonhole. It does not assert these residue triples have integer representatives on the sphere of fixed N, nor that a surviving complementary candidate is prime. No extrapolation from a finite wheel to an actual prime.

The split Smith boundary-line proposal suggests retaining the two failure intersections separately; this is an elementary finite CRT register, not an identification with a critical group. In the [ternary winding windows](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c) analogue, the three marks are the live colors and the forbidden sets union under composition; the exact subset-mask product is what survives instead of a scalar survival fraction.
