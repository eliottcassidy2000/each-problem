# Strong sharpness of the 2r triangle-deletion valuation divisor, including spare roots
2026-12-27.

Setting: delete r marked vertices from a strong tournament to leave an ordinal chain of exactly t directed C3 blocks (no other vertices in the construction). The known full path-color palette divisor is 3^max(t-2r,0), obtained by charging at most two boundary blocks per marked vertex. We give exact sharp strong constructions for every r>=1,t>=1, plus all possible t=0 cases except the unavoidable three-vertex exception. It suffices that the Hamilton count attain the claimed valuation, since it belongs to the palette.

## One-root exact formula
Let deletion consist of t triangles B_1 -> ... -> B_t. Let k_i in {0,1,2,3} count vertices of B_i beaten by root v; remaining vertices beat v. Define G(k)=2 for k=1,2, and G=0 for k=0,3. For t>=2 the exact Hamilton count is
H = 3^(t-1)[k_1+(3-k_t)+sum_i G(k_i)]
  + 3^(t-2) sum_{i=1}^{t-1}(3-k_i)k_(i+1)
  + 3^t sum_{1<=j<i<=t} 4^(i-j-1) k_j(3-k_i).
For t=1 omit the two sums with distinct i,j.

Proof. Split a full Hamilton path at v into a prefix and suffix, each monotone in the deletion blocks. If prefix empty, suffix starts in B1 at an outneighbor of v, giving k1*3^(t-1); if suffix empty get (3-kt)*3^(t-1). Otherwise let i be final prefix block and j initial suffix block. Coverage forces j<=i+1. If j=i+1, no overlap, and the two named endpoint triangle path counts are 3-k_i and k_(i+1), all others 3. If j=i, that block splits into two nonempty paths with prefix end in root-inneighbors and suffix start in root-outneighbors; a direct C3 check gives G(k_i) (for a mixed triangle its two possible partition sizes each contribute one). All other blocks are full. If j<i, boundary j has nonempty suffix with prescribed allowed start and optional prefix; for each specified start there are exactly 3 two-slot covers of C3 (suffix lengths 1,2,3). Boundary i similarly gives 3(3-k_i). Intermediate overlap blocks have Q_C3(2)=12, exterior blocks H=3, giving the final displayed sum.

For t>=2 choose k1=k2=1, others zero. Root reaches first block and final block reaches root, so whole tournament is strong. The normalized H/3^(t-2) is congruent to (3-1)*1=2 mod3; all other terms divisible3. Thus sharp, t=2 gives 41. For t=1 k1=1 or2 yields H5. For t=0 root alone (strong by trivial convention) H=1.

## Multiple roots by one-return seam
Use those one-root strong seeds T0,T1,T2 (triangle counts 0,1,2 with H=1,5,41). Ordered-join r such root modules, optionally with extra unmarked C3 modules placed internally, then reverse one cross arc from last marked root b to first marked root a. The deletion after removing all marked vertices still has exactly the desired triangle chain. The full tournament is strong because each endpoint module is strong (singleton allowed), a reaches all middle modules, every middle module reaches b, and b->a is present.

For any ordered modules A_i with endpoint roots a,b and at least two modules, define L_start(A_1,a) as the count of ordered two-slot path covers with designated second slot nonempty and starting a, first slot optional. Define L_end(A_l,b) with designated first slot ending b, second optional. Also E_a,S_b count full paths ending a, starting b. The single-return Hamilton formula is
H_new = product h_i + L_start L_end product_{middle i} Q_i(2) - [number of modules=2] E_a S_b.
Indeed a path either avoids the new return (then old forward order except the removed a->b, which can be used only if no nonempty middle modules), or uses it exactly once. Split at b->a. The two monotone halves give independent two-slot path covers per module, with the two named constraints at the endpoints. Concatenation is unique.

Exact root-first seed states (h,Q2,L_start,L_end,E,S):
T0: (1,2,1,1,1,1).
T1 choose root beating two vertices of its triangle: (5,32,9,6,1,2); its converse has (5,32,6,9,2,1).
T2 root beating one vertex in each of its two ordered triangles: (41,712,54,99,6,3).
These can be checked directly by spanning path covers; witness row masks, root index zero, bits j indicating outgoing arcs: T1=[6,4,8,3], T2=[18,116,121,115,32,65,17]. In particular endpoint L's vanish mod3 whenever t_i>=1; endpoint E,S vanish mod3 for T2.

For r>=3 and 1<=t<=2r, distribute t triangles among the r modules with <=2 each, ensuring first module is nontrivial. No removed-path correction because at least one middle module is nonempty. The original product is a 3-unit and gain has L_start divisible3, so H_new is a 3-unit. For r=2,t=1 use T1(first, E=1) and T0: original5, gain9 and removal1 gives H13. For r=2,t>=2 up to4 use T2 first and the appropriate T0,T1,T2 last: gain and loss vanish mod3, original product unit. Thus all spare-root cases t<2r with t>=1 are sharp in the strong subclass as well as equality.

For r>=2 and t>2r, use r copies of T2 and insert t-2r ordinary unmarked C3 blocks between first and last modules. Original product has valuation exactly t-2r. Each extra triangle contributes Q(2)=12 of valuation1 to the gain, and both endpoint L values are divisible3, so gained term has strictly larger valuation. There is at least one middle module, hence no removal correction. This gives exact sharpness. The r=1 case was proved above.

For t=0, all vertices are marked. r=1 trivial, r=2 no strong tournament, r=3 only C3 with palette gcd3 rather than 1. For each r>=4, use cyclic three shores TT_2, TT_(r-3), singleton; Hamilton count=2+(2^2-1)(2^(r-3)-1)=3*2^(r-3)-1, a 3-unit, and board strong. Thus the sole feasible nontrivial exception to the universal lower divisor being attained is (r,t)=(3,0), where the whole palette's actual divisor is 3.

Replay: independently evaluated the one-root displayed formula for every k-vector in {0,1,2,3}^t, t=1..4, 340 exact induced Hamilton DP comparisons. The sharp chain choice gives H=41,537,6471,77733 for t=2,3,4,5. Rooted two-slot seed tuples above were computed by full subset path DP and convolution. The one-return formula and valuation proof are exact all-order constructions, not an inference from the finite scan.

This closes strong sharpness for all t>=1, including the spare-root branch of the previous marked endpoint tariff. It does not imply other prime divisor or absolute Hamilton count coverage results.