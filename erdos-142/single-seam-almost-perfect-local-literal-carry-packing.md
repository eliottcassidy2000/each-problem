# Erdős #142: a single seam already has an almost-perfect local carry packing

For the **unrestricted** literal carry hypergraph (any nonzero carry, no prescribed sign or lane pattern), the rotating-degree obstruction is bypassed on actual near-extremizers by comparing extremal numbers at the folded length. The previous [pooled matching](https://github.com/eliottcassidy2000/each-problem/commit/c95973a5ced6099164561bf929953e237ae82492) used degree information and therefore worked for an abstract rotation model as well. The new argument instead uses an actual interval 3-AP maximum on each residue shadow. No degree second moment is required for this unrestricted packing.

Fix any τ>0. For all large J, outside at most τJ dyadic shells with j∈[J,2J), the following holds for every N∈[2^j,2^(j+1)) and every integer 3-AP-free A⊂[0,N) with R=|A|≥r₃(N)/2. Let d=R/N, q=⌊d^(−1/2)⌋ and H=⌊N/(16q²)⌋, for sufficiently large N. Scan H odd moduli ending at the largest odd M with qM≤N. For all but an O_τ(d^(1/4)) fraction of the scanned seams, **any** minimum injectivity cleanup permits a matching covering (1−O_τ(d^(1/4)))R distinct points of the common parent. Each triple is an ordinary AP among its three folded residues, and its ordered physical midpoint defect satisfies
```
0 < |x+z−2y|/M < 2w,    diameter{x,y,z} < wM = O(N d^(1/4)),
w = ceil(sqrt(q)).
```
All triples in that matching use the *same* actual seam. This does not force a specific carry sign, carry value, or pattern of physical lanes.

## Direct residual certificate at a named seam

Let B_M be any injective representative set inside A∩[0,qM). Divide its physical lifts into groups of w consecutive lanes (each lane is an interval [aM,(a+1)M)). For each group, take a maximal matching of ordinary nonconstant 3-APs in its residue subset of [0,M). The residue set of leftovers in each group is 3-AP-free, or another triple could have been added. Thus the total number of unmatched B_M-points is at most
```
ceil(q/w) · r₃(M).
```
There is no need to control interactions between the groups because they have disjoint physical vertices. Injectivity lifts every chosen triple literally, and A being AP-free forces a nonzero physical defect. The diameter bound is by construction. For w=q this simple argument gives the unlocalized bound: every maximal ordinary-residue matching leaves at most r₃(M) points.

## Actual extremal scales and cleanup cost

Use the [dyadic stability method](https://github.com/eliottcassidy2000/each-problem/commit/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md), now on a wide, constant-factor window. Write F_i=log(2^i/r₃(2^i)), nondecreasing by partitioning. Behrend gives F_i=O(sqrt(i)). Take η=ceil(K sqrt(J)) with a sufficiently large absolute K. Summing F_(j+η)−F_(j−η) over j∈[J,2J) gives O(KJ). For any τ, outside at most τJ indices the gap is bounded by a constant depending on τ. Put B=2^(j−η) and d_-=r₃(B)/B. The usual partition of [0,2^(j+η)) into pieces of length at most N then gives d_-=O_τ(d) for R≥r₃(N)/2. The Behrend lower bound on d and the choice of K ensure B=o(H) uniformly; here H is of order Nd. For any literal arithmetic progression of length L, cutting its index set into blocks of at most B sites gives A-occupancy ≤d_-(L+B). The same estimate with A replaced by an optimum in an interval of length M gives r₃(M)=O_τ(dM)=O_τ(R/q).

The trim N−qM is O(qH+q) at every scan mark, so it costs O_τ(R/q) parent points. For fixed lower point x and lift separation t∈[1,q−1], the potential second points x+tM across the odd seams form one progression of length H (clipping can only reduce the count). Its occupancy is O_τ(dH), so the [moving-seam collision charge](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d) improves here to average O_τ(qdR). Minimum injectivity cleanup costs at most this pair charge. Markov therefore says that all but O_τ(d^(1/4)) of the seams lose at most d^(1/4)R points in cleanup. The residue-matching leftover is O_τ(R/w+R/q)=O_τ(d^(1/4)R), completing the proof. Roth is used only at the standard level d→0, as in the [#142 dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

Three archive lenses: [two-row lane distance](https://github.com/eliottcassidy2000/math/commit/5d7eef2dfed34c20acbd2f675ecb8f45f82fe1fb) retains physical reports instead of identifying repeated phase labels; [sparse Farey support forcing](https://github.com/eliottcassidy2000/math/commit/5d272d7797934a58bbbde3c04f70cbc31f887135) suggests looking at what any maximal local packing leaves; [nonadjacent free-turn blocks](https://github.com/eliottcassidy2000/math/commit/cf34aa965f3baa08e418beeff6daa029abc9e34a) illustrates why grouping physical blocks is stronger than only recording their count. The result concerns a real carry event family, not independent allowed lift assignments. The signed means and fixed-length equivalent remain unresolved.
