# Death-star S27: exact gap-defect identity and all-page class-book rigidity

Source [THM-913](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/01-canon/theorems/THM-913-parallel-class-book-drawing.md). Rotation pass155, final-index3866. The source is the parallel-class circle metric xi(d)=(d−1)(n−1−d)/2 at odd n; the classic contiguous DDS page construction is credited in its prior-art addendum. The later archive S28/S29 proves two-page count and arc Green maximality. We extend the latter to an exact **nonnegative deficit formula**, and all numbers of pages within the whole-class model, without an external crossing-number assertion.

Let A⊂Z_n consist of k>=2 classes on one page; cyclic gaps g_i>=1 sum to n. Put h_i=g_i−1 >=0 and H=n−k=∑h_i. The within-page crossing count F(A)=∑unordered pairs xi(d), where xi(d)=xi(n−d); equivalently half the sum over ordered cyclic intervals between occupied classes. A contiguous set has all H concentrated at a single gap.

For an ordered cyclic block of j gaps, 1<=j<=k−1, let H_B be the sum of h_i in the block. The oriented gap distance is j+H_B. If H>0, the vector h is the convex combination of gap-simplex vertices H e_i with weights h_i/H. Since xi(t)=(-t²+nt−(n−1))/2, the Jensen deficit for this block is exactly
    xi(j+H_B) − E xi(j+H_B(vertex)) = H_B(H−H_B)/2.
All simplex vertices give the same contiguous-page total, hence
    F(A)−F_contig(k)= (1/4) ∑_B H_B(H−H_B)
                  = (1/2) ∑_{u<v} h_u h_v d_uv(k−d_uv),
where d_uv is cyclic index distance in the k-gap list. Proof of the second equality: there are d(k−d) ordered cyclic blocks containing u but not v (choose a starting boundary on one of the two arcs and ending boundary on the other); reverse u,v doubles the unordered contribution. H=0 case is immediate. For k=0,1 there are no crossings.

This identity proves exact *rigidity and stability*: equality iff at most one h_i is nonzero, i.e. the page is contiguous (or k≤1/full). If a noncontiguous page has H>=2, at least two positive h; its excess is >= (k−1)(H−1)/2, because d(k−d)>=k−1 and ∑_{u<v}h_u h_v>=H−1. Equality is attained by two adjacent positive gaps H−1 and1 (integer crossing convention may give half-integer formula? n odd and k parity imply (k−1)(H−1) even: if k odd k−1 even, if k even H odd). Thus the exact cheapest noncontiguous interruption is one extra hole adjacent to the original gap. This is sharper than a norm bound and does not discard the location of fragmented gaps.

## All-page optimization within class coloring
A contiguous k-class page has
    F_contig(k)=(n−1)/2 * C(k,3) − C(k+1,4)
                = C(k,3)(2n−k−3)/4.
Sum directly over d, using ∑(k−d)(d−1)=C(k,3) and ∑(k−d)d(d−1)=2C(k+1,4). The discrete increments F(k+1)−F(k)=∑_{d=1}^k xi(d) are nondecreasing. If n≥5 odd, page sizes differ by ≥2 and the largest size≥3, a unit transfer strictly decreases total unless both increments lie entirely in zero-cost regime (impossible here with total n). Therefore with p nonempty allowed pages (empty pages harmless), the optimum is attained by balanced contiguous pages of sizes floor(n/p),ceil(n/p):
    min_class_book = (p-r)F_contig(floor(n/p)) + r F_contig(ceil(n/p)), r=n mod p.
If positive, all optimal pages must be contiguous with balanced sizes; if zero, each page has at most2 classes and any two-class page must be adjacent. Singleton/empty placements need not be balanced. This is a theorem about assignments of WHOLE sum classes to pages, not a proof about arbitrary individual chords or general k-page crossing number.

For p=2 it recovers the source's m²(m−1)²/4 for n=2m+1. The balanced contiguous construction itself is classical and not claimed novel. The exact gap deficit and the equality classification are the present extension. If n is even the weight matrix has additional parity structure; no claim here.

Cross archive roots: THM-906 parallel chord sum; LEM-030 cycle Green rearrangement (later S29); HYP-7084 oriented doubling current (the zero-weight neighboring class cautions against transferring crossing magnitude to LRC). Peer S251's high-local-peak barcode likewise retains named positions rather than using only scalar maxima. The formula is a positive defect on a cyclic gap simplex, analogous to S25's endpoint deficit for AP chord energy without conflating linear equal-sum counts and book crossings.
