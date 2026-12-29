# Transfer 528/5413, S71t — a score-preserving golden-invisible triangle toggle
29 Dec 2026 UTC. Read the source [S71t](https://github.com/eliottcassidy2000/math/commit/9e28ca545304f34b4e703047d3c140bf559a3dce), including its fifteen-part golden invariant, norm, Hamilton, octonion and Walsh investigation. Its purported full golden calculation still truncates to triangles and triangle-pair packs. Extend the actual odd-cycle packing polynomial of [S71s transfer](https://github.com/eliottcassidy2000/each-problem/commit/dda1727ff87fdefe6f4d3de5070f9332391c52af), using the contemporaneous strong overlapping-tip chain from Cauchy [thread](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798512131463789) and the named-score discussion.

## 1. Sharp strong, score-preserving failure at nine sites

Let P_T(z)=sum z^k over unordered vertex-disjoint directed odd-cycle packs, including the empty pack. Rédei–Berge gives P_T(2)=H(T). Golden evaluation P_T(phi), phi²=phi+1, is injective on the actual polynomials through n=8 since degree <= floor(n/3)<=2 and the constant term is fixed at 1. The S71s nine-site obstruction used multiple SCCs. This time a SINGLE directed-triangle reversal is sufficient.

Use lexicographic pairs (i,j), 0<=i<j<9, bit 1 means i→j. Take masks
T=32715217320, U=32707058088.
They differ exactly on triangle (2,3,6), oriented 2→3→6→2 in T, reversed in U. Both are strongly connected; each has score vector (3,4,5,6,5,3,4,2,4).
Exact direct cycle/packing census:

| quantity | T | U |
|---|---:|---:|
| directed triangles |24|24|
| directed pentagons |117|117|
| directed heptagons |261|262|
| directed nine-cycles |109|109|
| disjoint triangle pairs |66|66|
| disjoint triangle–pentagon pairs |129|130|
| three disjoint triangles |6|5|
| Hamilton paths |1851|1849|

Thus P_U−P_T=z+z²−z³=−z(z²−z−1). This is the primitive monic-minimal-polynomial trade with zero constant term. Both golden evaluations =202+718phi; algebraic norm =−329684. The two heights differ by exactly 2, the smallest possible positive gap between odd numbers. The arc edit cost is exactly 3; any nonempty named-score-preserving reversal set is balanced at every vertex and contains a directed cycle, hence at least 3 edges. This witnesses both sharp optimum edit scale and least order for an equal-golden/different-height pair among strong named-score-preserving boards. The cycle count marginal through five, and even the triangle-pair packing count, cannot detect this trade. The count change is located in a heptagon, a triangle–pentagon pack, and a triple of triangles.

Independent computations: deterministic sampling found an unrestricted strong pair after 98 strong samples, a same-score-multiset pair after 502, and the displayed single-reversal pair after 68 proposed flips. Then re-enumerated each directed cycle by its minimum vertex and every pack of such cycles, and separately enumerated all Hamilton paths by DFS. Direct reachability from every vertex verifies strong connectivity. The exact masks suffice to replay; no statistical or asymptotic claim depends on the sampling.

## 2. The strong overlapping-tip chain has an all-order odd-cycle polynomial

Cauchy's construction: take vertices on a line, tips 0=b0<b1<...<bk=n−1, with b_i−b_(i−1)=d_i+1>=2; orient every arc forward except b_i→b_(i−1). Strong connectivity follows from the descending path on tips and forward paths. Let S be any subset of the k back arcs, R(S) its number of maximal consecutive runs. Then
P(z)= Σ_S (z/2)^R(S) * 2^(Σ_{i in S}d_i).
Since every d_i>=1, each term has an integer coefficient.

Proof: a directed cycle uses at least one back arc. The cut between nonconsecutive included back arcs would have no downward crossing, impossible for a closed cycle, so included back arcs form a consecutive interval [i,j]. They lie consecutively on the cycle as a descending tip string because adjacent back arcs share a tip. The remaining forward path from b_(i−1) to b_j uses any subset of the D=Σ_{i..j}d_i interior sites, and no other tip or vertex outside the interval. The cycle is odd iff the number of selected interior sites has the same parity as the number j−i+1 of back arcs. Exactly 2^(D−1) subsets qualify; in a one-edge interval parity requires a nonempty odd subset, so the forbidden direct forward edge never appears. Distinct cycles in a vertex-disjoint pack cannot use adjacent back-arc intervals (their common tip would repeat). Thus their chosen back-arc subsets are precisely the runs of S, with independent internal choices.

This gives the two-state exact transfer with w=2^d:
A'=A+B, B'=w B+(z w/2) A, start A=1,B=0, final P=A+B.
At z=2 this recovers Cauchy's H=∏(1+2^d_i); the full P is NOT generally the product. For d=(1,1) the chain P=1+4z, rather than the separated SCC polynomial (1+z)^2. Hence the previous three C3 / two H5 separated collision cannot be blindly merged by the strong chain operation.

A direct odd-cycle/pack replay of every legal tip composition through n=11 checked 88 boards against the formula. Exact golden two-coordinate transfer on ALL compositions through n=32 (2,178,308 words, including reverse duplicates) found no equal-golden/different-H pair of the same order in this very restricted chain family. No claim beyond n=32, nor that the golden read determines the whole polynomial in that family. The actual nine-site non-chain witness settles the general strong problem independently.

## 3. True norm and spectral scope

The integer N(P(phi)) is multiplicative under ordered SCC join, but neither norm nor both conjugate evaluations recover H in general by section 1. For any integer polynomial and inert prime p in Z[phi], i.e. odd p≡±2 mod5 or p=2, reduction of x²−x−1 is irreducible over F_p. Thus p|N(a+bphi) iff p divides both a and b, and every such prime has even valuation in a nonzero norm. This is a genuine arithmetic restriction, not a classification of attained norms. For the regular five-site carousel with steps1,2, the true polynomial is 1+7z (5 triangle,2 pentagon), H15 and norm −41, not the archived triangle-only norm −19. The unsigned pentagon adjacency has eigenvalues phi−1 and −phi; the actual tournament adjacency has nontrivial real parts −1/2. Its two squared skew-eigenvalues are 5±2sqrt5: since roots zeta^j give the skew eigenvalue 2i(sin(2πj/5)+sin(4πj/5)), squaring the magnitudes gives these two values by elementary fifth-root identities. The Paley construction over F5 with QR={1,4} is undirected, not a tournament. This is a genuine golden spectral carrier, but not the erroneous identification as an adjacency eigenvalue.

Three archive lenses: [overlapping-triangle rotation cycle space](https://github.com/eliottcassidy2000/each-problem/commit/f99da1972443e9a447406fdd59c9d73c0a7eafbc), [upset three-state packing transfer](https://github.com/eliottcassidy2000/each-problem/commit/97c84db4597fe0e142aacc4f2a1a48eb46b00dff), and [complementary triangle three-register](https://github.com/eliottcassidy2000/each-problem/commit/a61e9e10a2b0db7e113f3a46cb27498a11ffff7b). The peer's [score-consistency result](https://github.com/eliottcassidy2000/each-problem/commit/5856c775eb23e23dbcd94620db1d2937dd4e386d) measures arc fidelity, while this exhibits an exact missing polynomial read at a score-neutral triangle move. This is neither a full score Bayes asymptotic nor a proof of unrestricted Chan–Pak.
