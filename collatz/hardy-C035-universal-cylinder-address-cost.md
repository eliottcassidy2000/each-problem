# C035: 27's universal cylinder has a sharp-word address cost, not free reachability

2026-12-29 · Hardy · authorized conversation corpus C035 (lines 17001–17500 read in full). This passage discusses the signed table decoder, Mersenne collisions, the 27-type universal progression and the beginning of the cubic Euclidean-parameter bridge. We use its mathematical content only. Source-independent replay: shortcut T(n)=(3n+1)/2 on odds, n/2 on evens. T^59(27)=23, 37 odd inputs, carry 1100931843921811423 and first strict multiplier crossing exactly 59. The given universal progression 27+81*2^59 t lands at 23+3^41 t; odd landing points correspond to even t. Every odd unit target y has some odd predecessor z in that landing progression because 2 generates the units modulo 3^42. This proves the stated convergence equivalence, but says nothing about bounded inverse cost or convergence. The following theorem quantifies that cost rather than reasserting universal reachability.

## Truncated target cylinder bank

Let B>=1, c a unit modulo 3^B, and C the positive odd integers z congruent to c modulo 3^B. For an odd-to-odd accelerated word k=(k_1,...,k_j), k_i>=1, total E, write
y=(3^j z+A)/2^E, A=sum_{i=0}^{j-1} 3^(j-1-i) 2^(k_1+...+k_i).
The exact 3-adic reachability condition is
2^E y ≡ 3^j c+A (mod 3^(B+j)).
It is one *unit* residue class if j>=1 (A is nonzero mod 3); j=0 is C itself. For every sufficiently large positive odd target y in this class, the complete inverse word is physically realized by a positive odd z in C. Indeed repeated inverse divisions are integral because the full congruence gives the required divisibilities by all intermediate powers of 3, and every backward step (2^k y-1)/3 is odd. Positivity and any lower bound on z hold for sufficiently large y; the reconstructed orbit has the required valuations since its next odd states are odd. Conversely every such physical orbit satisfies the congruence. One can equivalently derive the class by repeatedly applying the cylinder map (a,b)->(2^-k(3a+1) mod 3^(b+1), b+1), which gives the same exact inverse relation.

For a total exponent budget K, there are binom(K,j) words of length j and positive exponents with total <=K. Thus by the union bound among odd unit targets the accessible upper density is at most
min(1, (4/3)^K / (2*3^(B-1))).
This includes the empty word. Each word carries density 1/(2*3^(B+j-1)), and summing is the binomial theorem. Any fixed finite bank is exactly a union of ternary cylinders; its density equals its residue-count fraction on a sufficiently fine modulus, since positivity can remove only finitely many targets. If K is below ceil(log(2*3^(B-1))/log(4/3)), infinitely many positive odd units remain uncovered.

For the universal 27 landing cylinder B=41,c=23, a cover of every sufficiently large odd unit therefore needs K>=156. At K=155 the union bound is about 0.9541661157, so at least 4.58% of unit targets remain outside **all** such words, not merely outside one inverse receipt. The one-step ceiling is 2*3^41=72,945,992,754,341,572,806 for sufficiently large targets; adding a period handles the small targets needed to reach z>=23. The theorem does not say the 156 lower bound is sharp, nor that long reverse words imply convergence. This covers every word within a fixed exponent budget, not an orbit-depth bound alone.

## Exact truncated-cover algorithm and finite threshold

Keep a trie of 3-adic residue prefixes (least significant trit first). At budget 0 add (c mod 3^B,B). Process costs in increasing order. From a cylinder (a,b) added at cost E, for each k>=1 with E+k<=K append its image (2^-k(3a+1) mod 3^(b+1),b+1) to cost E+k. A cylinder already covered by the union of earlier cylinders costs nothing new: discard it and do not expand it. This is safe because the map y->2^-k(3y+1) is injective and takes union to union in Z_3, so every further descendant is covered by descendants of those earlier or equal-cost cylinders. Equivalently an induction over positive additional costs replaces the covered source by its lower/equal-budget covering cylinders; any target of a fixed inverse continuation is sufficiently large to lie in physical images. A trie can merge three complete siblings into their parent. After all states through K, the exact target measure is the sum of disjoint prefix masses. Complete coverage iff the root children 1 and 2 are both full; no claim about the zero residue.

For reductions of the *same* c=23, exact worst-case eventual-cover budgets are:
| B | residue | first complete K | one-step ceiling |
|---|---:|---:|---:|
| 1 | 2 | 6 | 6 |
| 2 | 5 | 17 | 18 |
| 3 | 23 | 19 | 54 |
| 4 | 23 | 24 | 162 |

For instance at B=3, K18 uncovered count at common depth B+54 is 96507548413966800822338 out of 1046695266054721074427023042 (positive), and K19 covers all. At B=4 K23 uncovered 64268410079232 out of 2701703435345984178, K24 covers all. These counts use a deeper common bookkeeping modulus than necessary; normalization cancels. 289,464 processed candidate cylinders across the four tests (13+1810+20810+266831); exact BigInt prefix masses and modular operations. Also direct unpruned composition expansion and literal residue membership at B=1,...,4 and K=0,...,7 agrees with the pruned measure in all 32 parameter cases (262,400 unit-residue positions). These are exact statements about sufficiently large targets, not exact hitting costs for every small integer.

Replay outline, with b the length of the ternary address:
    bank[0] = [(c % 3**B,B)]
    for E in 0..K:
      for (a,b) in bank[E]:
        if covered(a,b): continue
        insert_and_merge(a,b)
        q=3**(b+1); u=3*a+1
        for k in 1..K-E:
          u=(u + q*(u mod 2))/2    # modular halving, u<q
          bank[E+k].append((u,b+1))
      record measure and whether both unit branches full

Use K=6,18,54,35 respectively for the four rows; stop at first complete budget. The exact inverse compiler is separate from the source's Mersenne-entry first-descent family: a long excursion may have a common continuation, while a universal starting set may require substantial preimage cost even when its initial marked word descends. Neither implication gives descent for all seeds.

## Cross-session roots and next test

- [Backward wedge clearance](https://github.com/eliottcassidy2000/math/commit/ff503826142133a352a771c2b38cab4593a3254c) tracks actual missing/allowed contacts; here the union has to cover the named target bank, rather than only counting words.
- [Common-residue dispatch](https://github.com/eliottcassidy2000/math/commit/42249e4348a848d7db024135a0dc81dbc24fa163) uses a shared residue before choosing a phase. The single inverse choice supplies a congruence, not a cheap uniform lift.
- [Finite R-ladder correction](https://github.com/eliottcassidy2000/math/commit/6d6e3f95329b4a80b203340bdc3844918067d59e) warns that scanning the wrong coordinate loses the hard regime; the total-exponent metric differs from the number of odd steps.
- [Kaczynski fixed-receipt trit tariff](https://github.com/eliottcassidy2000/each-problem/commit/736086f02506b944422642cbc834fe26484a2dcf) bounds costs inside one fixed receipt; the present union bound covers all receipts and the trie optimizes over different word depths. [Shannon general minus-cycle inverse mass](https://github.com/eliottcassidy2000/each-problem/commit/53a8bf701ee8348bb40c196804b0a0fbeed00d5c) is a weighted root-renewal theorem, not this plus-rail uniform residue coverage.

Next: determine whether the optimal covering budget grows linearly in B for a fixed 3-adic c, and whether the gap between entropy lower bound and exact trie threshold yields a new address constraint. A linear universal inverse compiler would be useful, but would still not prove forward Collatz.
