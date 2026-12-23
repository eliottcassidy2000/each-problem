# S160 — exact atomic length intervals and optimal five-component rewrite

2026-12-23. Source: [S160 conditional spectrum atoms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/axioms/NOTE.md), which proves the atom list for the abstract monoid M of positive odd integers except 7,21 and elasticity 5/2. We solve the exact length problem and the global bounded-component replacement problem. Statements are unconditional arithmetic for M; physical tournament interpretations are unconditional on the 3,7 lane and conditional where strong witnesses remain unknown. A tournament's own SCC decomposition is unique; different factorizations correspond to different tournaments, not different decompositions of the same graph.

## All factorization lengths

Write n=7^a 3^b r, gcd(r,21)=1 and c=Omega(r), prime factors counted with multiplicity. The atoms are ordinary odd primes other than7, X=49, Y=343, Z=63, and W_p=7p for p>=5 prime, p!=7. Put A=3. A factorization uses x X, y Y, z Z, and w W atoms in total. The exact equations are

    2x+3y+z+w=a,  0<=2z<=b, 0<=w<=c,
    length=b+c+x+y−z.

Any w<=c is possible by taking w of the named prime factors of r; identical factors need not be ordered. For fixed z let s=a−z and t=x+y. Since 2x+3y runs over all integers in [2t,3t], and w all integers in [0,c], the feasible t values form one interval. In particular the complete set is

    L(n) = union over 0<=z<=min(a,floor(b/2))
       [ b+c−z+max(0,ceil((a−z−c)/3)),
         b+c−z+floor((a−z)/2) ] intersect Z.

Empty intervals discarded. This solves lengths without searching over individual primes, and remains valid even for the two omitted integers (empty set).

The union has no consecutive-length gaps bigger than 3. Endpoints decrease as z increases. For consecutive z with both intervals nonempty, their gap is at most

    1+max(0,ceil((s−c)/3))−floor((s−1)/2) <=2

when s>=2; for s=1,c>=1 the gap is 1. The only possible missing interval at an admissible z is s=1,c=0, because 2,3 generate every integer >=2. Skipping that single interval (between s=2 and s=0) gives gap exactly 3 when both surrounding z values exist. All gaps 1,2,3 are attained on the physically available 3,7 lane: a=6,b=0 yields lengths 2,3; a=4,b=2 yields 2,4; a=2,b=4 yields 2,5. The delta set of M is exactly {1,2,3}. Moreover the original weight proof of elasticity shows equality only at n=63^(2k), k>=1: shortest factorization must consist entirely of weight-5/2 atoms Z, longest entirely of weight-1 atoms, which requires its 7 exponent even. Conversely those powers attain equality.

## A bounded rewrite grammar with sharp cost five

For unordered factorizations f,g of the same n, cancel their common multiset of atoms. Define their replacement cost as the larger of the numbers of residual atoms on the two sides. We prove any two factorizations connect by equal-product replacements of cost at most five, and five is necessary. This is the catenary degree in the usual atom-factorization metric.

Set U to mean one of the one-7 atoms Z or W_p, with accompanying ordinary factor D_U = A² or p respectively. Then the following identities suffice:

    U V <-> X D_U D_V          (cost <=5),
    Y U <-> X² D_U             (cost <=4),
    X U <-> Y D_U              (cost <=3),
    Y² <-> X³                 (cost 3),
    W_p A² <-> Z p             (cost 3),
    W_p q <-> W_q p            (cost 2).

Every relation preserves the literal prime valuations. To reduce a factorization to a canonical one, first pair all one-7 atoms (each move removes two). If exactly one U remains and a>=2, it has either X or Y alongside it. Use the XU or YU rule to remove the last U. Now reduce Y pairs to X triples; parity of a forces the final number of Y factors to be 0 or 1. All remaining ordinary factors are forced. If a=1, there is exactly one U and no X,Y. Prefer Z whenever b>=2: W_p A² -> Zp is available. Otherwise choose W_p for the smallest prime of r, using W_q p -> W_p q if needed. If a=0 only ordinary factorization exists. Thus a finite descending sequence reaches one canonical form for each n, independent of original factorization. This is a constructive rewrite path, not a claim that all such replacements decrease the number of atoms.

At n=3969=3^4 7² there are exactly two factorizations Z² and X A^4: the interval formula or direct valuations prove this. They share no atom, so no path of cost <5 reaches the other. Therefore the global catenary degree is exactly 5. For the submonoid on 3,7 alone, all relations needed in the proof involve actual known strong witnesses (3,49,63,343) and the same optimal degree follows unconditionally. The global actual tournament spectrum might contain other atoms if the conjecture fails, and no global catenary upper bound for it is inferred.

The same proof yields a physical quotient of ordered SCC words: within each equal-product replacement, concatenate the new strong witnesses instead of the removed ones. If components are separated by other blocks, first permute them using commutation of scalar products; this preserves H but not tournament isomorphism. Thus this is an arithmetic reassembly of witnesses with a maximum of five nontrivial component factors per replacement, not a bounded arc-edit or intrinsic metagraph move.

## Three archival bridges

* [S160 priority tilings](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/priority_tilings/NOTE.md) use a first-applicable scan. The canonical reduction is another ordered, terminating program, on a physical valuation state rather than observed guards.
* [S160 adaptive codes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/adaptive_codes/NOTE.md) use successive 2-adic extraction for unique decoding. Here uniqueness appears after rewriting, not from a count alone; the three-gap is the precise ambiguity of atomic lengths.
* [S160 metagraph hub](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/metagraph/NOTE.md) distinguishes externally controlled macro-rule from native graph dynamics. Our five-component rule likewise is not a native line traversal. Compare Levi's S210 cycle-packing homology result: a polynomial count can forget actual topology; here even all arithmetic factors need not determine the SCC word.

## Controls

For 0<=a,b<=40 and 0<=c<=20, independently enumerated z,w,y, then solved x, and compared the resulting lengths with the interval formula. All 35,301 cases agreed, and the observed gap set was {1,2,3}. Exact proof above is independent of the controls. The original unrestricted Chan–Pak problem remains open.
