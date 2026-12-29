# The first Farey wall beyond the q-witness lemma is an exact unit cover

Source [July 1 S29](https://github.com/eliottcassidy2000/math/commit/208b6dc32afd7bbae8dc94c94332c7f84a21611c) formalizes the rational witness and reduction to divisibility. Here is the next exact finite reduction, at band h=1/14.

For 15≤q≤28 and an integer speed bank S, test rational times a/q for a in the unit group modulo q. If any v is divisible by q, no such time can work. Otherwise the good time count among units is

  φ(q) − 2 |{[v] in (Z/q)^×/{±1}: v∈S, gcd(v,q)=1}|.

Proof: failure means the reduced residue av belongs to {0,±1}, since 1<q/14≤2 and equality at the threshold is allowed. The zero residue cannot occur for a unit a unless q|v. A nonunit v with gcd(v,q)>1 then causes no failure. A unit v forbids exactly ±v^(-1); two such forbidden pairs coincide iff v congruent ±w. Inversion is a permutation of the antipodal unit classes, so the count follows. The same rule holds at h=1/N for N<q≤2N. At q≤N the old divisibility-only test is recovered.

Thus every covering counterexample with no q-divisible speed must literally cover the entire antipodal unit group at each of these denominators. For q=17,19,23 the required counts are respectively 8,9,11 distinct classes; q=25 requires 10; q=27 requires 9. This differentiates prime-unit obstructions from nonunit spectators and gives an exact simultaneous CRT ledger; not a proof of LRC14.

For general q, a speed of gcd d has forbidden unit classes pulled back under reduction to q/d from unit residues b with ||b||_{q/d}<q/(14d). The reduction is surjective and all fibers have size φ(q)/φ(q/d). Thus the higher-threshold read is a union of literal cosets, not just a count; overlap is still needed.
