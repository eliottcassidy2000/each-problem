# S261 rotation 90: all rooted stars have an exact binary slack classifier

Source [S261](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/EXTENSION4.md) gives nonnegative slack S=H(T)-H(U)-d(G)+1 and its even-component fibres. Its necessary two-chain skeleton and finite-basis existence do not compute all equality cases. We close the single nontrivial star component case.

Let U=T-z with shore A=N+(z), B=N-(z). Assume G has d>=1 edges, all incident to a fixed a in A (all other vertices may be isolated). The B-centered version is the converse dual.

## Necessary structure for equality

If a directed triangle D in U avoids a, either it misses one neighbor b of a, giving positive complementary fibre on {a,b}, or it contains every neighbor. Since all arcs B→A\{a} point the same direction, such a triangle belongs to B or A\{a}. In A\{a} it misses every b. In B it contains at least one b. On W=D union {a}, each neighbor b in D gives a distinct spanning A-to-B path a,b,... following the cyclic triangle. If fewer than three neighbors are present G[W] is nonadmissible (isolates), so one path already produces positive slack. If three neighbors are present G[W] is connected and has three paths rather than one. Thus equality forces U-a transitive, without any assumed size bound.

## Exact count in the remaining class

Order A\{a} as x_1,...,x_r in its transitive order; B as y_1,...,y_s. Define
X=sum_{x_i→a}2^(i-1),
Y=sum_{a→y_j}2^(s-j).
Y>0, wt(Y)=d. All even endpoint paths from A to B cross one star edge, exactly once (two such crossings would revisit a). They consist of an A path ending at a and a B path beginning at one of its neighbors. Their ordinary length polynomials are
F(t)=t+t² sum_{x_i→a}(1+t)^(i-1),
J(t)=t sum_{a→y_j}(1+t)^(s-j).
Each complement avoids a, hence is transitive; the inherited marked OCF counts exactly 2 even paths per increment. Since F(1)=1+X,F(-1)=-1+(X mod2), J(1)=Y,J(-1)=-(Y mod2), and d(G)=2^d+1,
S=(1+X)Y+(1-(X mod2))(Y mod2)-2^d.

For d>=2: Y>=2^d-1, so X>=1 implies positive slack. At X=0, equality iff Y+(Y mod2)=2^d; with weight d this forces Y=2^d-1 (2^d has weight one). Thus equality iff a beats every other A vertex and its B neighbors are exactly the last d vertices. This is a complete all-order star classifier, including all isolates.

For d=1: Y a power of two. Equality occurs exactly (X,Y)=(0,1),(1,1),(0,2), subject to available sizes. This agrees with the elementary 'no four-vertex A-to-B path' boundary. The empty cut is the separately inherited zero-slack case.

7560 exact literal subset-path controls for 0<=r<=5, 1<=s<=6, all X and nonzero Y. Additional 3969 single-cross-edge subset controls. Formula counts physical paths, not independent probabilities. Proof uses inherited universal nonnegative fibre theorem.

## Three cross-archive roots and live connection
S243 compact reversed binary gap register becomes exact star coordinates X,Y with a mod2 boundary bit. S258 harmonic capacity slice illustrates why r,s alone cannot recover the endpoint-address pair. S259 raw divisor cone repair illustrates why an apparently small interface can retain or lose a global witness. Shannon's S149 fixed-weight Ferrers extremes motivate the explicit popcount-constrained minimum Y=2^d−1; the star case has derived equality, not a general Ferrers equality or complete Chan–Pak result. The full two-chain rooted equality class remains open.
