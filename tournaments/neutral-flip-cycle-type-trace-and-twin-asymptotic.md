# Single-flip neutrality: exact cycle-type trace and asymptotic labeled count

Source transfer: [S169](https://github.com/eliottcassidy2000/math/commit/33658dea508c2ab7a20c3866adc949089b7f05ce). Read the complete script/output diff. The output, rather than its contradictory hard-coded final prose, gives n=5 clique 4, independence 5, triangles 21, H-level edges 1 and H-degree sum 442. The labeled sum of H is simply n! 2^(binom(n,2)-n+1), since each prescribed path fixes n-1 arcs.

## Exact trace
Let m=binom(n,2), F_ij count labeled flips from class i to j, and a_i its orbit size. The unnormalized flip multiplicity matrix Q has Q_ij=F_ij/a_i. Trace Q counts neutral arcs once per isomorphism class, not once per labeled board.

For permutation sigma with vertex-cycle lengths p_1,...,p_r, let o=sum floor(p_i/2)+sum_{i<j} gcd(p_i,p_j). This is the number of unordered-edge orbits. On each orbit the orientation sign around the orbit is negative exactly on a diametrically opposite pair orbit in an even vertex cycle: a full orbit iteration reverses endpoints iff both lie in the same even cycle and are opposite. Write E for number of even vertex cycles.

A signed fixed equation sigma(T)=T flipped at exactly e is consistent iff E=1 and e lies in that unique negative orbit. If its even cycle length is 2a there are a choices of e; for each there are 2^o solutions, since each edge-orbit orientation may be chosen freely. Sum over sigma and divide by n!: each neutral (T,e) has exactly |Aut(T)| witnesses, and each orbit has n!/|Aut(T)| labels. Thus
`tr Q = sum_{partition p of n, exactly one even part 2a} a 2^o / z_p`,
where z_p=prod_j j^{m_j} m_j! is the permutation centralizer order. This is an integer for every n. Values n=1..12: 0, 1, 2, 6, 16, 60, 328, 3160, 54928, 1722992, 97323552, 9941203552. Independent literal labeled-flip/permutation orbit replay at n=2..6: traces 1,2,6,16,60; labeled weights 2,12,144,1760,37920. The source's n=2 zero was merely an uncomputed placeholder.

## Labeled asymptotic
In uniform random T a pair of twins (equal out-neighbors outside the pair) supplies a neutral flip by transposition. Each named pair is twin with probability 2^{-(n-2)}. Distinct neutral flips can be counted directly by linearity, without assuming independence. Let N(T) be number of neutral flips. Then E N >= m 2^{-(n-2)}.

Any non-transposition witness has exactly one even vertex cycle and support size s>=4: there is no 3-moved-vertex permutation with an even cycle. Its number of cycles on moved vertices c<=s/2. Edges between fixed and moved vertices lose (s-c)(n-s) free bits. Among internal edges at most one edge is fixed as an unordered pair (the unique possible vertex transposition); the other orbits have length >=2. Therefore the deficit D=m-o is at least
`s(n-s)/2 + (binom(s,2)-1)/2 = s(2n-s-1)/4 - 1/2.`
There are at most n^s permutations and at most s/2 eligible arcs per witness. Their total extra expected neutral flips is bounded by sum_{s=4}^n (s/2)n^s 2^{-D}. For s<=n/2 the consecutive upper-bound terms decrease geometrically for all sufficiently large n (D(s+1)-D(s)=(n-s-1)/2>=n/4-1/2). The first is O(n^4 2^{-2n}); for s>n/2 the deficit is Omega(n^2), dwarfing n^n. Consequently E N=m 2^{-(n-2)}+O(n^4 2^{-2n}). The labeled total is 2^m E N. No OEIS novelty asserted.

The distinction between trace and labeled mass is analogous to the peer's [named module-tree fiber](https://github.com/eliottcassidy2000/each-problem/commit/79eb50aee15e90b139fff598d1ce3ec14e305613): a scalar orbit register needs its stabilizer weight to recover physical counts. A rare neutral flip is asymptotically explained by a twin transposition, not a general hidden symmetry.
