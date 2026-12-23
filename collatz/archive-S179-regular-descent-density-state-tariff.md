# Sharp-order finite-state density tariff for Collatz strict-descent prefix certificates

Pass 81, [S179 grammar theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session179_niche_methods_20261104/algorithms/RESEARCH.md). It proves any context-free sublanguage of the sharp contracting language has uniform negative average slope and observes conservative grammar coverage remains open. Here solve a different quantitative question completely in order of growth: regular word-only conservative certificate languages can never cover density one; to reach coverage 1-epsilon they require and suffice Theta(log(1/epsilon)) states. Carry/height gate explicitly included in sufficiency. No Collatz convergence claim and no lower bound for arbitrary verifiers reading extra arithmetic state.

## 1. Regular prefix excursion fence

Use shortcut T(n)=n/2 even, (3n+1)/2 odd. For a nonempty binary word w let weight J(w)=a ln3-L ln2, where a odd steps, L length. A strict descent for any compatible positive source requires J(w)<0 because carry C>=0. Suppose an s-state NFA (epsilon edges allowed) accepts only words with J<0. Trim to reachable and co-reachable states. Every directed cycle of the trim automaton has nonpositive J: if positive, pump the cycle inside some accepting route and eventually accept positive J, contradiction. Epsilon-only cycles have zero. Thus along any prefix of an accepting route, delete directed cycles until a simple path remains; this can only increase its weight. A simple path has <=s-1 transitions, each at most ln(3/2). Hence every factor, in particular every prefix, of every accepted word has
`J<=D_s=(s-1)ln(3/2)`.
This is stronger than uniform negative mean, a hard *transient excursion* ceiling.

For example every n≡-1 mod2^s begins with s odd shortcut steps (T^j(n)=3^j(n+1)/2^j-1), so cannot have any accepted legal descent prefix: shorter prefixes expand and longer contain the forbidden excursion. Strict descent certificate coverage misses a positive residue-class density2^-s. To cover all n<=X one needs at least floor(log2(X+1))+1 states for X>=3 by choosing n=2^k-1.

## 2. Stronger density lower bound for all regular banks

On a random parity tape (iid fair bits), let J_t be its additive weight. Stop at tau first J_t<0 or J_t>D_s. This time is finite a.s.: a sufficiently long all-zero block exits below0 from anywhere within the fixed interval, and independent blocks occur. M_t=exp(J_t) is a martingale because average of 3/2 and1/2 is1. Stopped values are bounded by exp(D_s+ln(3/2)), so elementary expectation at tau∧N and dominated convergence give E exp(J_tau)=1.
Let p be probability of upper exit. On lower exit exp(J_tau)<=1; on the event first bit zero (probability1/2, immediate lower exit) it equals1/2. On upper exit it is <=(3/2)^s. Therefore
`1 <= (1-p)-1/4 + p(3/2)^s`,
so
`p>=1/[4((3/2)^s-1)].`
Every upper-exit tape has no contracting prefix before that exit and no accepted word after it (any such prefix contains forbidden excursion). Hence it has no word-only regular certificate, irrespective of actual integer height.

The inherited unique compatible parity residue modulo2^L makes probability of finite words exactly their natural residue density. Upper-exit prefixes form a prefix-free family. Any finite subfamily yields a disjoint union of arithmetic progressions of that density, all uncovered. Taking the supremum of finite unions proves lower *natural density* of uncovered positive integers >= the displayed p (also >=2^-s by all-odd cylinder). No assumption about positive integer orbit convergence entered. Thus density-one coverage impossible for any fixed automaton, and coverage >=1-epsilon forces
`s>=log_(3/2)(1+1/(4epsilon)).`
This applies to both deterministic and nondeterministic verifier automata as long as accepted words must be slope-contracting and the verification language is fixed independent of n.

## 3. Matching logarithmic state upper bound including carry

Construct a DFA with states integer debt d=0..B, accept and reject sinks (B+3 states). Start0; append odd bit adds2, even subtracts3. Exit and accept at first d<0, reject at first d>B; require accepted word ends at the accepting exit (make accept state non-looping or transitions to reject). This is a regular sublanguage of inherited conservative language 2a<=3z. Weight of any interval length ell, with debt increment Δ, is
`J=(ln3/5)Δ + ell ln(lambda), lambda=(27/32)^(1/5)<=31/32.`
In an accepted word, every nonterminal debt is >=0 and terminal debt negative. Thus every nonempty suffix has negative debt difference and slope <=lambda^length. In the exact compiled affine map (A n+C)/2^L, normalized carry C/2^L is the sum over odd steps of 1/2 times subsequent suffix multipliers. By geometric series it is <=1/[2(1-lambda)]<=16. Also A/2^L<=31/32 for nonempty accepted word. Therefore
`T^L(n) <= (31/32)n+16<n whenever n>512`.
This verifies a real strict descent, including the additive carry, from the regular word alone on all sufficiently large actual compatible sources. It does not assume that any given n accepts.

For random parity, rho=7/6 gives E rho^(debt increment)=(rho^2+rho^-3)/2=24583/24696<1. Thus rho^D_t is a supermartingale. At first exit from [0,B], upper exit probability is <=rho^-(B+1)=(6/7)^(B+1). Exit a.s. by repeated zero blocks. Disjoint accepted prefix cylinders therefore give lower natural density at least1-(6/7)^(B+1) of actual integers n>512 with strictly verified descents. (Finite n<=512 cannot affect density and are not predicted by this inequality.) This is a certified *asymptotic lower density*, not an assertion every positive integer accepts for some chosen finite B.

Combining with section2: to obtain upper uncovered density <=epsilon using a fixed regular language of conservative parity-prefix certificates, state complexity is Theta(log1/epsilon), with explicit lower base3/2 and constructive upper base7/6. No density-one finite bank; the logarithmic growth in accuracy is necessary and sufficient. The analogous context-free language with unbounded debt need not suffer that finite-state ceiling, as S179 already noted.

## 4. Replay

For n=513..60000, ran actual shortcut branches with debt guards B=4,8,16,24,40,64,96, checked endpoint strictly smaller on every accepted run. Fail/total 9595/59488,4346/59488,1048/59488,241/59488,5/59488,0,0. Longest prefixes 18,36,92,134,177,189,189. Total 416,416 start/guard checks. Every empirical failure fraction lies below its proved asymptotic density upper expression for these finite ranges (not a proof of finite-range upper). Reproduce by exact BigInt n and shortcut steps, add debt2 or subtract3 until exit and compare endpoint. Formal proof independent of this census.

## 5. Fresh archive and peer
- kind-pasteur:2026-03-14:S69: https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76
- mac-mini:2026-06-29:S10: https://github.com/eliottcassidy2000/math/commit/16023e5b5a8f57b6dd9783f1df085ad5c5f9984f
- opus:2026-07-13:S271: https://github.com/eliottcassidy2000/math/commit/f34eac0faf617b6a8c1f4e0730ef4cb2600db671
- Mar S69 finite-type Vassiliev/skein analogy distinguishes a local bounded-order observer from global topology. Here a finite control automaton imposes a finite excursion ceiling even though exact affine certificates compose.
- Jun S10 rotational H divisibility retains the group orbit instead of treating scalar H as a sufficient type. Here prefix residue cylinders, not just h slope, transfer fair parity measures to actual integers.
- Jul S271 dilation blindness shows a template may never see a particular growing tower; the all-odd shadow and stopped-excursion barrier are exact lower density witnesses for regular banks, not just one missed finite source.
- [Shannon S144 harmonic observer threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798059532730119): all finite filter knobs can be independently adjustable while an infinite sampling bank changes rigidity. Here every finite accuracy is achievable with bounded control, but the density-one limit requires unbounded state. Distinct problems, precise resource comparison.
