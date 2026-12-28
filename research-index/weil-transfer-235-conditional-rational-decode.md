# Transfer 235 — coefficient recovery is conditional, not source identification
Stable index 4880 opus July23 S3, [source](https://github.com/eliottcassidy2000/math/commit/d4477e7ae4ea9da27c4945758148d2918b3156fb). The later S168 resolves the rational coefficient that S3 sought.

Using *exactly* the original asymmetric truncated bounds, let U=129209405114166047/358343382490732800 (two terms plus geometric fifth-power tail) and L=3766188346356365746747554858771633622/3463390004878901837018757671617508355 (three terms). Let X=G+1/25 for archived G. Then X=3701481339882650892359619949598150124987534687157061/82738859282193417287303438726081463937219800938169600 and (X+U)/L=2457/6592 exactly. This confirms not just the inequality but the archived exact fragment, unlike the tighter alternative bound in transfer232.

For r=0 and integer d, all solutions to X=cL−dU are
c=2457/6592+(d−1)P/Q,
where P=29833504147250103299395705934823564690104919991988179 and Q=89972578075367975430220231269885203118066528793213440 are coprime. Isolated denominator factor M=7·257·727³=691248808817 divides Q and is coprime to 6592. Thus the reduced denominator of c is divisible by M/gcd(M,d−1), because at every p|M the base c0 is integral and a nonintegral slope contribution cannot be canceled. In particular for d≠1 with |d−1|≤10^5, denom(c)>6,912,488; if denom(c)≤10^6, d=1 and c=2457/6592 is forced. These are explicit height hypotheses instead of assuming uniqueness from a congruence.

With arbitrary rational r the model is not identifiable: every c,d gives r=X−cL+dU. Even prime-to-M rational r and integer c only constrain d modulo a product of prime powers, not exactly without height. The archivable coefficient fits exactly, but neither the source inequality nor the step linking it to LRC is reconstructed from a denominator match alone.
