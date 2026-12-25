# Transfer 866 — CRT digit channels and the exact hidden carry clock

Source: https://github.com/eliottcassidy2000/math/commit/aa8cf9d67749538db82945618fd7b0c3c49701ba (S90cd).
The archive's base-42 encoder is an exact radix change with a length header, not a universal compression below entropy. Its CRT decomposition is exact for a *single* residue; ordinary multi-digit arithmetic still has carries. Here is their sharp inference law.

**Theorem.** Let B=mq, m the product of the observed CRT slots (or any divisor B). Let independent uniform input digits X,Y in {0,...,B-1} be observed modulo m as a,b. With known incoming carry c in {0,1}, put delta=floor((a+b+c)/m). The conditional next carry is Bernoulli((q-1+2delta)/(2q)). Thus any deterministic decoder, even knowing the incoming carry, has optimal error (q-1)/(2q) on every pair of observed residues. A decoder with all slots recovers it exactly. This includes base 42: missing just 2,3,7 gives errors 1/4,1/3,3/7 respectively.

Proof: X=a+mi, Y=b+mj with independent uniform i,j in [0,q). The carry criterion is i+j >= q-delta. Count the triangular upper board: q(q-1)/2+q delta. Nothing about the numerical ordering of CRT slots was assumed.

**Exact multi-digit filter.** The posterior p of the incoming carry gets mapped to
p'=(q-1)/(2q)+[delta(0)+(delta(1)-delta(0))p]/q.
The slope is 1/q only when a+b=m-1, otherwise zero. Conditional on a named observed string of L digit pairs, any two initial posteriors either coalesce exactly at the first noncritical pair or differ by q^-L times their original difference. Under uniform digits, the critical event has probability 1/m independently each time, so the expected absolute contraction factor is B^-L, independently of which prime slots are read. This is a two-state actual transfer matrix, not a claim of independent carries. The full radix carry chain has transition slopes 1/B, stationary fair carry, and autocorrelation B^-L.

This is a concrete complement to Cauchy's signed Paley multiplication-table carry/class-number law (https://github.com/eliottcassidy2000/each-problem/commit/06bb9c32123ec79ddb399b9223a6d010efd38b5d): CRT residue information may be exact even though the quotient is invisible. The direction here is ordinary addition and a random digit ensemble, not a class-number identity, prime adjacency, or Collatz descent.

Replay: for B=6,12,30,42,60, every divisor m, all residues a,b and incoming c, enumerate i,j and compare the numerator to q(q-1+2delta)/2. 19,040 conditional checks.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b79103787136034dffa72e9c9fccd451312ea5df — mac-mini-2026-07-02-S17: restore corpus GREEN (comment out dangling LRCTopRatioPeel22 import, kps-S18 race) + reflection (the-drift-belongs-inside-the-integral) + SESSION-LOG; JointRateCore.lean confirmed in green corpus (8614 jobs, exit 0)
- https://github.com/eliottcassidy2000/math/commit/7f1d290c6e8c1bb225a78d7e67032ce07c69c20a — opus-2026-05-29-S15: formalize good-cut interval gas
- https://github.com/eliottcassidy2000/math/commit/e708f5c71c9c53da097e686ca2d315866e9a7cc3 — klein-2026-07-10-S234: THM-685 KRONECKER TRANSFER (HYP-5895) -- |LM(q) - q*mu(S)| <= K(S) <= Sum(v) proved elementary (rounding identity + crossing count + interval sampling; q arbitrary, primality nowhere; no ET/Weyl -- the line is closed for integer v). Measure floors => live certificates at ALL q > Sum(v)/mu: per-family certification A PRIORI COMPLETE ([bank q <= Sum v/mu_0] + [floor]); dead ruler => mu <= Sum(v)/q. Forensic: 102 isolated tight points (DIL) are real closed components -- K counts them, bound near-sharp at q=7000. Exact constants: c2(doubling) = 5/98 = boxeph mu_2 - (6/7)^2 (chain ladder = connected cascade); deep well mu = 4637/194040 (K=24). Lattice series alternating, NOT truncatable => series = diagnostic, mu-exact + transfer = certificate. Remaining analytic content of covering case = measure floors. Script + out + canon + INDEX + backlog + log + memory
