# Transfer 2635 — Exact full-trident collision at fixed min and max speeds

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70384 (June26 S184/HYP-3020). The archived discrepancy-height-Hensel trident had zero mixed boundary/open fibers at threshold1/14 on the finite named+single-swap bank. This result does NOT refute that bounded result nor claim a mixed boundary/open pair at 1/14; it proves that the full trident cannot recover M or the threshold predicate at arbitrary clearance even when min and max speeds are exact.

The actual height tuple is bit length of max, floor(max/min), and a bucket from mean log |sum z^v| sampled at 384th roots. Other fields use residual L1 and low-frequency proxies at 14,27,41, and Hensel simple/singular counts at2,3,7.

Let L=lcm(14,27,41,384,42)=991872, w=12+L j (j>=1), and choose W>w not divisible by13. Compare
 A={1,...,12,W}, B={1,...,11,w,W}.
Both primitive, thirteen distinct speeds, sorted min1/maxW. All residue-based fields coincide since w≡12 modulo14,27,41. The Hensel value and derivative functions on units agree since w≡12 modulo p(p−1) at p2,3,7. At all 384 sampled roots the complex polynomials agree exactly, so the mathematical sampled Mahler field (and its bucket) agrees, without assuming equality of unsampled Mahler measures. The max/min and bitlength fields are exactly equal.

Yet M(A)=1/13 by the AP12 tail formula (transfer2630) since 13∤W. We prove M(B)>1/13:
- at h=1/13 the 1..11 core is safe on I=(1/13,12/143), length 1/143;
- if w>=264, I contains an entire tail safe strip of length 11/(13w), by the integer strip criterion in transfer2631 (w/143>=24/13);
- the final W danger components have length 2/(13W), strictly smaller than this strip for every W>w. A connected interval longer than one danger component cannot be fully blocked.
Thus the larger row is strictly open at 1/13. The two rows have identical full trident and different exact maximin, at every j. The finite 1/14 status audit remains untouched (both these rows are open there), and no unrestricted LRC claim follows.

An explicit pair is w=991884, W=991885. Numerical replay of the archive's actual floating sampled-log code gave respectively 0.0066795554393 and 0.0066795553069 (both safely in the M<0.90 bucket); algebraically equality holds for the ideal grid field. The slight floating difference illustrates why using v mod384 before trigonometry is preferable for high exponents.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/38ff5ca44c9f8070cbe18b47ea432c57689ec13d — L7 atlas guardrail: actual route fields matter
- https://github.com/eliottcassidy2000/math/commit/77d49b2c8fff5460f5ef49005038effa62aa4775 — formal cite-chain composition: one physical open interval can pass a second obstacle
- https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2 — repunit gap forcing: exact congruence data constrain but do not determine magnitude

Peer parallel: the endpoint-deletion residual in Littlewood's tournament census retains all named subset Hamilton counts and still loses chiral direction. Likewise these identical source sidecars forget an actual threshold change even with exact maximum speed. The two obstructions concern different mathematical objects.
