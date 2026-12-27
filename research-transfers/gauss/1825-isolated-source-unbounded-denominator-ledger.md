# Transfer 1825 — arbitrarily high isolated source denominators inside loose banks
Source: https://github.com/eliottcassidy2000/math/commit/6b7e58b5b8742b183cc6f26b30e80fa5944605e3 (Oracle S525). The archived "wall-only=>AP" conjecture has already been refuted by the tight penultimate and simultaneous replacements. We sharpen a distinct issue: an isolated safe time is not evidence the whole bank is tight or that the point lies on the n-gon scale.

**Exact isolated contact ledger.** For threshold1/n, n≥3, at a safe time t the binding velocities are those with fractional phase1/n (left blocker) or1−1/n (right blocker). The safe set has an isolated point at t iff both types are nonempty. If both are present, any sufficiently small left or right perturbation violates one binding speed. If only one type, all others have strict slack (finite bank), and perturbing toward its safe side gives a nonempty open safe segment. If no binders, all perturbations sufficiently small are safe. This is independent of runner-runner ties.

For an ordered pair v,w of distinct speeds to bind in the +/− orientation, it must satisfy
v t≡1/n, w t≡−1/n (mod1).
Let g=gcd(v,w), Q=(v+w)/g, P=v/g. Then there are exactly g candidate times modulo1 iff n|Q, and none otherwise. Indeed (v+w)t is integer; t=j/(gQ). Need Pj modQ=Q/n. Since gcd(P,Q)=1 there is exactly one residue j modQ when n|Q, which lifts to g choices mod gQ. This gives a finite exact contact list (both orders per pair). Filter by all remaining speeds. A point with L left binders and R right binders appears exactly LR times in the ordered-pair list; divide by LR or deduplicate to count isolated sources. The reduced denominator of any isolated witness is a multiple of n and divides v+w for each actual binding pair, but need not be n.

**High-denominator construction at EVERY n≥4:** for any integer d≥3, let q=nd and take speeds
```
d, (2n−1)d, and d+1+2q j for j=0,...,n−4.
```
There are exactly n−1 distinct positive speeds, primitive since gcd(d,d+1)=1. At t=1/q the first two velocities have phases 1/n and 1−1/n; every remaining phase is (d+1)/q strictly inside the band. Thus this is an isolated source of reduced denominator q, arbitrary height. Yet at t=1/(2d) both first speeds are at phase1/2, while all other speeds have phase1/2+1/(2d) (the extra multiples2qj contribute integral n j). Their distances are at least1/3>1/n, so this same bank is strictly loose, not tight. This construction works even when n is prime or an odd prime power; it is a purely physical collision of two threshold events, not a sampling artifact. It directly rules out interpreting every isolated compact wall as a global extremizer, a unit/n phase, or proof of the wall-only condition.

Replay: n4..18, 1≤v<w≤40, check integer residues at all j/(v+w) for both binding equality conditions, compare candidate count with formula. All11700 exact ordered-orientation pair cards agree. Separately n4..18,d3..40, all570 primitive constructed banks have exactly the stated opposite binders at 1/q (two at threshold and all others strict), and strict source at1/(2d), as the proof asserts.

No implication for how many *globally tight* banks exist, nor construction of a tight bank whose ONLY witness denominator exceeds n. The distinction matters for efforts to infer a prime-power cutoff from observed compact points. A theorem excluding all absent safe sets must still handle zero-measure empty cover without any contact. The contact ledger applies when there really is an isolated witness.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/48798772b327b30af893829947822d60b72b353c — opus-2026-07-15-S318: close-out -- THM-868 (E8 bridge + Landau corona + climb law + Feit-Thompson face) + HYP-6945 + results INDEX + session log
- https://github.com/eliottcassidy2000/math/commit/4b0a2cc1ca95fb7624a3a25ff74d8d33423fdd37 — kind-pasteur-2026-03-20-S10: session close — honest assessment complete
- https://github.com/eliottcassidy2000/math/commit/52bf123639ae9c6a9c58fce9c62a5ba9f07f3050 — opus-2026-03-05-S8: deep n=8 anomaly investigation — Paley connection, mu explosion, BlackSelf survey

Peer bridge: the physical Collatz endpoint ambiguity similarly distinguishes a locally certified contact from a global first-hit property; here the missing marker is whether the bank has OTHER open-safe components, not how many binds occur at a chosen point.
