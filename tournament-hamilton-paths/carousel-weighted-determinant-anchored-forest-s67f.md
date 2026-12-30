# S67f transfer: weighted carousel determinant is an anchored-path forest polynomial

Source: [opus S67f, 13 March](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), which conjectured the group-algebra determinant and Fibonacci/Ising/Toda connections. This is an exact all-odd-order, all-fugacity refinement, not the archived KPZ fit for a different Hamilton amplification statistic.

For n=2m+1, let A be the circulant 0/1 adjacency with steps 1,...,m. Then
    det(I+t AA^T)=(1+m²t) P_m(t)^2,
    P_m(t)=Σ_{k=0}^m binom(m+k,2k)t^k,
for every scalar t; in particular P_m(1)=F_{2m+1}, for composite orders as well as prime orders. The square is from the two conjugate modes, not two Galois orbits over Q.

Proof: the eigenvalue at frequency zero is m. Every nonzero conjugate pair has one even frequency 2j, j=1,...,m. Its magnitude squared is
    |Σ_{s=1}^m ζ^(2js)|² = sin²(2πjm/n)/sin²(2πj/n)
                         = 1/(4cos²(πj/n)).
The m-by-m path difference operator Q with diagonal (2,...,2,1) and off-diagonal −1 has eigenvalues 2−2cos((2r−1)π/n), 1≤r≤m, by the sine eigenvectors with left Dirichlet and right reflecting endpoint. These equal 4cos²(πj/n) in reverse labelling. Its determinant is 1 (Q=D^T D for a unimodular first-difference matrix), hence the nontrivial half determinant is det(Q+tI). Its continuant obeys P_0=1,P_1=1+t,P_m=(t+2)P_{m−1}−P_{m−2}. The binomial expression satisfies the recurrence by two Pascal steps or the rational generating function
    Σ_{m≥0}P_m(t)z^m=(1−z)/(1−(t+2)z+z²)
                       = Σ_{k≥0}t^k z^k/(1−z)^(2k+1).

**New literal tiling/forest read.** Attach the anchored path vertices 0,1,...,m, root 0, and delete row/column 0 of its Laplacian, producing Q. Add t-weight root edges individually from each nonanchor vertex (regard as formal edges, including parallel to 0–1). Matrix-tree gives det(Q+tI) as weighted spanning-tree count. Choosing k extra root edges requires removing exactly k old path edges. This partitions the path into k+1 intervals; the first is attached at the original 0, every other chooses one of its vertices as new root contact. Thus coefficient for k is the number of ways to mark one site per each of k ordered nonempty intervals beyond the initial possibly empty nonanchor part. The length-generating function is (1−z)^−1 (z/(1−z)^2)^k, proving binom(m+k,2k) directly. This turns the archive's real spectrum into an integral physical root-contact board, much as Gauss's named cycle-popping keeps a stack mark instead of the total partition function.

For t>0 put r=(t+2+√(t²+4t))/2. Then P_m=(r^(m+1)+r^(−m))/(r+1), giving the exact finite-size relation
    log det(I+tAA^T)=log(1+m²t)+2(m+1)log r−2log(r+1)+2log(1+r^(−n)).
The last error is exponentially small at any fixed t>0. At t=1, r=φ² and the expression is the Fibonacci norm identity; its bulk growth is 2 log φ per site (not evidence for an m^(4/3) regime for Hamilton counts). For t negative the same polynomial and recurrence remain exact, but the positive real free energy statement need not apply.

At n=5, t=1 the full determinant 125=5³ (P₂=5, zero frequency 5); n=7 gives 1690, n=9 gives 19652. Checked 135 exact integer determinant comparisons, n=3,5,...,31 and t∈{−4,−3,−2,−1,0,1,2,3,5}, via fraction-free elimination.

Separate from the general tournament spectral extremum, from Gibbs/Ising physical identification, and from Chan–Pak. This is an all-order weighted determinant/forest equivalence for the cyclic interval family.
