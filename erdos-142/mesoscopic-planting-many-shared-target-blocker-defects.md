# Erdős #142: a growing bank of matching defects in a vanishing interval extension

The [previous planting result](https://github.com/eliottcassidy2000/each-problem/commit/46f7b58e23bc77904b4f459cc374dc2fe78dd12d) preserved one fixed pair obstruction, using a window substantially longer than the old maximum size R. A count over a named endpoint interval removes that restriction. Moreover, a growing number of different target pairs can share the same first target, with literal isolated C9 and C13 components for every pair.

## The buffered narrow-window estimate

Let A⊂[0,N) be any maximum 3-AP-free set of size R. Let 1≤H≤N and let Q⊂[1,D] be a prescribed 3-AP-free set of size K, with D≤cH for any fixed c. Fix nonnegative `b<min Q`. Scan x over H consecutive integers starting at N+2D+b+1, and put W=x−Q. The ambient length is x−b. Keep K new sites and remove only old sites.

The buffer eliminates every AP containing two new sites and an old site: the third point completing two new points is at least min W−D≥N. An AP with one new point q'=x−q and two old points a<u must have q'=2u−a, since q' is right of every old point. For each fixed q and a, as x scans the H values the possible u=(x−q+a)/2 are in an interval of at most H integer sites (and integral only at the appropriate parity). That interval contains at most r₃(H) old points. Thus the sum over the H translations of the number of offending progressions is at most K R r₃(H), not K R². Delete one old site per progression; for all but ηH translates there are at most K R r₃(H)/(ηH) deletions.

If an exterior pair is x,x+d with 0<d≤b, the blocker neighbors of any q in the planted set have offsets at most 2D+b, whereas all surviving old sites have offset greater than 2D+b. Thus the planting also isolates every internal blocker component from the old part, without additional deletions. The relative cardinality deficit against the maximum at the scanned ambient length is at most

    (K/η) r₃(H)/H + O_c(r₃(H)/R).

The second term uses interval subadditivity and counts the change in ambient length. When H→∞ and H=o(N), r₃(H)/R→0 by the same literal no-carry product used in the previous note. For fixed K the window may grow arbitrarily slowly; for growing K it suffices that K r₃(H)/H→0. This estimate is progression-specific (the moving completion has step 1 after the parity split), and is uniform in the chosen parent.

## Many isolated defects with a shared named target

Use the [22-site seed at separation 32](https://github.com/eliottcassidy2000/each-problem/commit/2d8c738ff6e8cd16ffcec527f899027261c2a466), with Q₀⊂[36,1952] and exact components C9⊔C13. Take an integer S and a 3-AP-free set T⊂[S,(1+ε)S], where ε=1/(16·1952). Form Q as the union of s Q₀ for s∈T. Each q∈Q₀ specifies its own disjoint narrow band q[S,(1+ε)S].

If an equation q₁s₁+q₃s₃=2q₂s₂ holds, dividing by S shows that |q₁+q₃−2q₂|≤4·1952 ε<1. The integer coefficient is zero, so Q₀ being 3-AP-free forces q₁=q₂=q₃. Then T being 3-AP-free forces all s equal. Therefore Q is 3-AP-free.

For each s∈T separately use the target pair x,x+32s. The common buffer parameter b=max_{s∈T}32s is strictly less than min Q. An edge incident with s Q₀ to a different band/scale would have to satisfy q't=2qs+e·32s or q's=2qt+e·32s (e=0 or 1). Division by S and the same width estimate (maximum error (3·1952+32)ε<1) first force the integer base equality q'=2q+32e. In either equation the remaining equality forces t=s, so no edge leaves this replica. The edges inside it are exactly the two original cycles. The external target bank itself is 3-AP-free: x+32T is AP-free, and with x included any nonconstant progression using x would require two scales in ratio 2, excluded by the narrow range.

Choose S comparable to H/(4·1952), so all offsets fit in H. Choose |T| tending to infinity but at most both r₃(floor(εS)) and a quantity o(H/r₃(H)); both ceilings tend to infinity. Then K=22|T|, and η=sqrt(K r₃(H)/H) tends to zero. In particular H=R is permitted (R/N→0). At most an o(1) fraction of translations fail the deletion budget, and each remaining translation gives a relative near-extremizer whose growing bank of pairs has cover-minus-matching at least two for **each** pair, in the literal graph on the old sites. An exact replay with S=1,000,000 and T=S+{0,1,3,4,9,10,12,13} checks the 176-site AP-free board and all eight isolated pairs of cycles.

This does not assert simultaneous repair cost for inserting all targets, occurrence in an exact maximum, or a lower bound on cheap exterior sets. The actual signed expectations in [dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) remain open.

## Historical lenses

- [Anti-correlated runner poke-out](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13646-L13654): global volume need not control named contacts. Here short-interval occupancy, not the total count of old pairs, pays for planting.
- [Dominant/compressed value cutoff](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28455-L28465): distinguish which regimes can contain a collision. The narrow scale separates integer base relations from lower-order scale defects.
- [Hadwiger needle's lattice escape](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55521-L55529) motivates retaining named contacts at a junction. Here the integral base equation prevents any cross-copy blocker edge from emerging; no geometric coloring claim is used.
