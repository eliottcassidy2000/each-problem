# S361 transfer: batched prime-power endpoint peeling
**Proved sufficient condition, not unrestricted Lonely Runner.** Source [S361 Diophantine anti-Bohr boundary descent](https://github.com/eliottcassidy2000/math/commit/9986757ea20ca652656817fb7dbb16abf8eafc6f) proposed stripping endpoint constraints by structured quotient descent. Here is an explicit, order-independent local descent along prime-power digits.

Let V contain k distinct positive integer speeds, n=k+1≥4, v=max V. Seek a lonely witness on the + endpoint family t=(nm+1)/(nv), m mod v. For w∈V\{v}, let q_w=v/gcd(v,w)>1, a_w=w/gcd(v,w). Its forbidden predicate ||w t||<1/n depends only on m mod q_w, as w t=(a_w/q_w)(m+1/n). The slope a_w is a unit mod q_w.

## Batched peel
For a current bank S of unpeeled w, fix a prime p appearing in their q's. Let e be the largest valuation v_p(q_w), G the group attaining e, and e0 the largest valuation among the other constraints (zero if absent). Put L=p^(e−e0). If
    |G| ceil(2L/n) < L,
delete the entire group G. Repeat greedily. If the bank becomes empty, the original V has an actual lonely witness at an endpoint of the maximum speed.

Proof: Suppose an m avoids the remaining constraints. Hold all its prime-power coordinates other than p fixed, and its p-coordinate modulo p^e0 fixed. In its p^e digit block run through the L possible lifts. Every remaining constraint is unchanged. For any w in G, its w t mod 1 runs on a translated uniform L-grid: the difference between successive admissible residues mod q_w generates a subgroup of order L because a_w is coprime to q_w. An open arc of length 2/n contains at most ceil(2L/n) of these equally spaced sites (when the length is an integer number of grid steps, the strict endpoints exclude simultaneous extreme endpoints). The union of forbidden choices over G is strictly smaller than L. Choose a surviving lift, reconstruct m by CRT. Induct backwards through the peel sequence. This proves actual boundary safety for every speed including v. The one-constraint unique highest prime digit is a special case since ceil(2L/n)<L for L≥2,n≥4.

## The obstruction core is canonical

The rule remains available after any deletions of constraints not already peeled, provided at least one member of its original top group survives: its size only decreases, and e0 only decreases while e is unchanged. Along an integer multiple L'=rL, ceil(2L'/n)/L' ≤ ceil(2L/n)/L. Thus a formerly removable top group remains removable (or has disappeared). Two available group deletions can commute by deleting their surviving portions. Since each deletion strictly decreases the finite bank, induction yields a unique terminal unpeeled set independent of order. Any full protected endpoint bank therefore contains a nonempty canonical core; in it EVERY prime's top band obeys |G| ceil(2L/n) ≥ L. In particular every prime appearing in the core appears at its maximal exponent at least twice. This is not an equivalence: a nonempty core can admit many safe endpoints.

## Exact replay and limitations

Enumerate k-subsets of [1,M], choose their maximum v, apply the rule, compare to private-highest-digit-only peeling and enumerate m=0,...,v−1. The integer safety check for each w is min(r,nv−r)≥v, r=w(nm+1) mod nv. Below are complete counts (primitive restriction not needed).

| n,M | sets | single peel empty | batch peel empty | batch empty but no witness | nonempty core with witness |
|---|---:|---:|---:|---:|---:|
| 4,24 | 2024 | 952 | 952 | 0 | 1072 |
| 5,24 | 10626 | 1312 | 3396 | 0 | 7230 |
| 6,24 | 42504 | 800 | 7252 | 0 | 35170 |
| 7,18 | 18564 | 0 | 618 | 0 | 17826 |
| 8,16 | 11440 | 0 | 0 | 0 | 11170 |

The maximum-speed endpoint restriction itself can fail: V={1,2,3,5,6}, n=6, has no safe maximum-speed endpoint, but t=7/30 is safe (distances respectively 7/30,14/30,9/30,5/30,12/30). Thus a nonempty core may require another endpoint family, rather than being a counterexample. The unrestricted all-endpoints hypothesis HYP-1813 remains open.

Three archive lenses: [formally verified divisibility-rich gap candidates](https://github.com/eliottcassidy2000/math/commit/0141a568436f3e26a8703be88d9d0d1feac2ee84) see obligatory small denominators; [shared CRT elliptic comparison denominator](https://github.com/eliottcassidy2000/math/commit/13a5495fc2a79d95cbe0440be88a82d51611b67b) retains the maximal shared prime-power height; [robust CRT witness family](https://github.com/eliottcassidy2000/math/commit/c8e1dda3061360ad75b2c04333131e8b8377452a) uses literal conflicting modular requirements, rather than treating each speed independently. Here the grouped top digits give an elementary constructive quotient rule.
