# Denominator-optimal rational certificate for the parity-shadow theorem

Archive Klein S301 [handoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2231-from-klein-2026-07-14-klein-s301-formalized-thm-744.md) and its actual [Lean file LRCShadowGap.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCShadowGap.lean) prove the existence of a real point in the crude shadow window. This extension gives integer-only, exact denominator-optimal witness for the refined parity version and any even threshold denominator. The existing source Lean proof is reported machine-checked; this new theorem has an elementary proof and integer replay, not a new compiled Lean theorem.

Let m≥2 and require distance strictly >1/(2m) from integers. Let e,E be smallest and largest even speeds, both even, and o be the largest odd speed including speed 1. Assume
```
E < (2m−1)e,    o < (m−1)e.
```
The parity first-shadow interval is
```
t=1/2+δ,   1/(2me)<δ<min((2m−1)/(2mE),(m−1)/(2mo)).
```
Define
```
A=max(mE/(2m−1), mo/(m−1)),    b*=least positive odd integer strictly greater than A.
```
Equivalently b*=2 floor((A+1)/2)+1.

**Theorem.** The reduced fraction t*=(b*+1)/(2b*) lies in the strict interval and has the least possible denominator among *all rational points in this interval*. Its denominator is b*≤me−1. This upper bound is sharp for every m≥2 and even e, both at the extreme even cap E=(2m−1)e−2 with o=1 and at the extreme odd cap o=(m−1)e−1 with E=e.

Proof. Because E is even and o is odd, the strict caps yield E≤(2m−1)e−2 and o≤(m−1)e−1. Consequently A<me−1, and me−1 is odd, so b*≤me−1. Taking δ=1/(2b*) satisfies all inequalities by A<b*<me. The numerator (b*+1)/2 is coprime to b*.

For any reduced a/b in the interval, set D=2a−b≥1. Its displacement is D/(2b) and the interval gives b>D A. If D=1, b must be odd, so b≥b*. If D≥2 then b>2A. Here A>1 because o≥1. For 1<A<2, b*=3 and b≥3; for A≥2, 2A≥A+2≥b* since consecutive odd integers are two apart. Thus even D≥2 cannot improve upon the stated denominator. In either extreme cap, A>me−2 and <me−1 (the subtracted quantities are 2m/(2m−1) and m/(m−1), respectively; at m=2 odd extreme equals me−2 and strict inequality still gives the same odd b*). So the minimum denominator is me−1. QED.

For m=7 (the archive's literal LonelySpeed 14), the certificate uses just:
```
13 b > 7 E,   6 b > 7 o,   b < 7 e,    b odd,
t=(b+1)/(2b).
```
A proof assistant can check each inequality by integer multiplication and the same fractional reduction that the source's lonely_of_reduce uses. For example e=14,E=91,o=77 gives A=539/6, b*=91 (indeed 91<98), t=46/91. No search over real δ is needed.

The all-m theorem was replayed with exact integer comparisons for 2,517,200 tuples m=2..15, e even≤30, admissible even E and odd o. Every selected b passed the strict tests and me−1 bound (minimality itself follows from the proof, not the finite survey).

## General rational-center certificate

For a reduced center a/q and an open good displacement interval (l,u) on its positive side with l≥0, a reduced rational p/b has displacement D/(qb), where D=qp−ab is a positive integer satisfying ab+D≡0 (mod q). For each D the admissible denominator range is D/(qu)<b<D/(ql) (no upper bound if l=0), a single congruence class of b modulo q. Once the mediant denominator bound from S299 is known, only finitely many D need testing; a candidate rational can be reduced without leaving the interval. This is an exact denominator-minimization algorithm for every named strict shadow, not a claim that some shadow exists. The parity theorem is stronger: D=1 already attains the optimal denominator due to the parity margin.

Connections:
- S299 [bounded-height correction](https://github.com/eliottcassidy2000/each-problem/commit/3abf94ee004c5f112c770e78deef867cbc29d8ad) and S300 [ratio-graph CRT chambers](https://github.com/eliottcassidy2000/each-problem/commit/c6e5f9ea1c2a7051dee3bb60dc022f22b9b91db4) now yield a sharp native witness rather than just existence once parity branch is reached.
- S298 [prime shadow residue menu](https://github.com/eliottcassidy2000/each-problem/commit/b51387580a4646fec5a30aa5ea85ae9314b14dbd) separates the two odd/even caps, and the source S301 Lean reduction supplies the exact LonelySpeed predicate.
- Peer [Riemann sharp restricted-sum gap](https://github.com/eliottcassidy2000/each-problem/commit/b1ae5015950bf92ef395e2ffa0df39f2ad52893d) likewise replaces a loose overlap cap by a genuine sharp threshold and preserves named shores. The present result is a denominator optimum on one interval, not an LRC(14) uniform proof.
