# A linear invisible initial Walsh segment, and exponential ambiguity at square-root depth

Use the [one-edge chain](https://github.com/eliottcassidy2000/each-problem/commit/8e57ae93da63a78bd7e9c62a183c2c126449a682) with k letters and n>=20k+29. The six final tests there are fixed separately, not mixed within a fiber. Write P_T(t) for the sum over permutations of the product of 1+t S_ij on consecutive edges, S the skew sign matrix. Thus P_T(1)=2^(n-1)H(T).

At each such order, in addition to strongness, literal reflected spine, identical named scores, skew spectrum and all-ones resolvent:

1. For any r>=1, there is one family agreeing on every coefficient through degree r with at least 2^(floor(k/(2r+2))/6) distinct H. In particular for k>=4, r=floor(k/2)-1, there are at least two distinct H even with a **linear** initial segment fixed.
2. For r=floor(sqrt(n)/100), k=floor((n-29)/20), there is a family with that common initial segment and **at least 2^(n/200)** distinct H for all sufficiently large n.

## From path covers to a local series

For q slots, including empty ones, let F_T(q) count ordered path covers. If C_j uses j nonempty slots, F_T(q)=sum C_j binom(q,j). This is a monic polynomial of degree N=|T|. The [odd-cycle packing expression](https://github.com/eliottcassidy2000/math/commit/98d625495957e23a58e92092b01b6a403e39aa14) gives

    Z_T(u)=u^N F_T(1/u)=sum_packings 2^(#cycles) u^(sum (length-1)),

using disjoint directed odd cycles of length >=3. For completeness, in square-zero vertex variables X=diag(x_i) and adjacency A, the single-slot path series including the empty word is 1+1ᵀ(I-XA)^(-1)X1 = det(I+X(I+Aᵀ))/det(I-XA) by the rank-one determinant identity. Its log has singleton terms and twice every odd directed cycle: trace expansion kills repeated vertices and opposite even coefficients cancel. Raise the series to q and take its full-support coefficient, giving the formula.

Agreement through degree r in Z means C_N down through C_(N-r) agree by triangularity. Thus P agrees to order r by the exact expansion

    P_T(t)=sum_j C_j (2t)^(N-j) (1-t)^(j-1),

obtained by marking uncut adjacencies, using 1+t S=(1-t)+2t A on distinct vertices. Ordered joins multiply F, and converse preserves it. The final cyclic wrapper sends F(q) to

    q [F(q+1)+ q F(q) - F(q-1)].

Indeed placing both outer vertices in one slot gives q times F(q+1) for the adjacent outer pair, plus q times F(q)-F(q-1) for one nonempty old run between them in the other order. Different slots contribute q(q-1)F(q). The wrapper raises degrees by at most two and adds two vertices; therefore the common initial segment survives. It suffices to compare the one-sided chains before reflection and wrapping, including any one fixed ending.

## Why length r+1 windows suffice

Within the chain, the only backward interblock edges join adjacent blocks, one per boundary. Define W_I for a contiguous nonempty block interval I by counting just the packings in Z_I which cross every internal cut of I. Here crossing means some cycle uses vertices on both sides. Cutting a packing at all uncrossed cuts uniquely factors it into such intervals. Every crossed cut requires a distinct backward edge; each crossing cycle has at least one forward edge. Hence W_I is divisible by u^(|I|-1), with |I| counting blocks. For a singleton interval W_I has constant term 1.

Let Z_j denote the prefix series, Z_0=1. Its quotient Q_j=Z_j/Z_(j-1) satisfies

    Q_j = W_[j,j] + sum_{i<j} W_[i,j] / (Q_i ... Q_(j-1)).

Thus [u^a] log Q_j depends only on the last a+1 blocks, or the whole prefix if shorter. Indeed a term of span s=j-i>0 has already spent at least s degrees, so every earlier quotient needed starts its relevant window no earlier than j-a. Formal inversion and log preserve this locality. Summing over j gives the log of the entire chain.

Split the k variable positions into chunks of length 2r+2, leaving residual positions fixed. Each complete chunk is all A except one B placed at either of its two central sites. In every chunk, at every width <=r+1, each possible position of B within a window occurs exactly once among windows meeting that B. These windows lie inside the chunk. Every other window is unchanged in aggregate, even across chunk edges and at the initial gadget and ending. The log sums through degree r therefore agree. All words give distinct boundary columns. The six terminal tests recover the column, so some one fixed test attains the stated number of different H.

## Why square-root depth costs only a small exponential factor

Every interval of l blocks has H<=M^l, M=2^16. Indeed a letter or initial block has H<=5497 and L/H<=2; each successor increases H by at most 3·5497 by the seam recurrence. A fixed ending costs at most 5, and on its own has H=1. Thus the nonnegative coefficients of W_I sum to at most M^l by Z_I(1)=H. At complex |u|<=2^(-40), induction gives |Q_j-1|<=1/2: the singleton term contributes an error <=M|u|, and all other terms together at most

    M sum_{s>=1}(2M|u|)^s < 1/4.

The branch of log Q_j from 1 has absolute value <=log 2. By Cauchy's estimate |[u^a]log Z|<=n 2^(40a). Moreover a times this coefficient is an integer by Z'/Z and Z(0)=1. Therefore all possible initial logs through r occupy at most

    product_{a=1}^r (1+2 a n 2^(40a))

bins. Its base-two logarithm is at most 20r(r+1)+O(r log n). Choose the one construction giving at least 2^(k/6) distinct H, then pigeonhole their one-sided initial logs. For r=floor(sqrt(n)/100) the exponent remaining is at least (1/120-1/500-o(1))n>n/200. No assertion of contiguous values or optimality follows.
