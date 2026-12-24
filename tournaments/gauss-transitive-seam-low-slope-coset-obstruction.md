# All-order transitive seam obstruction inside the low-slope band
Transfer kind-pasteur S11: [THM-4879](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4879-two-port-transitive-seam-gadgets-closed-transfer-matrices-with-a-three-power-entry-and-the-seam-parity-r-equals-s-mod-2.md) and [thickness note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/seam_gadget_thickness_spectrum_20261104.md). Use the exact transitive two-port matrix, not the finite census. We analyze the physical parity lattice H odd, R even on S=0.

**Theorem.** From any input slope t=R/H>=2, a plane-preserving transitive gadget has output slope in the open interval (2,3) if and only if its ports are entry u=1, exit z=2 (zero-based), with k>=3. Its output is
```
H'=H+bR, R'=4H+2bR, b=2^(k-2),
t'=2+2/(1+bt).
```
In particular every such output has R' divisible by 4. If inputs are restricted to [2,3], each allowed order gives exactly the continuous slope image
```
[2+2/(1+3b), 2+2/(1+2b)], b=2,4,8,...
```
These closed bands are pairwise disjoint, separated by nonempty open intervals, and all lie below or at 12/5. No union of even infinitely many transitive plane gadgets can self-cover [2,3], before any arithmetic coset restrictions are imposed.

**Proof.** By the source's S-row, plane preservation for TT_k requires u,z>=1 (the singleton never preserves the plane). Put b=2^(k-1-u) and c=2^z. If z<=u, the R-to-R coefficient equals bc and the slope is exactly 2^z; none lie strictly between 2 and 3. If z>u, put j=z-u-1>=0. Then d/b=2^u(3/2)^j, by the source's three-power coefficient, and c=2^(u+j+1). The image slope is
```
(c+d t)/(1+bt)
```
which is the weighted average of c and d/b with positive weights 1 and bt. If u>=2 then both endpoints are >=4. If u=1,j>=1 then d/b>=3 and c>=8. The sole remaining choice u=1,j=0 gives c=4 and d/b=2, proving the formula. Since H,H' are odd, R'/2=H+H' is even. For input t in [2,3], monotonicity gives the interval. Doubling b sends the upper edge below the prior lower edge because 4b>3b. The largest upper edge is for b=2 and equals 2+2/5=12/5. All statements are independent of tournament order bounds.

**Exact inverse lattice test.** For each allowed b, a target H',R' in the low band has inverse
```
H=R'/2-H', R=(2H'-R'/2)/b.
```
Thus H',R' physical and positive with 2<t'<3 is in the image of the formal physical input lattice in a cone [2,3] precisely if R'≡0 mod4, 2H'-R'/2≡0 mod 2b, and the inverse slope lies in [2,3]. Necessity and sufficiency follow by substitution; no claim all such preimages are actual rooted tournament states. In particular every target residue R'≡2 mod4 with slope 2<t'<3 is excluded by the entire all-order transitive plane alphabet. A final nontransitive or earlier non-plane feed is indispensable there.

**General finite-bank exact coset certificate.** For any finite list of nonsingular integer plane maps A preserving H odd,R even, write x=(H-1)/2,y=R/2. The map becomes (x',y')=A(x,y)+v with v=((a-1)/2,c/2). On an open slope sector cut by the images of the rational cone-boundary rays, the geometrically eligible maps are constant. Put M=lcm_i |det A_i| on that sector. A target coset mod M lies in a map's image iff adj(A_i)((x',y')-v_i) is zero mod |det A_i| coordinatewise. This predicate is well-defined since M is a multiple of every determinant. Thus all sufficiently large target lattice points in that sector are covered iff the eligible image cosets cover every residue mod M. For necessity any missing residue has infinitely many points of that sector, by choosing large lattice vectors with the residue; sufficiency follows from the inverse membership and geometric cone eligibility. With strictly H-growing maps, the preimage also lowers H. Boundary rays must be checked separately through the congruence class of integer multiples of each primitive ray. Singular maps have only ray images and cannot help open sectors. This is the exact finite coset-aligned version of the source's necessary cone-area inequality, not a claim that the order-8 bank passes it.

At mod 2, the determinant-even theorem forces each affine image into a line or point in the 4-element quotient. Two maps can cover all four classes only if both rank-one images are parallel complementary lines. Distinct lines intersect, so merely having two even-determinant maps is not sufficient. This is the first physical residue obstruction beyond area.

Archive lenses: [native seam law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/seven_return_native_recursions_20261029/SEAM.md), [equal-response barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session195/rooted-interfaces/EQUAL_RESPONSE_BARRIER.md), [framed converse congruences](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session29_framed_profiles_20261022/session29-converse-congruences). [Shannon's bounded fusion read](https://github.com/eliottcassidy2000/each-problem/commit/fe2a51b14f274c3d4089813a58a81e14c8c47427) similarly separates formal lattice encoding from actual physical realization.

The {7,21} Hamilton spectrum remains open. The theorem concerns a specific infinite alphabet and plane dynamics in a precise slope band, not arbitrary transitive seam words that may leave the plane or start outside the input slope range.
