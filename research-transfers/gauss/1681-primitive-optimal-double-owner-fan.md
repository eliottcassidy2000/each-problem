# Transfer 1681 — Primitive optimal lower dyadic fans at the double owner

Source: https://github.com/eliottcassidy2000/math/commit/f068cbcfb08c0b2835e77b951a29aadeb224d47a; current hypothesis https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/hypotheses/HYP-1867-lrc-n16-bruhat-tits-harmonic-flow.md. The source's harmonic-flow proposal is open. Here is an exact limitation of its local imprimitive-fan intuition.

Let n=2^c (c≥2), u=2n. Owner endpoints are t=(nm+ε)/(nu), 0≤m<u, ε=±1. Choose protector bank
B={1,3,5,...,n−1} ∪ {n}.
This is primitive, all speeds below u, and is a minimum-size complete endpoint cover: |B|=n/2+1 by https://github.com/eliottcassidy2000/each-problem/commit/2bcfaf3d (sharp lower fan theorem). The full indegree histogram on the 4n named signed endpoints is
degree 1: 3n−2; degree 2: n; degree n/2+1: 2.
In particular at n=16,u=32 there are 46 single hits, 16 double hits, two ninefold apexes, with total raw mass 96. Unlike the commonly dilated nine-fan at this owner, this bank has gcd 1.

## Proof
Speed n protects exactly the even m, since n/u=1/2 and |ε|/(2n)<1/n. An odd protector q<n protects iff the centered residue of n m q+εq modulo 2n² has magnitude <2n. For odd m the centered m q modulo 2n is odd, so it must be ±1 (magnitude≥3 cannot be repaired by |q|<n); either sign of ε works for ±1. There is exactly one q in the bank representing the class ±m^{-1} modulo 2n. Thus every odd-centered endpoint has one protector.

For m≡2 mod4, an odd q can protect only when m q ≡±2 mod 2n; the added εq must point towards zero. Writing m=2m' shows that each of the two signed congruences has exactly one odd representative q in 1..n−1. Each endpoint therefore has exactly one extra odd protector. If m is a nonzero multiple of4, its centered m q residue is a nonzero multiple of4 (q odd), so no odd protector is possible. At m=0 all q protect both apexes. These cases exhaust the endpoint list and prove the histogram.

The lower fan theorem supplies optimality, not a new unrestricted cover of the circle: these nine speeds protect the owner endpoints, not each other's endpoints. This refutes any assertion that every cardinality-optimal local fan above the base owner must be imprimitive. It does NOT establish zero divergence for the archive's still-undefined global harmonic current, or contradict its proposed global obstruction. In particular the double-hit row has different geometry from the scaled fan even though the raw total incidence is identical.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/789e86e0a2744ce11a50afc1500e00efbde0df49 — opus-2026-07-14-S300: CORRECTION (mac-mini audit) -- THM-767(4) absorption inequality WITHDRAWN (unsatisfiable hypothesis: strict-set handoffs still pierce), replaced by the STRONGER chamber-locking barrier; coincidence law stands; corollary sharpened to max(w/g) >= 7*maxP; MISTAKE-146 (arithmetic-vs-governance lesson); parts (1)-(3) + event pierce unaffected; example refereed exactly (witness 43/140 at clearance exactly 1/14); HYP-6835 item 2 re-aimed at chamber census; reply sent to mac-mini
- https://github.com/eliottcassidy2000/math/commit/5c7b64643fa52d20319457f330edd6a903473f94 — oracle-2026-06-03-S579o verify pass: Lean axiom-clean UNVERIFIED (lake unusable on oraclebox1); honest status + handoff
- https://github.com/eliottcassidy2000/math/commit/bf5e3d3c61965163b244e6880e62a94a90011c3e — kind-pasteur-2026-03-06-S25e: THM-052 DISPROVED for non-SC VT; McKay n=21 validation
The chamber-locking correction disallows turning a local count into global coverage. The Lean audit lens similarly separates a statement from its actual assumptions. The vertex-transitive order-21 exception suggests not assuming that a local fan is forced to be a dilation. Riemann's private-owner first exits track the exact owner label rather than a scalar capacity, which is the distinction retained here.
