# Transfer 2265 — Fixed core has a guaranteed negative resonance, not merely a limit

Source: https://github.com/eliottcassidy2000/math/commit/68d7c5a1c4461c99e22cffb262b154cef2e65467 (mac-mini S2, the large-speed decoupling and exact resonant removal). Builds on the one-stranger periodic envelope in https://github.com/eliottcassidy2000/each-problem/commit/132a0b1dcf0c453f580b8a89f5f00939526d526a.

## Reflection theorem
Take any fixed finite core K with L0>0 at rational threshold a=p/q∈(0,1/2), β=1−2a, Q=q lcm(K). For every positive integer r<Q,
 (Q−r)[L(K∪{Q−r})−βL0] = −r[L(K∪{r})−βL0].
More generally the correction J(r)=r(L(K∪{r})−βL0) is exactly Q-periodic and antisymmetric. Its sum over a full residue bank is zero; absolute excursions occur in positive/negative pairs.

Proof: F from 2263 is periodic and odd, because its derivative is even (the good indicator minus mean) and F(0)=0. All core endpoints are on Q-grid; therefore J(Q−r)=−J(r) in the endpoint formula. The two self-opposite residues 0 and Q/2 when even have J=0. This is an exact weighted sum law; unweighted mass errors need not cancel.

## Explicit strict dip at every core
For any existing speed v∈K, adjoining v changes nothing, so J(v)=v(1−β)L0>0. The reflected speed r=Q−v is a genuinely new stranger (q≥3, hence Q−v≥2 max K). Therefore
 L(K∪{Q−v}) = βL0 − [v/(Q−v)] (1−β)L0 < βL0.
Adding any positive multiple of Q to Q−v gives an arbitrarily large stranger with the same strict *negative* correction, scaled by reciprocal r. Adding Q to v produces the opposite positive correction. These recipes work in every core, not only a 7-adic multiple-of-14 AP or a special resonance. If K is primitive, the expanded sets remain primitive.

Thus the decoupled limit cannot itself be the minimum over all allowable single-stranger speeds, for any positive core, regardless of how large a lower cutoff is imposed. The finite-residue minimization from 2263 attains its infimum at a finite height; in particular the maximum core speed V gives a witnessed dip of (1−β)L0 V/(Q−V). There is no claim this is the deepest dip. This also locates an exact obstruction to treating all sufficiently large strangers as *exactly independent*.

This is a one-core arithmetic result. It does not establish uniform positive mass for all moving cores, nor rule out exact zero for some finite stranger. The source's global positivity problem remains open.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/ef0902e76fbb17c8f69ec50860c3c19a145bf229 — opus-2026-04-04-S3: session close — deep IE, antiferromagnetic H(t), degree cap explained
- https://github.com/eliottcassidy2000/math/commit/24ec9fd1f5baa312faefd39410082a70738489d6 — boxeph-2026-07-09-S6: FULL GREEN LRCAliasingBound.lean kernel-pure (THM-665 core: grid_char_sum + grid_aliasing + aliasing_tail_bound, sharp 1/12 via Basel); 11 draft errors fixed 
- https://github.com/eliottcassidy2000/math/commit/b79103787136034dffa72e9c9fccd451312ea5df — mac-mini-2026-07-02-S17: restore corpus GREEN (comment out dangling LRCTopRatioPeel22 import, kps-S18 race) + reflection (the-drift-belongs-inside-the-integral) + SESSION-LOG; Join
The antiferromagnetic IE sign ledger emphasizes paired signed defects, finite-grid aliasing supplies the modulus period, and drift-inside-integral keeps the exact endpoint factor rather than approximating away a systematic resonance.
