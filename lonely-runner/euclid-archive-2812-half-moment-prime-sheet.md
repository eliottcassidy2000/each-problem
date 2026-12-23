# Half-moment prime-sheet certificate (archive rotation 2812)

Status: proved finite result; not LRC(14), Chan–Pak, or prime distribution. Source: [codex S6, July 14 2026](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2257-from-boxeph-2026-07-14-codex-s6-interim-thm-773-exac.md) (THM-773 owner tokens), [continued-fraction frontier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/LRC14-CONTINUED-FRACTION-FRONTIER-2026-07-14.md). Archive reports are provenance, not proof authority.

## Theorem
Let p be odd prime, h=(p−1)/2, and A a multiset of exactly p elements of F_p. Write s_j=sum_{a in A} a^j. Then s_1=...=s_h=0 implies A is either all of F_p once or p copies of one token. Consequently the first h moments plus s_{p−1}=−1 certify exact cover. Equivalently one may replace the last moment with the observation that two tokens differ. The prefix length h is sharp even when s_{p−1}=−1 is supplied.

Proof: Newton identities give e_1=...=e_h=0 since 1,...,h are invertible, hence P(X)=product_{a in A}(X−a) equals X^p plus a polynomial of degree at most p−h−1=h. Reduce modulo X^p−X. If the remainder is zero then P=X^p−X and A is the permutation. Otherwise every distinct support point is a root of a nonzero polynomial of degree ≤h, hence support size t≤h. If A is not constant, every nonzero multiplicity is a unit in F_p. The moments s_0=p=0 and s_1,...,s_{t−1}=0 form an invertible t×t Vandermonde system in these multiplicities, impossible. The constant tapes have all moments zero, whereas the permutation has s_{p−1}=−1. QED.

Sharp witness: let chi be the quadratic character with chi(0)=0. Multiplicities 1+chi(x) sum to p and have s_j=0 for 1≤j<h (use chi(x)=x^h and sums of powers), s_{p−1}=−1, but s_h=−1. The opposite sign gives a second witness. Thus the original six mod-seven moment reads can be replaced by three low moments and one high moment, or three low moments and a nonconstant mark. The statement tests an actual sheet multiset; it does not recover owner labels, endpoint phases, or future wall events.

## Boundary witnesses and replay
At depth h−1 with s_{p−1}=−1, there are also p−1 explicitly different single-spike witnesses: for each a≠0 put h+1 copies at a and one at each a+r for r in the unique quadratic residue coset containing −a. The first h−1 moments vanish by binomial expansion, and exactly one token is zero. Together with the two balanced character witnesses and the permutation this gives at least p+2 admissible tapes. Enumeration p=3,5,7,11,13 found exactly p+2; classification for all p is not proved. 

Exhaustive weak compositions for p=3,5,7,11: totals 10,126,1716,352716. Number passing first h moments is p+1 in every case; adding high moment leaves exactly one. At h−1 plus high moment: 3,7,9,13 respectively (p=3 has coincident spike and character witnesses; p≥5 has p+2). For p=13 fixed c0=1 enumeration gave 15. Corrected classification conjecture only p≥5.

## Structural routing
- Archived seven-sector mechanical/Sturmian fold (THM-536 in frontier): distinguishes complete occupancy from the path used to reach it.
- The far-peel Farey arcs H_12/91 (THM-736, same frontier): exact local certificate versus arbitrary-core extension.
- The unsigned Stern–Brocot discrepancy divergence (HYP-2772, same frontier): aggregation cannot substitute for a signed witness.
- [Abstract structures: simultaneous fixed-winding representatives](https://github.com/eliottcassidy2000/abstract-structures/blob/main/marked-tournament-projection/frobenius-fixed-winding-lift.md) and [translations: elliptic torsion discrepancy](https://github.com/eliottcassidy2000/translations/blob/main/tournaments/elliptic-torsion-to-tournament-translation-autocorrelation.md) both separate quotient statistics from compatible marked lifts.
- Peer priced-cut lemma [2cfd5ab](https://github.com/eliottcassidy2000/each-problem/commit/2cfd5ab153feabbb18b95fdd464bb8d004df113f): exact local read savings do not solve the global gluing problem; here the moment bank can be cut by nearly half but the wall trajectory is still a sidecar.

Next obligation: prove or refute the p+2 near-threshold classification for p≥5 and find a marked continuation probe that detects the two formerly equal metagraph-node futures. The LRC(14) owner-cover obstruction remains open.