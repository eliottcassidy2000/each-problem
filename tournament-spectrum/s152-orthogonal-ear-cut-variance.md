# S152: orthogonal ear-cut variance and exact flat-rank criterion

Source: [S152](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S152.md), especially cut_moments, ear and cut_realizability. New extension: a nonnegative three-part variance certificate, including a criterion for an entire rank to give the same response. This is not global tournament spectrum coverage.

Let c be its integral directed-cut carrier, d(S)=(F(S)-H)/2, k_ij=c_ij+c_ji, b_i=sum_j(c_ij-c_ji), W=sum_{i<j}k_ij. For n>=4 decompose the symmetric edge array

    k_ij = mu + u_i + u_j + R_ij   (i!=j),
    mu=2W/[n(n-1)], u_i=(deg_i-2W/n)/(n-2).

Then sum u=0 and sum_{j!=i} R_ij=0 for every i. This is a uniquely determined decomposition, independent of choice of integral carrier. The imbalance b is also intrinsic to F. For a uniformly random r-subset S, let L_i=((n-2r)u_i+b_i)/2 and Q(S)=sum_{i<j in S}R_ij. Directly expanding the cut gives

    d(S)=mu*r(n-r)/2 + sum_{i in S}L_i - Q(S).

The last two summands have mean zero and covariance zero. Indeed for a fixed residual edge ij the expectation of its inside indicator times the sum of L over S is (P2-P3)(L_i+L_j), where Pj=(r)_j/(n)_j. Summing annihilates it by zero row sums.

Write A=sum_{i<j} R_ij^2. The sum of products R_e R_f over distinct unordered adjacent edge pairs is -A, by squaring zero row sums. The disjoint-pair sum is A/2 by squaring total sum zero. Thus E Q^2=(P2-2P3+P4)A. The linear contribution has variance (P1-P2)sum L_i^2. Therefore EXACTLY

    Var_r d = r(n-r)/[4n(n-1)] sum_i ((n-2r)u_i+b_i)^2
            + r(r-1)(n-r)(n-r-1)/[n(n-1)(n-2)(n-3)] A.

Var F is four times this. Averaging complementary ranks cancels the mixed term: it separately charges degree asymmetry, direction imbalance and residual two-port geometry. At balanced rank only imbalance and the residual survive. The older fixed-rank second-moment difference follows by subtracting these identities.

**Flat-rank theorem.** For 2<=r<=n-2 all ear responses in rank r agree iff R=0 and b=-(n-2r)u. For two distinct internal ranks, flatness forces u=b=R=0, i.e. constant pair weights and balanced carrier. For n>=5 two internal ranks suffice. Conversely these conditions make every rank flat. Rank one and rank n-1 are weaker because the quadratic residual is invisible there; they can both be flat without interior flatness.

In particular a nonzero named two-port residual cannot be hidden in any internal layer by directing the carrier differently. Its smallest variance contribution is the explicit coefficient above, reached as a carrier identity whenever the linear component vanishes. A zero current alone does not ensure a zero residual. This is analogous to reflection quotient shell bits surviving zero net current, and to S145 matching partner contrast surviving a one-port summary; the identity quantitatively separates them. S147 square-sum triangle marks likewise distinguish two endpoints from their gap alone, while S148 Pell birth plateaus hide individual births: the present rank-flatness certificate identifies when complete cancellation is actually possible.

Verification: 990 random-carrier/rank controls (n=4..9, 30 integer carriers each) enumerating every r-subset and comparing the displayed variance to direct cuts, all within 1e-8 floating evaluation. The proof is exact for all n, including zero coefficients at outer ranks. No claim that arbitrary carriers are realizable as tournaments or that small variance rules out gaps in a spectrum.
