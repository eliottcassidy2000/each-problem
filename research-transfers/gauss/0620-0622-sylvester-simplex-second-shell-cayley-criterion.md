# Transfer 620–622: the Sylvester simplex’s second Hamming shell

This extends the [Hadamard deepest-corner theorem](https://github.com/eliottcassidy2000/each-problem/commit/71d7140261d73029410399d35c01ed56f957509c) for Sylvester matrices. It concerns cube vertices, not a second maximum on the continuous cube.

Let V=F_2^m with N=|V|>=4. The normalized Hadamard rows on V punctured at zero are the characters. Extend a sign corner f by f(0)=1 and let D={x:f(x)=-1}. On V form the ordinary simple Cayley graph with edge x~y iff x+y lies in D. Its eigenvalues are lambda_a=sum_(d in D)(-1)^(a·d). At a!=0 the Walsh sum W_f(a)=-2 lambda_a; at zero W_f(0)=N-2|D|. A punctured row has inner product W_f(a)-1 with the corner, so the nearest Hamming distance is (N-max W_f)/2. Therefore the exact second shell at distance N/2-2 is equivalent to

    |D| >= N/2-2, every nonprincipal lambda_a >= -2,
    and either |D|=N/2-2 or some nonprincipal lambda_a=-2.

The deepest shell is W_max=2 instead. The degree condition is essential; discarding the principal Walsh coordinate would incorrectly allow small generator sets lifted from proper subspaces.

## A better second-shell family than antipode neighbors

Take a direct decomposition V=U⊕W with |U|,|W|>=4. The sparse rook generator D0=(U union W) minus {0} gives a graph with principal eigenvalue |U|+|W|-2 and nonprincipal eigenvalues |U|-2, |W|-2 and -2. Use the *complement operation at the sign-vector level just on a suitable translated bent construction*, or, more directly, use the exact degree condition above for this rook generator itself. It qualifies directly only when |U|+|W|-2>=N/2-2, which for these dimensions occurs at |U|=|W|=4. For unbounded dimensions the following independent lift preserves the degree condition.

For any four-dimensional quotient V→F_2^4, choose a nondegenerate quadratic Boolean function q with q(0)=0 and set f(x)=(-1)^q on the quotient. Pulling f back directly would scale its nonzero Walsh coefficients by N/16 and is not a second-shell construction. Instead, choose a four-dimensional subspace B and a quadratic bent f_B on B. Define f on V by f_B on B and by the restriction of an antipodal character off B. Choose that character to be trivial on B and nontrivial on V if V differs from B; at zero use f_B(0)=1. Equivalently,
    
    f(x) = -chi(x) + 1_B(x)(f_B(x)+1).

For each character eta of V the correction term has Walsh coefficient W_(f_B)(eta|B) + 16·1[eta|B trivial], while the background is -N on eta=chi, zero otherwise. This observation isolates a serious obstruction: when N>16, some character other than chi restricts trivially to B, so the 16 term gives a positive coefficient at least 12. Thus this tempting four-dimensional bent patch does **not** lift the second shell. Likewise the uncorrected sign lift and generator lift above both fail (for different registers).

A true family in all dimensions is provided by an antipode's one-coordinate neighbors. These have W_max=4: starting from -chi with f(0)=1, all nonexceptional Walsh coefficients are 2 and flipping one punctured bit changes each by ±2, with a positive change in at least one nonexceptional coordinate. The exceptional coordinate never exceeds 4. For m>=3 these neighbor sets are disjoint since distinct antipodes are Hamming distance N/2 apart.

## Exact first non-neighbor shell

At N=16 every nondegenerate quadratic q with q(0)=0 gives W values ±4 (square the sum and translate by its difference variable; only the zero difference survives). It is therefore on the second shell, and cannot be a one-flip neighbor of an antipode because those have one Walsh entry 4-N=-12. There are 28 nondegenerate alternating forms in dimension four: the first nonzero linear row has seven choices; after normalization to (0,1,0,0), two entries are free and the remaining lower-right off-diagonal entry must be 1. Each form has 16 quadratic refinements with constant zero. This gives 448 bent corners, plus the 240 antipode-neighbors. Independent Walsh enumeration of all 32768 corners gives exactly 688 in this shell, with raw Walsh multisets (-12 once,0 eight times,4 seven times) and (-4 six times,4 ten times), respectively. The same census gives 56 second-shell vertices at N=8, all neighbors.

Fresh archive roots: [Cayley rational-coordinate gate](https://github.com/eliottcassidy2000/math/commit/8116d71fde0779d5c2d518fffce9bd4d7fd02e78) motivates preserving the exceptional coordinate (the graph construction uses a different meaning of Cayley); [trace-moment ghosts](https://github.com/eliottcassidy2000/math/commit/1402defccec269f7f45f9ecc2e0116076ad39573) act as necessary checks, but the signed spectral minimum is the exact reader; [heat kernel at logarithmic times](https://github.com/eliottcassidy2000/math/commit/c3b3ab2eba9e9151d9725a0d59e25ffc3a341394) gives an exact discrete time register here: Tr(exp(-log(2) A)) is dyadic rational because Cayley eigenvalues are integers, without assuming all tournament flip spectra are rational. Atlas A01. Next cursor: 623.
