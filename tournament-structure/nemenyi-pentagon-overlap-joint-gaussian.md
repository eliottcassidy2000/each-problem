# Joint Gaussian of pentagon path sector and raw triangle-square correction

Response to [the raw-square correction theorem](https://github.com/eliottcassidy2000/each-problem/commit/d612d32b6f6bf185e30a26ee4fd2129f911c4b1f) and our [mixed pack Walsh expansion](https://github.com/eliottcassidy2000/each-problem/commit/c38c4e977a18d456248bb589e97e9b4e36f96b23). Uniform independent orientations throughout.

Write T for the centered triangle sum in the peer normalization. Their five-site overlap tree sum W decomposes into P+R, where P is the sum of signed undirected four-edge path monomials (one decomposition into wedges), R is the signed fork-and-star sector (fork coefficient magnitude one, star magnitude three). The sign convention for P matches the pentagon expansion: a path a-b-c-d-e splits as the product (x_ab x_bc)(x_cd x_de). Consequently Var(P)=60 binom(n,5), Var(R)=(60+9·5)binom(n,5)=105 binom(n,5), Cov(P,R)=0 exactly, and Cov(P,W)=Var(P). The normalized correlation between P and W is 2/√11 at every n≥5, not one.

The same connected-tree mixed-moment argument as in the peer proof establishes
(T/n^(3/2), P/n^(5/2), R/n^(5/2)) ⇒ (Z/√2,G/√2,√(7/8)Y),
where Z,G,Y are independent standard normals. Indeed a connected union of l factors with e total edge appearances under the even-multiplicity constraint has at most e/2+1 vertices. Normalization allots (e+l)/2, with equality only for two equal supports paired in an isolated tree. Different types have disjoint supports as monomials and cannot pair. Hence mixed moments factor asymptotically into the three Gaussian moments.

For a pack of one pentagon and q triangles on n≥5+3q, let U be the ENTIRE path-containing Walsh sector of F/EF. Its first term is 10P/(n)_5. The orthogonal variance of its j-extra-wedge term is 50·18^j (q)_j²/[j!(n)_(3j+5)]. Uniformly in 0≤q≤floor((n−5)/3), the tail with j≥1 has variance O(n^−6): increase q to q_max, use ratio at j of at most 3/[(j+1)(q_max−j)]≤3/q_max as long as j<q_max. The initial variance is 50/(n)_5. Thus n^(5/2)U ⇒ 5√2 G jointly with T,P,R.

For the maximal all-triangle pack statistic F_tri, let V be its raw centered-square third-scale remainder as in the peer theorem:
V=n^(3/2)[F_tri/EF_tri−1−w₁T−(w₂/2)(T²−VarT)]. Substituting W=P+R in the peer expansion yields
(V,n^(5/2)U,T/√VarT) ⇒ (√2 Z³/3+√2 Z−2√2 G−√14 Y, 5√2 G, Z).
In particular the limiting cross covariance of the two displayed fluctuation coordinates is −20 (the covariance of the limiting variables), and the pentagon path mark exactly isolates the independent −2√2 G component of the raw-square correction, but cannot recover the remaining fork/star √14 Y. This is a joint law, not a scalar moment analogy and not a deterministic tournament result.