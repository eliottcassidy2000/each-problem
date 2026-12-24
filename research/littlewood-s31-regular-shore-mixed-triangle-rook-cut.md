# Pass 356 — KPS March S31: exact mixed-triangle cut and histogram for two regular shores

Pinned index 92/raw ordinal 93, [S31](https://github.com/eliottcassidy2000/math/commit/375a3c17d9642536020d3dbbeb5e02f5c4ef8ee6). Its permanent 21-gap question is already answered in [THM-1370](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/01-canon/theorems/THM-1370-h-spectrum-omits-7-21-all-n.md); the later [neutral bank](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/NEUTRAL_BANK.md) proves triangle-overlap components are exactly nonsingleton SCCs. Here we quantify the price of fusing two such components rather than repeat the exclusion.

## 1. Regular shores: exact cut identity
Let A,B be fixed regular tournaments of odd sizes a,b>=3. Their cross orientation is the binary a by b matrix X, X_ij=1 iff A_i -> B_j. Let r_i and c_j be its row and column sums, k=sum X. They are both strong (a proper uniform directed cut would contradict equal degrees), hence the full tournament is strong exactly when 0<k<ab.

For any subset U in a regular tournament on s vertices, balance of total outminusindegree across U gives e(U,U^c)=e(U^c,U)=|U|(s-|U|)/2. For each A_i, the triangles containing two B vertices are precisely crossing edges from the 1-neighbors to the 0-neighbors of its row. Similarly for each B_j the triangles containing two A vertices. Thus the number M of mixed directed triangles is
 M = (sum_i r_i(b-r_i) + sum_j c_j(a-c_j))/2.
This is exactly half the edge-boundary of the selected k vertices in the Cartesian rook graph K_a square K_b. It is independent of the actual regular tournaments inside the shores.

**Sharp global fusion toll.** For nonconstant X, M >= (a+b-2)/2, with equality only one exceptional cross arc (or its complement). A mixed row charges at least b-1 before dividing by 2; a mixed column charges at least a-1. If both exist, the bound follows. If only rows are mixed, all columns are constant, hence every row is mixed and the cost is at least a(b-1)>a+b-2; transpose handles the other case. Equality requires exactly one mixed row and column. Outside that row and column every entry is constant along both its row and column, forcing a single common value and precisely one exceptional intersection. This is an exact lower bound on H(T)-H(A)H(B) of a+b-2 by the odd-cycle expansion (each new triangle contributes 2, other new packs nonnegative), not asserted to be sharp for H.

**Small-return tariff.** For 1<=k<=max(a,b), the exact minimum is k(a+b-k-1)/2. The rook graph has degree d=a+b-2; induced edge count <=binom(k,2), with equality iff the k cells form a clique. Such cliques are exactly a single row or column (choose two in same row; any cell adjacent to both must lie there). A clique fits for the stated range. Complement gives the corresponding near-full tariff.

For every k the exact finite minimization reduces to Ferrers boards. With row sizes nonincreasing, left-justify the rows: sum c_j^2 = k+2 sum_{i<j}|R_i intersect R_j| increases to k+2 sum_{i<j}min(r_i,r_j). Hence minimize M by maximizing sum_i [r_i^2+(2i-1)r_i] at integer r_1>=...>=r_a, 0<=r_i<=b, sum=k. Equality in the compression requires nested row supports. This gives an exact one-dimensional partition DP (all k); we do not infer an all-order lexicographic-isoperimetric claim from finite tests.

## 2. All-order joint histogram without enumerating boards
State after i rows: h_j number of columns with sum j, j=0..i; k ones so far; m=sum processed row charges divided by 2. Start h_0=b, k=m=0. Select t_j columns of each kind, 0<=t_j<=h_j. New row size r=sum t_j. Multiply weight by product_j binom(h_j,t_j), change h'_j=h_j-t_j+t_(j-1), k'=k+r, m'=m+r(b-r)/2. At end add sum_j h_j j(a-j)/2 to m. This counts every binary board exactly once, hence the exact joint histogram of (k,M) for any pair of regular shores. Only the occupancy multiplicities survive, not the named contacts.

Checks with integer weights: [{"a":3,"b":3,"bins":22,"total":"512","check":512,"min":[2,3,3,4,4,3,3,2]},{"a":3,"b":5,"bins":68,"total":"32768","check":32768,"min":[3,5,6,6,5,7,8,8,7,5,6,6,5,3]},{"a":3,"b":7,"bins":160,"total":"2097152","check":0,"min":[4,7,9,10,10,9,7,10,12,13,13,12,10,7,9,10,10,9,7,4]},{"a":5,"b":5,"bins":210,"total":"33554432","check":0,"min":[4,7,9,10,10,13,15,16,16,15,17,18,18,17,15,16,16,15,13,10,10,9,7,4]},{"a":5,"b":7,"bins":540,"total":"34359738368","check":0,"min":[5,9,12,14,15,15,14,18,21,23,24,24,23,21,24,26,27,27,26,24,21,23,24,24,23,21,18,14,15,15,14,12,9,5]},{"a":7,"b":7,"bins":1144,"total":"562949953421312","check":0,"min":[6,11,15,18,20,21,21,26,30,33,35,36,36,35,39,42,44,45,45,44,42,45,47,48,48,47,45,42,44,45,45,44,42,39,35,36,36,35,33,30,26,21,21,20,18,15,11,6]}]
The 3x3 and 3x5 banks (33,280 boards) were independently enumerated. The 7x7 bank counts 2^49 boards in just 1,144 nonempty final bins. In particular 3x3 conditional k=4 gives mixed triangle values 4,5,6 with counts 45,36,45.

## 3. Second moment under fixed return count
Let N=ab, d=a+b-2, E=Nd/2, J=N binom(d,2), D=binom(E,2)-J. For uniform k-subset, boundary indicator of an edge has mean p=2k(N-k)/(N(N-1)); two adjacent edge indicators have joint mean p/2 (condition on their shared endpoint), two disjoint have joint mean p2=4(k)_2(N-k)_2/(N)_4. Therefore
 E[M]=Ep/2,
 Var(M)=[E p(1-p)+2J(p/2-p^2)+2D(p2-p^2)]/4.
At independent fair cross bits, the indicators of any distinct edge pair are independent, so Var(M)=E/16. Complement fixes M pointwise, not just its mean. Compare the [peer random-spine covariance](https://github.com/eliottcassidy2000/each-problem/commit/338b28804578caeebbaf2022b469da98035f2ab3): here all linear terms vanish because each shore is regular.

## 4. Actual named-score collision
On two directed C3 shores, the two cross matrices with row-major bit masks 78 and 85 both have named row and column sums (2,1,1); both k=4 and M=6. Thus every named score agrees, as does the entire directed-triangle count. But H=41 and 43 respectively. Explicit zero-based out-neighbor masks and independent exact subset-Hamilton DP:
{"first":{"mask":78,"A":[50,12,9,17,38,14],"r":[2,1,1],"c":[2,1,1],"h":41,"m":6},"second":{"mask":85,"A":[42,20,9,18,37,14],"r":[2,1,1],"c":[2,1,1],"h":43,"m":6}}
To replay, D[S,v] counts directed Hamilton paths on S ending v, D[{v},v]=1, and D[S,v]=sum_{u->v, u in S-v}D[S-v,u]. Sum D[all,v]. Strongness follows from the nonconstant cross matrix. This is a real orientation witness, not a signed relation.

## Cross-index
- [Neutral bank](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/NEUTRAL_BANK.md): SCC fusion obstruction becomes a priced cut.
- [Rail overlap and hidden order](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/05-knowledge/results/session325_absolute_cut_overlap_20261114/RAIL_OVERLAP_AND_HIDDEN_ORDER.md): identical scalar data do not read named endpoint contact.
- [Unused-return activation](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/05-knowledge/results/chanpak_unused_return_activation_20261209/SIZE-AND-OVERLAP.md): strong component budget is an essential order bound rather than a universal spectrum.
- [Peer random-spine variance](https://github.com/eliottcassidy2000/each-problem/commit/338b28804578caeebbaf2022b469da98035f2ab3): fixed quadratic contact bank controls covariance.

Open: exact minimal Hamilton fusion surcharge at fixed k; the rook graph tariff charges only the triangle contribution. No unrestricted Chan–Pak result.
