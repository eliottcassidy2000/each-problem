# S6375: Exact random-shore variance of the balanced return cofactor

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_twelve_return_arcs_20261130/README.md), pinned 2026-11-30.

Status: proved in the stated model.

Fix an n×n return matrix X in the archived balanced-cut formula. Let C=(per X with one row and column deleted), P=per X, e=sum X. For independent uniform random internal tournaments on the two shores put a=lower outscore, b=upper inscore and z=1+a,w=1+b. The source gives B_n=z^T C w+[n(n+2)−e]P. Write μ=(n+1)/2, Π=I−11^T/n. Both z,w have mean μ1 and covariance nΠ/4: independent arc signs contribute variance (n−1)/4 on the diagonal and covariance −1/4 for each pair. Let Z=z−μ1,W=w−μ1. The centered B_n decomposes into three mutually orthogonal random terms μZ^TC1, μ1^TCW, Z^TCW (independence and zero means). Hence
Var(B_n | X)= μ² n/4 (||ΠC1||²+||ΠC^T1||²) + n²/16 ||ΠCΠ||_F².
Also E B_n=μ² sum C + [n(n+2)−e]P. This is exact for every fixed X and all n≥2. Zero variance iff C is a scalar multiple of the all-ones matrix: decomposing C by the two complementary projections shows all three nonconstant blocks vanish iff these three squared terms vanish. The mixed centered term vanishes iff the double-centered cofactor matrix is zero, i.e. C_ij is a sum of a row and a column potential. In contrast to the unmarked total permanent, this exact variance retains row, column, and interaction registers separately. It does not replace the physical orientation census or imply either target is realizable.
