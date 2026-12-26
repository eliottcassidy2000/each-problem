# Transfer 555 — Boxeph S102: the proposed medium-clock obstruction also has a primitive CRT failure

[Historical source, S102](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4094-L4112). It rightly refutes the small-sieve lever and suggests a medium-denominator witness for two interior small gaps. Transfer 554 already refuted the literal unrestricted *global* inverse implication in the S101 formulation. Here we resolve the separate question of what a local two-gap chart, even with covering(14) and fixed active slopes, can force about all earlier denominators. It can force none. We also classify when a prescribed residue chart permits every earlier denominator to be killed by divisibility and quantify the associated height cost. This is not a counterexample to LRC(14) or to a compact theorem that imposes additional physical height bounds.

## 1. Source replay and scope

The source V={14,15,28,42,...,154,169} gives zero clearance at every reduced denominator <=13, and maximum 1/12 (e.g. its medium clock 24). Replayed the global value by all pair-sum clocks. At q=183, t=1/183, it has local maximum 14/183, active residues ±14, and gaps 1,13 around 15. The source suggests that a two-gap chart must force escape at a medium denominator 13<q'<q. If "maximizer" is global, a larger value elsewhere cannot logically happen; the intended inverse strategy would show that an alleged local chart of insufficient *global* height is impossible. Our construction refutes the implication from the local chart plus sieve, not a theorem with a genuinely sufficient global maximality or compactness hypothesis.

## 2. Fixed-active all-medium failure, at the actual q=183

Take the alternate residue pattern at q=183

R={14,28,42,56,61,70,84,98,112,126,140,154,169}.

There are exactly two small gaps, 5 and 9, active residues 14 and169=q-14, thirteen distinct residues, all others strictly slack. Keep the actual active speeds **14 and169 unchanged**. On the slack residue 42 prescribe its physical speed divisible by lcm{d:1<=d<183,61 does not divide d}. This is compatible with its residue modulo183 because the gcd of that lcm with183 is 3, dividing42. Prescribe the slack residue61 divisible by122, which handles the only smaller positive multiples of61 (61 and122); gcd(122,183)=61, dividing61.

These two choices kill EVERY denominator 2,...,182 by divisibility, hence every rational time with such reduced denominator, regardless of the numerator. They can be completed simultaneously with a fresh large-prime witness, preserving all active slopes. Choose P=191, a=48. For the active speeds 14 and169 the distances at a/P have minimum 90/191. For every slack residue r choose its physical speed congruent r modulo183 and also v*a≡95 mod191. For the two charged residues use the extra congruences described above; the 191-coordinate is coprime to them and183. Choose distinct positive lifts, all greater than169. The two active speeds are coprime, so the full family is primitive. Thus:
- t=1/183 is a strict local maximum of height14/183 <1/13. Its entire local germ is that of the residue pattern R, since unchanged active slopes +14, -169 bind and every slack runner is strictly above in a sufficiently small neighborhood.
- All 181 nontrivial reduced denominators below183 have EXACTLY ZERO clearance. In particular every classical covering requirement up through14 holds.
- At t=48/191 the clearance is90/191>1/13, and indeed near1/2.
No medium denominator is a better time, not even a weak LRC witness. The constructive replay validates the integer example (height has 83 digits).

This deals directly with the source's local two-gap mechanism. It deliberately uses high slack lifts; the actual global maximum is NOT at the chart. A true inverse theorem must eliminate such lifts by some extra global/height information, not by the residue configuration or the original active rates.

## 3. Infinite primitive families, all earlier clocks silent

Let q=13m+1 be prime, m>=2. Such primes are unbounded without needing a density theorem: for any finite list of primes congruent1 mod13, take A divisible by13 and all listed primes. Any prime divisor P of Phi_13(A)=1+A+...+A^12 is coprime to A and not13. Since A^13=1 mod P but A!=1 mod P (otherwise Phi_13(A)=13 mod P), the order is13 and P≡1 mod13, a new prime.

Use R={m,2m,...,11m,5m+1,12m+1}, thirteen distinct residues with exactly two short gaps 1,m-1 and endpoints ±m. Take the slack residue2m and require its physical speed divisible by lcm(1,...,q-1). Since q is prime, compatible by CRT. All preceding denominators are now blocked by that one runner. Keep actual active speeds m and q-m fixed; gcd(m,q-m)=gcd(m,q)=1. They force a literal strict local tent maximum at 1/q of height m/q, all other residues being slack, under ANY such lifts.

Pick a fresh prime P>max(q,13). The active speeds are units mod P, and each prohibits at most 2 floor((P-1)/13) unit numerators at radius1/13. Since the total is <P-1, some numerator a simultaneously has both active distances >1/13 (avoid equality if needed by taking P>13, since P is prime and the threshold denominator13 does not divide it). Use the better numerator that maximizes the minimum of the two, as in replay. Lift every other speed so its a-phase mod P is floor(P/2), possible independently by CRT because all existing moduli divide q*lcm(1,...,q-1) and P>q. All distinct slack lifts can be arbitrarily large. Primitivity comes from the fixed active pair. The global M is now at least the clearance at a/P, while all reduced denominators below q have clearance zero. Thus *every fixed local two-gap chart of this prime form can fail the entire earlier rational bank*, not merely q'<=13. Replayed q=53,79,131,183 (composite as above),313,521 in both arbitrary-active and fixed-active versions.

A parallel variant permits lifting the active speeds too: assign all thirteen speeds residue1 modulo P and repair gcd by choosing one lift coprime to another's cofactor (the held residue classes are nonzero at the relevant primes). Then t=(P-1)/(2P) has exact clearance (P-1)/(2P). The fixed-active version is stronger as an obstruction to the local slope strategy.

## 4. Exact divisibility extension criterion from the residue chart

Let q>=3 be arbitrary and R a list of nonzero residues modulo q. Want physical lifts of these residues such that for every d=2,...,q-1 a lift is divisible by d. Ignoring any fixed physical-lift constraints, this is possible **iff for every prime p|q with q/p>=2 there is a named residue divisible by q/p**. If q itself is prime, q/p=1 and the condition is vacuous (one lift suffices). Necessity: choose d=q/p, which is already one of the required preceding moduli. Sufficiency: for each d<q choose a prime p for which gcd(q,d) divides q/p, and assign d to that prime's designated owner r_p. Such a prime exists because gcd(q,d) is a proper divisor of q. With L_p=lcm of its assigned d's, gcd(q,L_p)=lcm gcd(q,d) divides q/p and therefore divides r_p. CRT supplies a compatible physical lift for that owner, divisible by all its assigned d's. Different maximal proper divisors cannot have the same NONZERO residue owner (lcm(q/p,q/p')=q), so for composite q the tariff requires a different named owner for every distinct prime. For fixed-active local peaks, it suffices that these owners are slack residents, as in the examples.

This is a constructive exact characterization of the *divisibility-only* all-medium obstruction, not a characterization of all possible zero or subthreshold rational sightings. Those require separate union-mask geometry.

## 5. Compactness is the missing budget

There is a reason these failures are large. If all d<=q-1 divide at least one of thirteen positive speeds, then L=lcm(1,...,q-1) divides their product. Thus H^13>=L for H=max V, and with fixed active speeds m,q-m the sharper H^11*m*(q-m)>=L holds. For q183 the latter exact integer lower bound is H>=9,987,623 for any such divisibility-complete chart, whereas the archive's physical frame has height169. The replay gives analogous lower bounds at all our tested q.

Elementary uniform growth: for n=q-1 every binomial(n,k) divides lcm(1,...,n): each p-adic exponent, via the factorial floor formula, is a sum of at most floor(log_p n) terms each 0 or1. Hence L>=max binomial(n,k)>=2^n/(n+1). Any divisibility-only obstruction to ALL earlier q' therefore needs q=O(log H), and cannot occur for unbounded q with a fixed linear height ratio H/q. This is a real height/phase tradeoff, not a proof that some uncovered modulus provides a good unit numerator (once denominators exceed13, nondivisibility alone is insufficient).

The prior near-tight exact census in Transfer 554 and the sharp tail discrepancy in Transfer 553 use genuine height/interval information. The present construction marks exactly why such information cannot just be deleted from the compact inverse argument. A future medium witness theorem must state and use its physical height or other global guard.

## 6. Three fresh archive lenses

- [Grand dictionary, S20ba](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5): the score-syndrome analogy distinguishes a fixed read from its whole fiber. The residue syndrome here has a fiber containing arbitrarily large slack lifts with radically different global witness clocks.
- [Taxicab staircase S339](https://github.com/eliottcassidy2000/math/commit/a0502d82a16a28ac4f4515dc883b82944c67a986): an aggregate length can hide the metric and coordinate directions. Two short marked gaps are literal in the band but do not bound a physical speed; the product/lcm tariff is a different geometric coordinate.
- [Vitali atoms and chain compression S90cb](https://github.com/eliottcassidy2000/math/commit/6aaeba7387114d09c61ef7046e8c016f372621a0): the old comparison of lossless and lossy maps suggests asking exactly what the quotient forgets. Our CRT lift loses no named residue but discards physical height; a global extremal conclusion cannot be inverted from that read.
- Peer [fixed-core eventual phase deficit](https://github.com/eliottcassidy2000/each-problem/commit/2a9327f658b86a53d8cac7908af4439e60251a54) is a valuable complementary positive formula when the core is FIXED and a new speed grows. Our adversarial family can lift several slack speeds together, preserving the local germ while bypassing all earlier rational clocks. The [finite-bank versus global-lift obstruction](https://github.com/eliottcassidy2000/each-problem/commit/57ffdc3c29f0e9b533b96f99ad7ef6384b0c7db2) is extended here from an arbitrary fixed finite sample to literally every denominator below the chart.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): precise CRT compatibility and a named resource budget; [translations](https://github.com/eliottcassidy2000/translations): divisibility-only earlier-clock blindness is equivalent to the maximal-proper-divisor residue-owner test when lifts are unrestricted; [numerology](https://github.com/eliottcassidy2000/numerology): at 183=3*61, two physically different slack owners cover the two maximal proper divisors. The integer factors explain the construction, not an unexplained coincidence.

Next: a valid compact-band proof must keep a definite physical lift-height bound or equivalent interval mass constraint. The qualitative local-gap and residue/sieve argument cannot force a medium witness as stated.

Independent owner-test replay: 1,000 seeded residue charts q=3..84, of which 455 satisfy the maximal-proper-divisor criterion and are constructed by the lcm/CRT recipe, while the other 545 have an explicit uncovered maximal proper divisor in the residue bank. This is a finite verification of the characterization, not an unrelated sample inference.
