# Transfer 1482 — Exact adjacency Smith factors of doubly regular tournaments
Source: https://github.com/eliottcassidy2000/math/commit/866fe560d1a9af167247c48891a5badc47684ffb

The unified paper links Paley tournaments and coding theory. Here is an integral refinement of the binary rank relation: the ordinary 0/1 adjacency Smith form of any doubly regular tournament is completely determined by its order, although the tournament itself need not be determined.

**Theorem:** Let n=4k+3, m=2k+1, c=k+1. Let A be adjacency of a doubly regular tournament, so every score m and common outneighbors k per pair. Smith factors over Z are
1 repeated m+1 times, c repeated m−1 times, and mc once.
For k=0 c=m=1, all ones. For Paley7 this gives 1,1,1,1,2,2,6.

Proof: A Aᵀ=cI+kJ and A+Aᵀ=J−I. Regularity gives AJ=JA=mJ, hence A²+A+cI=cJ. On rational zero-sum subspace W, A satisfies x²+x+c; roots are conjugates with discriminant −n, so both occur with equal multiplicities m (real/rational matrix). On constant line eigenvalue m. Therefore det A=m c^m, positive, and primes not dividing mc have no nonunit Smith factors.
If p|m or p|c, p∤n because n=2m+1=4c−1; also gcd(m,c)=1. Over Z_p the constant line and zero-sum lattice split integrally (divide by n). If p|m, W has A invertible by the quadratic relation since c is a unit. Thus exactly one p-adic factor, length v_p(m), from constant line.
If p|c, the polynomial x²+x+c mod p has distinct simple roots 0,−1 (also when p=2). Hensel lifting gives two roots α,β over Z_p, α divisible by p and β a unit, αβ=c. Their difference is a unit. The two polynomial spectral projectors (A−βI)/(α−β) and (A−αI)/(β−α) split W integrally into free summands of rank m each, by the rational characteristic multiplicities. On the first A is scalar α of valuation v_p(c), on second unit β. Constant line m is unit. Hence exactly m p-primary factors of length v_p(c), the rest trivial. Combine the local valuations in nondecreasing order: c occupies the last m factors and coprime m joins only the final factor. This proves the global Smith form. In particular mod2 rank is n when c odd and m+1 when c even; all p-primary precision lengths are explicit. The result concerns ordinary adjacency, not Laplacian or skew adjacency, and is independent of which DRT exists. No classification of DRTs, Golay code equivalence, or existence at new orders follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bfff11bb5316192c7fc0e5c39936092a79f1f7da — opus-2026-04-02-S22: HEIC confusion explained — lossy baseline already smaller than any lossless
- https://github.com/eliottcassidy2000/math/commit/6ae00e978f2ce4deabaa27ed5ed0a816e1c1b14a — monad-explorer-2026-07-07-S13: HYP-5207 handoffs delivered -- THM-652 midpoint-rank 3-AP dominance base PROVED; U2 = 131/147 exact; ratio-mixing no-go at k=9; k=13 PZ min = AP 221828403/815409784; wide-Rayleigh resolved (273 shapes, min = AP); INDEX + backlog + log
- https://github.com/eliottcassidy2000/math/commit/f3fb935c5ca1758746c91fcd7be8938be90294f4 — opus-2026-03-22-S199: session close — deep Buffon, integral geometry web
The lossy-baseline correction, midpoint-rank dominance and Buffon integral geometry remind us to normalize the object before comparing scalar totals. The absolute-shtuka numeric splitting observer likewise distinguishes local invariant factors from realization of a named global object. Here identical local ranks reconstruct the Smith list, not the graph.
