# Prime-lane lifts force physical periodic carry defects

This is a q-ary extension of the [parity-lift scan](https://github.com/eliottcassidy2000/each-problem/blob/94cfd509acadfd4c623ee150fecace4bb4f08b0c/erdos-142/one-cut-per-run-for-repeated-parity-lifts.md), starting with a new three-lane test. It is a projection and packing lemma, not a square/cube mean estimate.

Fix a prime q, progression length k≥2q, A⊂[0,n) k-AP-free, and g>0 with g≡1 mod q. Use the q disjoint lanes qA+g r (0≤r<q), clipped to [0,qn); write c_g for the number of occupied lift sites clipped away. The lane is read from the residue. For a mixed increasing lifted progression of step d write u=d mod q, 1≤u<q. Its lane register r_i=(r_0+i u) mod q has carry c_i=1[r_i+u≥q]. The projected sites x_i satisfy
`
x_(i+1)−x_i = (d−gu)/q+g c_i,
x_(i+2)−2x_(i+1)+x_i = g(c_(i+1)−c_i).
`
The carry register is periodic with primitive period q: it has u ones and q−u zeros in a period. The same holds for its successive differences, since constancy would make the carry register constant. Constant-lane progressions are impossible because they project to ordinary k-APs. For q=3 the defect word is a rotation of (−g,0,g) or its negative, repeated. The statement uses a listed order, not an increasing physical listing.

## Repeat cuts and matching

Set L=floor(k/q)≥2. When x_i=x_j for i<j, (j−i)d=g(r_j−r_i). Thus the only steps to treat are integer d=g a/b with 1≤a≤q−1 and 1≤b≤k−1. For every such step use just lane ZERO: on each maximal consecutive d-run in A, delete every L-th site of its zero-lane copy. Write C_g for the number of these lifted deletions, counting a union if cuts coincide. Every mixed progression of step d hits lane zero at least L times, and its consecutively visited lane-zero projections form a d-run, so it meets one of these cuts. In particular all repeat projections are killed.

Let ν be the maximum number of physically disjoint k-sets in A admitting a distinct-site listing with the displayed periodic defect for some start lane and u. Delete all at most qkν lifted copies of a maximal such matching, after the repeat cuts. A surviving lifted progression would yield an injective listing disjoint from the matching. Hence
`
ν ≥ (q|A|−r_k(qn)−c_g−C_g)/(qk).
`
Reflect A first if the opposite occupied boundary is cheaper; if projecting back to A, this just negates the displayed defect.

## Scan charge

For a given d, the run of length ℓ uses floor(ℓ/L) cuts, bounded by (ℓ−1)/(L−1); count it against its consecutive pairs. In the scan 1≤g≤H, for each a,b every fixed d is charged at most once, and d≤(q−1)H. For a fixed left endpoint the partner set on those gaps is itself k-AP-free, whence
`
Σ_(g≤H, g≡1 mod q) C_g
≤ (q−1)(k−1)|A|r_k((q−1)H)/(floor(k/q)−1)
≤ 3q(q−1)|A|r_k((q−1)H).
`
The last bound follows by splitting into ranges of floor(k/q)≥2. The constant is uniform in k at fixed q.

For q=3, exhaustive through n=10 and k=6,7,8 gave 54,133 legal subset/shift cases. All 27,351 mixed progressions checked have the required periodic shape, and all 26,783 with repeats meet the zero-lane cuts. In particular the setup applies to the genuine three-fold loss 3r_k(n)−r_k(3n), not just a power of the dyadic loss. It does not establish favorable three-fold shells or signed means in the [dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
