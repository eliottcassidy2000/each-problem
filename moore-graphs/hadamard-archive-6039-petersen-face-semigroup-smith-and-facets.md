# S6039 — exact Petersen face-lattice Smith defect and all 36 integral cone facets

Source [prime hexagon and integral square in Petersen flag atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_hexagon_petersen_flag_atlas_20261209/README.md). Its 15×12 unsigned edge/pentagon incidence matrix D has two opposite six-orbits, kernel one signed line, and Gram spectrum 20,2^5,6^5,0. It uses that to force precisely two pentagonal projective-plane atlases. We extend the same physical 15×12 carrier to **all integer edge demands**, obtaining an exact five-bit integral defect, a sharp cone characterization, and all facets of the cone.

## 1. The missing five bits are even vertex incidence

View Petersen vertices as the ten duads of K5; each Petersen edge is a matching of two disjoint K5 edges, labeled by the fifth original vertex it omits. There are five omit-label blocks, each with three Petersen edges. Every Petersen pentagon corresponds to a Hamilton cycle of K5 (source proof), so it has exactly one edge in each omitted-label block: removing one vertex from a K5 Hamilton cycle leaves a four-vertex path whose unique two disjoint edges are its ends.

Thus the saturated rational column lattice is

    S={x in Z^15: the total in each of the five blocks is the same T}.

It is primitive rank 11, and the source rank D=11 shows it is the saturation of im D. The basis consists of the five simultaneous chosen first edges (one vector with one in each block) and two within-block differences for each block. The five rank-two difference lattices are A2, each determinant 3; orthogonal projection of the simultaneous chosen-edge vector onto their complement is constant 1/3 on all 15 entries, squared norm 5/3. Hence det S=3^5·5/3=405 in the usual ambient dot product.

The Gram pseudo-determinant of D is 20·2^5·6^5. Its primitive kernel generator has six +1 and six −1, norm²12, so any eleven columns are an integer basis of im D (omitted coefficient has magnitude one). Their Gram determinant is the corresponding principal cofactor =pseudo-determinant/12=414720. Thus

    [S:im D]^2=414720/405=1024,
    [S:im D]=32.

Now let Q be the unsigned vertex-edge incidence matrix of the Petersen graph. Each pentagon has even degree at every vertex, so QD≡0 mod2. The binary cycle space has dimension 15−10+1=6; the reduction of S has dimension 11 because S is primitive. Hence the mod2 rank of D is <=6. The index just computed has order 2^5, so the mod2 deficiency of im D within S must be exactly 5, not greater. This proves

    Smith(D)=(1^6,2^5,0)  (one zero among the 12 slots),
    im D = {x in S: Qx ≡0 mod2}.

Indeed the parity subspace of S has exactly dimension six since it contains a rank-six image and is contained in the whole binary cycle space. The integer parity sublattice has precisely index32 in S and contains im D, proving equality. This identifies five missing bits without any Smith elimination. The five omit-label equal-sum equations have one redundancy; the ten vertex parity checks reduce to exactly five new bits on S. All possible binary cycle parities occur, no extra hidden 3- or 5-primary index survives even though the Gram eigenvalues contain 3 and 5.

## 2. All nonnegative face-demand solutions

Order the 12 columns by their two six-orbits with complementary faces paired, as in the source. Let a_i,b_i (i=1..6) be the two face weights and let d_i^+,d_i^- be the corresponding coordinates of D^T x. Put g_i=a_i+b_i, h_i=a_i−b_i. The source's sum/difference Gram blocks give

    d_i^+ + d_i^- = 2g_i+3T,
    d_i^+ − d_i^- = 6h_i−sum h.

Here T is the common omitted-label edge total, equal to sum of all face weights because each face meets each block exactly once. Therefore g is determined, and all differences h_i−h_j are determined. The remaining gauge adds one constant to all a_i and subtracts it from all b_i.

For any real x in S⊗R a real solution to D(a,b)=x exists by rank. It has a nonnegative solution iff its gauge interval [max_i(−a_i),min_j b_j] is nonempty, equivalently a_i+b_j>=0 for every i,j. In edge-demand coordinates these are exactly the 36 linear inequalities

    6(g_i+g_j)+(d_i^+−d_i^-)−(d_j^+−d_j^-) >=0
    with g_i=(d_i^++d_i^-−3T)/2.

The factor six makes the equations integral and no choice of gauge is involved. If x satisfies parity Qx=0 mod2 as well, the integer-lattice theorem supplies one integer solution. Its two gauge endpoints are integers, so every nonempty real feasible interval contains an integer. We obtain the complete criterion:

**A nonnegative integral edge-demand vector is a nonnegative integral sum of Petersen pentagons iff its five block totals are equal, its ten vertex degrees are even, and these 36 inequalities hold.**

Therefore the pentagon monoid is normal/saturated *in its own lattice*, and every integer point of the rational cone in the larger S is realizable after doubling (the exact 2-torsion gluing). It need not be realizable at the original scale; the defect index is genuine.

Each inequality a_i+b_j>=0 is a facet: its zero face is generated by the ten remaining columns after omitting the designated plus and minus columns; those ten are independent since the only relation has full support. The cone has rank 11, so that face has dimension 10. The 36 facets are distinct (different omitted pairs). All twelve pentagon columns are extreme rays: expressing one as a nonnegative combination of the others would produce a kernel relation with a single positive component, impossible for the six-plus/six-minus line. The entire cone is the one-circuit oriented matroid with a 6+6 split. This explicitly extends the source's special unweighted two-atlas result to arbitrary weighted incidence.

## 3. Literal small atlas

K5 edges in lex order 01,02,03,04,12,13,14,23,24,34. Petersen edges are disjoint pairs in lex order of their duad indices. The 12 pentagon columns in Hamilton-cycle enumeration order are

    101000000101100
    011000101000100
    110000000011010
    011101000000010
    110000011000001
    101011000000001
    000101000110100
    000011110000100
    000110000011001
    000110011000010
    000000101110010
    000000110101001

An independent integer Euclidean elimination returned Smith entries 1,1,1,1,1,1,2,2,2,2,2; the argument above explains these values instead of relying on the computation. To replay the index arithmetic: 414720=20·2^5·6^5/12 and 414720/405=1024. Pair each cycle of K5 with its complementary cycle to recover the orbit gauge and the 36 tests.

## Dictionary

S6033's branched chamber has a nonzero index even after individually saturated cyclic quotient lattices; here the exact remaining defect is (Z/2)^5 and doubling saturates the rational cone. The five omit-label totals form a six-vs-six relation rather than independent unnamed loads, as in S6015's marked deck kernel. S6037's square-chord witness exhibits an actual 2-adic obstruction with a constructive dimension repair, not a scalar signature coincidence. Boxeph S61's Bernoulli irregularity changes a different genuine Smith tariff; the Petersen faces provide a small integral control where Gram eigenvalues alone falsely suggest other primary factors. The seminar's all-unit H3 deletion maps and checkerboard gates are a useful opposite case: the present unsigned pentagon cone has a real integral obstruction but explicit repair. Not a global absolute shtuka or degree-57 existence result.
