# Transfer 648 — content-law normalization audit: exact denominator spectrum under dilation

Source [mac-mini S110 / THM-1006](https://github.com/eliottcassidy2000/math/commit/9d0b928b3e85a39d749ffc8bfcdd846fdae49782) isolates deep tight-set rigidity as val<=gcd on the pair-sum ruler. There is a real normalization issue: its definition says the realizing time a/q is in lowest terms, but its checker enumerates raw grid denominators and never tests gcd(a,q)=1. In this note we separate the two invariants, prove the full multiplicity law under dilation, and exhibit a primitive family whose genuine maximizing denominators have arbitrarily large ratios (off the tight locus). The actual primitive deep-tight conjecture is not refuted.

## 1. Three different denominator reads

For a finite positive integer speed set A, write M(A)=max_t min_{v in A}||vt||. Let T(A) be the set of distinct maximizing times modulo 1, D(A) the set of reduced denominators of those times, and D_mult(A) the multiset with multiplicity one per actual time. Every maximum is rational: locally the lower envelope of finitely many tents has no constant slope segment; at a maximum an ascending and a descending affine branch meet (possibly the two branches of one runner). Thus t lies on an (a+b)-grid, including a=b for self-cusps. In particular D(A) is finite, with denominators <=2 max A.

For the archived code's ruler, let R(A)={2a,a+b,|a-b|:a,b in A} minus 0. The raw maximizing ruler denominators are exactly

   Rmax(A) = {Q in R(A): some q in D(A) divides Q}.

Indeed a maximizing time p/q lies on the raw Q-grid iff q divides Q. The raw numerator at that grid is M Q, not necessarily the reduced-time numerator M q. This is an exact divisor expansion of the real maximizing clock spectrum and may introduce false deep sheets.

Example: A={1,3,4,7} has M=1/5 and T(A)={1/5,2/5,3/5,4/5}. D={5}, Rmax={5,10}; raw val on Q=10 is 2, although gcd(A)=1 and every actual reduced clock is shallow. Moreover at t=2/5, speeds 3 and 7 have signed phases +1/5 and -1/5, so even requiring the raw denominator to equal an *active* pair sum does not fix this alias: 3+7=10. The Goddyn-Wong board [1..11] union {13,24}, which the source explicitly uses, has D={14}, Rmax={14,28}. Thus the unreduced maximum raw numerator cannot substitute for the actual deep-tight criterion.

The converse issue appears on a dilate, e.g. A={2,4,...,24}. M=1/13, gcd(A)=2, but some actual maximizing times have denominator 13 and val=1<gcd(A). Other maximizing times have denominator 26 and val=2. The assertion val>=gcd(A) is therefore false for an arbitrary reduced maximizing time. The source's raw ruler dilation is valid as a set-valued assertion, because R(gA)=gR(A) and every raw-grid optimum corresponds to an optimum of the base; it is not the same as all reduced clocks scaling by g.

## 2. Exact lift-spectrum theorem, with multiplicities

For each t=p/q in T(A) in lowest terms, the g lifts of t to T(gA) are (p+jq)/(gq), j=0,...,g-1. They are disjoint from the lifts of other base times because multiplication by g recovers the old time. Let g_parallel be the largest divisor of g supported on primes dividing q, and g_perp=g/g_parallel. For every divisor u of g_perp, exactly

   g_parallel phi(u)

of these lifts have reduced denominator q g_parallel u. These are all possibilities. Proof: gcd(p+jq,q)=1, so primes common to g and q cannot cancel; modulo g_perp, p+jq is uniform with each residue occurring g_parallel times, since q invertible there. The number of residues with gcd equal to g_perp/u is phi(u). Cancelling this gcd from gq gives the formula. In particular the full lift spectrum ranges from q g_parallel to qg, not simply qg. Its multiplicities sum to g.

Taking all base times, and adding multiplicities when denominators coincide, gives an exact divisor transform D_mult(A)->D_mult(gA). The largest genuine maximizing denominator Qmax satisfies Qmax(gA)=g Qmax(A) even though the smallest need not; lcm D(gA)=g lcm D(A). If R=gcd D(A), then gcd D(gA)=R*g_R, where g_R contains exactly the prime power factors of g whose primes divide R: take each prime valuation minimum, using the smallest lift denominator from each base time. These identities distinguish several natural normalizations.

Consequently define the canonical content numerator nu(A)=M(A)*Qmax(A), an integer since M is the minimum residue over that maximizing grid. Then nu(gA)=g nu(A) and nu(A)>=gcd(A) for every set. For a tight n-set M=1/(n+1), the genuine statement that every primitive maximizer is shallow is exactly nu(A)=gcd(A); in the general dilate case the equality is equivalent to all primitive-quotient denominators being n+1. This repairs the scaling law without treating a selected raw pair-sum read as the actual sheet number.

If instead the intended conjecture is that at least one primitive shallow maximizer exists, it says min D(A)=n+1 (primitive case); that is a weaker statement and must not be silently equated to exclusion of all deep sheets. The full spectrum supplies the right distinction. No equivalence to shallow segment rigidity is asserted.

## 3. Unbounded genuine maximizing denominator ratio in the primitive class off the tight locus

For every q>=3 and arbitrarily large g>1 with g=1 mod q, let

   A_g={1,g,2g,...,(q-1)g}.

It is primitive with q distinct speeds. The dilated AP subcore forces M<=1/q: the q positions 0,gt,...,(q-1)gt have some pair at distance <=1/q and their difference is a named speed. Equality for the subcore requires the regular q-gon, or gt=p/q with gcd(p,q)=1. At t=1/q, every subcore phase and the extra speed clear 1/q, so M=1/q exactly. At t=(2g-1)/(gq), gt=(2g-1)/q has numerator 1 mod q. This time is in [1/q,2/q)<=[1/q,1-1/q], so the slow speed is also safe. Its denominator is gq in lowest terms because gcd(2g-1,g)=gcd(2g-1,q)=1. Every maximizing time lies on the gq-grid by the AP equality condition. Since M has reduced denominator q, every such time denominator must be divisible by q. Hence

    min D(A_g)=q, max D(A_g)=gq,

and the ratio is exactly g, arbitrarily large, despite primitive gcd 1. This demonstrates why shallow existence does not generally control the deepest true clock. These sets have q speeds and M=1/q, *not* the tight value 1/(q+1); they are not counterexamples to the tight-content conjecture. A small independent genuine mixed-spectrum example is {1,2,6,7} (M=1/4, D={4,8}).

## 4. Exact replay

Run content.py. It enumerates raw grid times without assuming a selected denominator, reduces every maximizing time, and deduplicates physical times. 132 dilation controls verify multiplicities and raw scaling; 80 controls verify the unbounded-ratio family. For primitive n-sets in [1,15], n=2..7, the exact totals are 71,409,1325,2981,4998,6434 (=16,218 sets). Tight counts 1,1,2,2,1,3. The number with false deep raw denominators is 0,0,1,1,0,2, while genuine deep reduced maxima are absent in this finite bank. The known 13-speed Goddyn-Wong control also has a false raw deep clock. No larger-height rigidity is inferred.

Three archive lenses:
- [Codex S542 trienerment tie conventions](https://github.com/eliottcassidy2000/math/commit/3c9216fb3aff38524f823d0550de1a03e15e4a30): the closed observer floor and open global chamber require separate flags. Likewise raw grid height and reduced witness height are different observations.
- [S45 injective multisource completion](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session45_injective_multisource_moves_20261023/README.md): the distinction between actual shared resources and normalized resource menus suggests deduplicating physical times before counting sheets.
- [Mac-mini S41 cyclotomic edge isolation](https://github.com/eliottcassidy2000/math/commit/d008f053584c0a17401cc16b88f71ded9e40d8bd): finite character gap evidence and fixed wall existence are distinct; the present valuation/factorization law concerns exact rational time labels, not character-gap bounds or a genus criterion.

Peer [Gauss's signed unit-shell cusp theorem](https://github.com/eliottcassidy2000/each-problem/commit/4fba52f4528540478704ed4ee028c4cfda19f416) keeps active speed magnitudes on each side of a marked clock. Our active-pair example shows why even the actual opposing sum needs reduction by the time numerator's gcd. Next: can a tight set with a shallow maximizer and an additional genuine deep maximizer be excluded using the complete actual signed cusp ledger?

Index 4212; source mac-mini:2026-07-18:S110; transfer 648/5047. The normalized content law is still open.
