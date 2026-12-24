# Rotation 490 — S86: the writhe observer has an exact Krawtchouk law

[Historical S86](https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e) compares the even and odd Fibonacci strands with H and the labeled writhe. It reverses the Fibonacci parity signs in its prose despite the correct numerical negative-index table: F_{-j}=(-1)^{j+1}F_j means odd indices are symmetric, even indices antisymmetric. For tournaments, H is indeed converse-even and writhe converse-odd, but that does not imply statistical independence or that two scalars span their full subspaces.

## Exact conditional mean and variance

On the uniform labeled tournament let N=binom(n,2), X_e=1 for arcs forward in the natural order and -1 otherwise, W=sum X_e (writhe), and P=H/mu where mu=n!/2^(n-1). For integer w with N+w even, set a=(N+w)/2, b=N-a. Let A(n,d) denote Eulerian numbers (permutations with d descents). Then

    E[H | W=w] = sum_(d=0)^(n-1) A(n,d) (a)_(n-1-d) (b)_d / (N)_(n-1).

Indeed a specified ordering requires n-1 distinct arc bits, of which d are negative; under the uniform fixed-weight condition its probability is the corresponding hypergeometric ratio. There is no independence assumption.

A second exact expression uses Krawtchouk polynomials. Define S_j=sum_(|F|=j) hat P(F), with Fourier characters product X_e; let K_j(W)=sum_(|F|=j) product X_e, symmetric in the bits. For any particular j-set F, its conditional expectation given W equals K_j(W)/binom(N,j). By orthogonality, E K_i K_j=delta_ij binom(N,j). Thus

    E[P | W]=sum_(j even) S_j K_j(W)/binom(N,j),
    Var(E[P | W])=sum_(j>=2 even) S_j²/binom(N,j).

The sums S_j are read directly by the mean under iid biased arcs:

    sum S_j t^j = (1/n!) sum_d A(n,d)(1+t)^(n-1-d)(1-t)^d.

This supplies exact finite formulas at every order by Eulerian recurrence (no tournament census). Converse implies Cov(H,W)=0, but W² is visible.

## Leading signal and an explicit fourth coefficient

Use the [exact signed forest Walsh law](https://github.com/eliottcassidy2000/each-problem/commit/54f9db2f29bc0665626b1a4396effcb05215a1ea) at fugacity two. A single 2-edge path has normalized magnitude 2/(n)_2; on each named triple the signed sum of its three wedges is -1 (one increasing path positive, two V orientations negative). Hence

    S_2=-(n-2)/3,
    Cov(P,W²)=2 S_2=-2(n-2)/3.

Here W²=N+2K_2(W) exactly. Thus H and writhe are not independent at any n>=3, despite their different converse sectors.

At degree four the possibilities are one 4-edge path or two disjoint 2-edge paths. On a named five-set the sum of reference signs of unoriented Hamilton path traversals is (1-26+66-26+1)/2=8, by the five-site Eulerian distribution and even path reversal. On six sites there are 10 unordered partitions into triples; each product of the signed wedge sums equals 1. Therefore, for n>=5,

    S_4 = [16 binom(n,5)+40 binom(n,6)]/(n)_4
        = (n-4)(5n-13)/90.

The conditional variance has the sharper expansion

    Var(E[P|W]) = (n-2)^2/[9 binom(N,2)]
                   + ((n-4)(5n-13))²/[90² binom(N,4)]
                   + O(n^-6).

Proof: for fixed k the contributing degree-2k forest with c nontrivial paths uses 2k+c vertices, c<=k. There are O_k(n^(2k+c)) such supports, each with magnitude 2^c/(n)_(2k), hence |S_(2k)|=O_k(n^k); its symmetric projection energy is O_k(n^(-2k)). For k=3,4,5 this is O(n^-6) or smaller. For k>=6 use orthogonal projection contraction and the [uniform all-degree Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), which bounds the full omitted energy by O(n^-6). This proves the stated remainder.

Combining with Var(P)~2/n gives the sharp leading writhe explained-variance fraction

    Var(E[P|W])/Var(P) ~ 4/(9n).

So the two parity strands are not independent, but the whole writhe observer becomes asymptotically ineffective for explaining Hamilton fluctuations: its leading read is already W². Adding W to H adds at most log2(N+1) information bits, not a positive edge-rate, by [S79 entropy law](https://github.com/eliottcassidy2000/each-problem/commit/2c0b195bdf25f969115ca9c08c7fa968350eb8ae). None of these statements claims the joint register reconstructs a labeled tournament.

## Exact replay

Eulerian recurrence A(n,d)=(d+1)A(n-1,d)+(n-d)A(n-1,d-1), A(1,0)=1. Coefficient extraction from the biased expectation confirms S2 and S4 exactly at n=3..12 (S4 zero for n<5). For example at n=5 S2=-1,S4=2/15; at n=6 S2=-4/3,S4=17/45. Direct finite checks can compute the conditional mean by grouping all arc masks by weight, or by summing the hypergeometric expression above. The proof is all-order; only the rate is asymptotic.

Connections: [S86 signed Fibonacci strand correction](https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e), [S245 binary chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S245.md), [hidden mixed directions](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md). Compare [peer Ito/Bernoulli period support](https://github.com/eliottcassidy2000/each-problem/commit/180092a4552905d3082bc18a8da9b61d33486a54): orthogonal decomposition gives a precise observer, not an assertion of independence between nonlinear functions. The [peer ballot inverse](https://github.com/eliottcassidy2000/each-problem/commit/f6c7be079d4f8c5a5cf589a4edbf75097c0be4bf) likewise retains named coefficients; projecting onto writhe discards nearly all such named information. No unrestricted Chan–Pak or Gilbreath proof.
