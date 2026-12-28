# Transfer 2644 — Boolean divisibility scheduler for all 38 stored residual packets

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46476 (S197/HYP-3033). The archive joined topology plus unit-scale to remove route mixing in the 38 positive packets of 15 coarse ET/unit fibers. Here a simpler exact direct-witness rule handles all those packets and extends to all AP puncture charts.

For an arbitrary finite speed set V at threshold1/N, a reduced q-grid with 2<=q<=N is closed-good at unit time p/q iff no speed is divisible by q. If q<N the same is a strict witness. Proof: all nonzero residues have unsigned distance>=1/q, while a divisible speed gives zero. The condition is independent of which unit numerator is chosen within this small-denominator band.

Specialize to AP(N−1) with deleted set D and added speeds A genuinely outside the old interval. A direct strict witness with denominator q<N exists iff
  q∈D, every multiple jq<=N−1 is also in D, and q divides no added speed.
The first condition follows because otherwise speed q remains. The other two exclude every speed divisible by q. For a single deleted d>(N−1)/2 the predicate collapses to d∤w. For any multiple puncture deck it is an exact Boolean divisibility scheduler, requiring no maximin, topology or route labels as inputs. Failure only means this direct small-denominator route is unavailable, not that the full row is covered or that its alternative proof has been found.

## Stored-ledger validation (no recomputation of exact M)
Parsed the actual S194 result `05-knowledge/results/lrc14_status_topology_gate_codex_s194.out` at the pinned archive revision. The 38 residual packets consist of 37 single swaps with removed d∈{8,9,10,11,12,13}, and one two-swap drop10,13 add14,27. Every one of the 23 Q-WITNESS rows satisfies the Boolean test and every one of the 15 COVERING-MOMENT rows fails it, zero mixed decisions. The double-swap has both q10 and q13 valid. The validation consumes only original speed edit labels and the archived route labels as check outputs, not as features.

Compact single-swap list, d : (w, direct flag):
[["11","99",0],["11","15",1],["11","155",1],["11","71",1],["13","143",0],["13","115",1],["13","31",1],["13","59",1],["10","180",0],["10","152",1],["10","26",1],["11","154",0],["11","70",1],["11","98",1],["8","152",0],["8","180",1],["8","26",1],["9","99",0],["9","15",1],["9","155",1],["12","96",0],["11","123",1],["11","121",0],["11","163",1],["13","156",0],["13","100",1],["12","180",0],["13","27",1],["13","117",0],["13","61",1],["13","104",0],["13","76",1],["8","56",0],["8","140",1],["8","24",0],["8","150",1],["10","70",0],["10+13","14+27",1]]
This is a cheaper exact route tooth for this residual bank than the topology+unit joined signature. It proves the *small-denominator availability* predicate in any AP edit family, but route names involving petal/K33/transfer or the actual strict-opening statement need their other certificates.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/5b5477bb5b72b7f4a083d784d6b6782fb1fae10e — vertex pair-sector sharpening: expose individual contacts
- https://github.com/eliottcassidy2000/math/commit/ef02267f6d2b8cb595ce40a8a274037073185e47 — prime-harmonics repair-depth law: lifting depth is a named condition
- https://github.com/eliottcassidy2000/math/commit/6d1f8d33c8da853abacd10f68801f95e301cd1d2 — finite enclosure wall: distinguish an exact small bank from its future complement

Peer parallel: Weil's affine three-black bank tests a named finite template without enumerating the full tiling cube. The direct-witness condition here is a modular zero test and thus eliminates unnecessary profile evaluation on 23 packets; it does not attempt to solve the remaining 15 covering branches.
