# Fine rational denominators: exact doubling-cycle cover polynomial

Actual archive: [oracle S18 session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59576-L59583), coarse denominator sieve and THM-369. Its master lemma handles q≤n. The first two fine bands admit more than a general residue search.

For unit numerators a mod q, t=a/q is good at threshold 1/n iff no speed has least absolute residue |av|_q<q/n. If q|v then every numerator fails, so exclude that trivial case in the following.

- n<q≤2n: the only nonzero bad absolute residue is 1. Nonunit speeds never obstruct; a unit speed forbids exactly its inverse class in G=(Z/q)*/{±1}. Complete coverage iff the marked inverse classes exhaust G. The number of good unit numerators is 2(|G|−#distinct unit sign classes) for q>2.
- 2n<q≤3n, q odd: bad absolute residues are 1,2, both units. Each unit speed forbids inverse class g and 2g. Nonunits cannot obstruct. Let L=ord_G(2), h=|G|/L. The doubling permutation consists of h cycles of equal length L. Mark the distinct inverse speed classes as selected starts. For a site to be good both it and its predecessor must be unselected. Thus complete coverage is exactly absence of two consecutive unselected sites on each doubling cycle.

The minimum number of distinct unit speed classes that blocks every unit numerator is h ceil(L/2). Even L cycles have two minimum covers (alternating starts), odd L have L minimum covers (one adjacent selected pair, other selected starts alternate). At L=1 the unique minimum cover is the single start. The total minimum-bank count is therefore 2^h for even L and L^h for odd L. This sharp residue-class optimization does not assert given physical speeds attain the needed bank at all denominators.

More generally the entire joint histogram of #selected classes and #good sign classes is
Z_q(x,y)=[tr(M(x,y)^L)]^h, M=[[y,x],[1,x]].
Indeed the transfer state is previous and current label 0 (not selected) or 1. Each selected site contributes x; each consecutive 00 contributes y, including the closing pair. Thus coefficients of y^0 enumerate all covering subsets by size, and the exponent of y is half the number of surviving unit numerators. The polynomial works at L=1 and 2 by the same literal cyclic-word convention.

For n=14 the odd denominators in this band give the following exact table (q, |G|, L, minimum, #minimum, #all covers):
29,14,14,7,2,843
31,15,5,9,125,1331
33,10,5,6,25,121
35,12,12,6,2,322
37,18,18,9,2,5778
39,12,12,6,2,322
41,20,10,10,4,15129
Literal enumeration of all 2^|G| start masks gives these numbers. For example at q=31 the naive capacity ceiling ceil(15/2)=8 undercounts by one: its three separate odd doubling cycles each need three starts. At q=41 four minimum patterns exist rather than all arbitrary half selections. The automaton reads physical multiplication-by-two orbit marks, not just the size of the unit group.

The next band 3n<q≤4n when gcd(q,6)=1 gives translates of {1,2,3} in G; it is a two-generator Cayley covering problem, not a single doubling cycle. If 3∈<2> the band becomes a one-cycle finite-range transfer, with 3's discrete logarithm as the additional lag. Otherwise CRT/orbit decomposition requires the full quotient by <2,3>. This is an exact structural transition, but no universal lonely-runner proof.

Archive links: [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13). Gauss's signed residue-margin theorem concerns the coarser single-binding wall; this finite band explicitly remembers the two forbidden classes belonging to the SAME speed.
