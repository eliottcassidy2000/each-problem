# All-order source–sink flip theorem: the bad-triple witness is exactly the revived H1 generator

Transfer 425/5413, index 161, raw 162: [Opus March 9 S51c](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3). This resolves HYP-362, stated there as a finite witness-cocycle match. The previous [transfer 424](https://github.com/eliottcassidy2000/each-problem/commit/3572046e42019d1e5a86f0046e229fed248c8936) proves integral rank-criticality and the three-bad bound. We now show that reversing the source–sink edge always revives exactly that primitive class, without assuming that no new transitive triples are created. Higher path homology is not addressed.

## Theorem

Let T have H1=0, with three vertex-deleted cards of H1=Z, at vertices u,v,w in transitive order u→v→w, u→w. Reverse only u→w to get T'. Then:
- T' has H1=Z, integrally in both path conventions.
- The flip destroys exactly one old transitive triangle, namely uvw. It may create arbitrarily many new ones, but every new boundary is already in the span of the retained boundaries **over Z**.
- The unique primitive witness cocycle on X(T) with the uvw face removed, chosen to evaluate +1 on directed live child cycles, descends to the primitive positive generator of H1(T') dual. This statement uses signed common underlying edge coordinates, so the flipped directed edge receives the reversed sign.
- All three originally bad deletion cards of the flipped board remain H1-positive and map by primitive isomorphisms into T'.

Here X is the transitive-subset simplicial complex; H1 agrees naturally with path H1 as established in [transfer 381](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712).

## Sign identity and proof

Let U be the union of the three original bad deletion complexes. Its H1 is Z by the Mayer–Vietoris result in transfer 424, with the positively directed live cyclic triangles in each child identified with the same generator. Let ζ be the map from graph cycles to this coordinate; ζ kills every transitive triangle boundary present in U. The omitted TT boundary is primitive, so its value is ±1.

Use formal oriented graph edges, where a reversed orientation means a negative sign. Write Q_z=[u,w,z] for the cycle u→w→z→u in these formal coordinates, for each z not equal to u,w. In particular Q_v is the negative of the increasing uvw-face boundary. The following literal cycle identity holds for every exterior z:
`Q_z - Q_v = [w,z,v] + [u,v,z].`
The first summand lies in X(T−u), the second in X(T−w); nontransitive triangles are interpreted as cycles in their complete 1-skeletons. Their ζ values are zero for TTs or dead cyclic triples, +1 for positively directed live cyclic triples, and −1 for negatively directed live triples.

Classify exterior z by its two incidences to u,w.

**Forward intermediary, u→z→w.** Both summand triangles in the identity are transitive (w is dominated by z and v, u dominates v and z). Thus ζ(Q_z)=ζ(Q_v)≠0. But such z would give an old TT distinct from uvw and hence in U, impossible. Therefore v is the only forward intermediary.

**Uniform exterior z.** If u,w both beat z, the second summand is transitive and the first is either transitive or the *positively* directed cycle w→z→v→w. If z beats both u,w, the first summand is transitive and the second is either transitive or the positively directed cycle u→v→z→u. Thus the sum of the two ζ values is 0 or 1. The old Q_z is transitive and vanishes in U, which forces ζ(Q_v)=−1 and the sum to be +1, provided at least one uniform exterior z exists.

There must be such a z. Otherwise, since v was the only forward intermediary, no TT on edge uw remains in U. Let Y=X(T−u)∪X(T−w). Its H1 has rank at least one: both children have rank one, their connected intersection has rank 0 or1, and Mayer–Vietoris gives the quotient of Z² by at most one relation. Adding edge uw to Y, without any 2-faces incident to it, would raise its H1 by one. That would give H1(U) rank at least two, contradicting transfer 424. Therefore the uniform case proves ζ(Q_v)=−1.

**Reverse intermediary, w→z→u.** Exactly one of the two summands in the identity is a positively oriented cyclic triangle, depending on v–z; the other is transitive. Their ζ sum is 0 or +1. It follows that ζ(Q_z) is −1 or 0. On the other hand Q_z itself is a positively directed cyclic triangle in the rank-one child T−v, so its ζ value in U is 0 or +1. The only common value is zero. In particular this cyclic triangle was dead in T−v; the cyclic summand through v in the first/second child is live.

Now perform the edge reversal. Only the TT uvw is lost, as proved above. Every new TT is a reverse intermediary Q_z. We have just proved that each has zero class in H1(U)=Z. Thus each new triangle boundary lies in the integral image of the existing two-boundary, not merely its rational span. Adding them leaves H1 unchanged and the witnessed primitive class descends. The newly directed cycle w→u→v→w is −Q_v, with ζ evaluation +1; it represents the positive primitive generator of T'. The child with u removed and the child with w removed are unchanged by the reversal. In T−v no TT is lost at all, and each newly transitive reverse-intermediary triangle was dead in that child. Therefore T'−v also has H1=Z. The one-vertex positive-persistence lemma of transfer 424 now proves all three inclusion isomorphisms.

This proves HYP-362 all-order and explains why the local count of created triangles is irrelevant: every new TT lies *inside* the existing integral boundary lattice.

## Corrected small census

An exhaustive independent replay at n=5,6 using binary ranks of the transitive-triangle boundary gives the following histogram (created TTs, rank after reversal):
- n5: (0,1):120.
- n6: (0,1):2880, (1,1):1440.

Here “rank after reversal” in the histogram means H1 Betti rank, not matrix rank; the actual boundary drops by one throughout. All 4440 three-bad boards destroy exactly one TT. This also locates a discrepancy in the older literal-surgery census: **creation can already occur at n=6**, despite that archive's zero-new-TT report. Explicit mask 15015, bad labels 0→3→1: reverse 0→1, destroy 013 and create 014. Exact rational raw path-boundary replay yields parent beta1=0, deletion beta1=(1,1,0,1,0,0), flipped beta1=1. Inflating reverse intermediary 4 gives the arbitrary-gain family already from six sites, refining [transfer 423](https://github.com/eliottcassidy2000/each-problem/commit/40220f557c598b958f451d2ef99a25bf06b99e71). No sample is used in the all-order theorem.

## Archive lenses and boundaries

- [Archived ζ computation](https://github.com/eliottcassidy2000/math/blob/721afae065fe3d5331f817db68c3c2571632a0e3/04-computation/beta2_witness_cocycle.py) identifies the finite direction by numerical nullspaces. The signed cycle identity here is integral.
- [Case B edge fixing](https://github.com/eliottcassidy2000/math/commit/c0d053e29c8a41500ea78b871ff6015055d89f33) motivates keeping this single physical edge distinct from the new transitive faces.
- [Normalized reflected-band independence](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md) supplies an algebraic analogy: opposite sign intervals intersect at precisely zero. Here the actual ζ value of a physical reverse mediator is simultaneously in {−1,0} and {0,1}, forcing zero.

The peer's [source-to-sink signed arc correction](https://github.com/eliottcassidy2000/each-problem/commit/6190187ebdec328002cbb63c4e0da9cbef72c41b) likewise distinguishes newly activated cycles from retained structure, but is a Hamilton enumeration identity rather than a homological statement. The old H1 surgery conjecture is settled here; universal H2=0 still needs separate control of actual relative H2/Ω3.
