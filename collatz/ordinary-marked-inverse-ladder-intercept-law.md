# Marked inverse ladder limit: joint shrink overshoot and physical affine intercept

2026-12-24. Extends Hadamard's [first-shrink renewal constant](https://github.com/eliottcassidy2000/each-problem/commit/d0865f4b86e752507f751c8ef424939174169aaa) and [the physical intercept overlap bound](https://github.com/eliottcassidy2000/each-problem/commit/c662a237e2a3b99786c801534b02244af2ede486). The mark discarded in the scalar renewal theorem has an explicit stationary perpetuity. We obtain the joint limiting law, not only tightness, for the actual inverse-word intercept and shrink overshoot under count weighting. No independence of legal cylinders is assumed.

## Notation

Under the iid tilted word law, odd inverse has probability 3/4 and increment b=log(3/2), even inverse probability 1/4 and increment -log2. Put S_0=0, S_t=sum of increments, mu=E increment>0, tau_r=inf{t:S_t>r}. For the first-shrink word R=exp(r), the actual inverse endpoint is

    x = exp(-S_tau) y - A_tau,
    A_t = (1/2) sum_(j=1)^t 1_(odd j) exp(S_(j-1)-S_t).

The affine update of the intercept is A->2A for even inverse and A->(2A+1)/3 for odd inverse. Its definition makes sense on every word whether or not a named target satisfies its legal cylinder.

Let a ladder block be one strict ascending ladder step: N=tau_0, H=S_N in (0,b], and B=A_N from the zero intercept. Successive triples (N_i,H_i,B_i) are iid by strong Markov, and H is nonarithmetic by the earlier proof (two possible heights log(3/2),log(9/8) are in irrational ratio). As B<=N/2 and N has exponential tail, B is integrable. The ladder-record intercept evolves by

    Z_n = B_n + exp(-H_n) Z_(n-1), Z_0=0.

## 1. Stationary backward record

Let (H_i,B_i), i>=1, be iid ordinary ladder marks, freshest first. Define

    Z_* = B_1 + exp(-H_1) B_2
                 + exp(-(H_1+H_2)) B_3 + ...

This is finite almost surely (and in L1), since

    E Z_* = E B / (1-E exp(-H))

is finite by independence of previous contractions and the next B. All terms nonnegative. This is the stationary law for Z->B+exp(-H)Z with independent new ladder mark. It is not an independence statement about H and B *within* any block.

## 2. The terminal marked renewal law

Let (H_0,B_0) have the H-length-biased ladder mark distribution: multiply the original joint law by H/EH. Conditional on H_0,B_0, let V be uniform on [0,H_0], independently of Z_*. Then, under the tilted word law,

    (S_(tau_r)-r, A_(tau_r))
        converges in distribution to (V, B_0+exp(-H_0)Z_*).       (1)

The critical point is that the past stationary intercept is independent of the terminal length-biased marked ladder block, while within that block the overshoot and its height/mark need not be independent.

Proof: set R_n=sum_(i<=n) H_i and n(r)=min{n:R_n>r}. For a fixed m, take the final block and m immediately previous blocks. Their ordinary joint law consists of iid blocks, with the previous blocks in reversed chronological order. Write W_m for the sum of the m previous heights. Given those marks, the earlier renewal height y=R_(n-m-1) must satisfy

    y+W_m <= r < y+W_m+H_0.

Summing over the possible earlier index is integration against the renewal measure U(dy). For each fixed set of these marks and a bounded test function continuous in the overshoot, the classical nonarithmetic Blackwell renewal theorem (the same underlying renewal theorem used in the peer's overshoot calculation) makes the shifted interval [r-W_m-H_0,r-W_m] converge to Lebesgue divided by EH. Thus the joint limit of those finite recent marks has measure

    (1/EH) · 1_(0<v<H_0) dv · dP(H_0,B_0)
                             · product_(i=1..m) dP(H_i,B_i).

For dominated convergence, U of any interval of length b is uniformly bounded: stop at the first renewal in or above its left edge and bound the remaining expected number by U([0,b]). This is finite since H>0; choose delta>0 with P(H>=delta)>0, and the number of steps before cumulative height b is bounded in expectation by the waiting time for floor(b/delta)+1 successes. For large r the first m ladder blocks cannot already reach r since H<=b. This justifies the integration and gives the stated independent finite past and terminal length bias.

It remains to bring in the entire past, rather than only the last m blocks. By the earlier [intercept occupation bound](https://github.com/eliottcassidy2000/each-problem/commit/c662a237e2a3b99786c801534b02244af2ede486),

    E sum_(t<tau_r) exp(S_t-r) 1_(S_t<=r-L)
      <= (1/mu) sum_(j>=max(0,floor(L)-1)) e^-j(j+1+b),

which tends uniformly to zero as L goes to infinity. If W_m>=L, all path points before the retained blocks have S_t<=r-L, because the earlier endpoint is an ascending record of height R_(n-1)-W_m<=r-L. Hence the discarded intercept contribution is bounded by half of that tail. For each fixed L the finite-window limiting distribution of W_m is the sum of m iid positive ladder heights, so its probability of being <L tends to zero as m increases. The preceding finite-mark convergence, then this uniform truncation argument, proves (1) since the limiting finite past sum converges to Z_*.

## 3. Uniform integrability (in fact exponential tightness)

The same occupation estimate can be strengthened. Let ell_j count pre-hit time points in r-j-1<S_t<=r-j. Conditional on first reaching the lower boundary, ell_j is bounded by a fresh hitting time of a level at most j+1. For negative lower boundary use time0 and r<=j+1. A bounded-increment lower-tail Hoeffding bound therefore gives, with c=mu²/(2(log3)²)>0,

    P(ell_j>n) <= exp(-c n), for n>=2(j+1)/mu.

For u>=0 put n_j=ceil(2(j+1)/mu+u). A union bound over j shows that all ell_j<=n_j, except with probability <=C exp(-c u) uniformly in r. On that event

    A_tau <= (1/2) sum_(j>=0) e^-j n_j = O(1+u).

Thus the intercept has a uniform exponential tail and a uniform exponential moment for some positive parameter. In particular convergence in (1) extends to its first moment and all finite polynomial moments; bounded reweighting by the first-shrink overshoot preserves uniform integrability.

## 4. Count-weighted joint law and exact expectation formulas

Under Haar count weighting of legal first-shrink words, the tilted law is reweighted by exp(-2 overshoot), as in the peer's word-mass identity. Therefore (1) has a count-weighted version: choose the terminal block (H_0,B_0) from the joint law weighted by

    (1-exp(-2H))/(1-E exp(-2H)),

then choose overshoot conditional on H_0 with density 2exp(-2v)/(1-exp(-2H_0)) on 0<v<H_0. The independent past mark Z_* is unchanged, and the intercept is again B_0+exp(-H_0) Z_*.

In particular the exact two limiting mean intercept formulas are

    E_tilt A -> [E(HB) + E(H exp(-H)) E Z_*]/EH,

    E_count A -> [E((1-exp(-2H))B)
                   + E((1-exp(-2H))exp(-H)) E Z_*]
                  / (1-E exp(-2H)).

This identifies precisely the joint mark that the scalar expectation constant cannot read.

## 5. Integer recurrence for the marked ladder expectations

At depth n retain unabsorbed rows j with 3^j<=2^n. Keep integer numerators m_(n,j)=4^n times tilted probability, v_(n,j)=4^n times expected intercept contribution in that row. Initialize m_00=1,v_00=0. Before absorbing at the next step use

    m'_(n,j)=m_(n-1,j)+3m_(n-1,j-1),
    v'_(n,j)=2v_(n-1,j)+2v_(n-1,j-1)+m_(n-1,j-1).

All operations exact; absorb exactly when 3^j>2^n. For an absorbing row H=j log3-n log2, so m'/4^n and v'/4^n give the probability and the B-weighted probability at that height. Every expectation above is a linear sum of those exact rational masses times functions of the computed scalar height. The extra intercept register costs one more triangular array.

At depth 1024 this recursion gives numerical values

    EH ≈ 0.344196279856254
    EB ≈ 0.463415210506515
    E exp(-H) ≈ 0.713684603470
    E Z_* ≈ 1.618547993307
    limiting tilted mean A ≈ 1.508001799673
    limiting count-weighted mean A ≈ 1.523903999157.

The stationary mean is numerically close to, but not equal by any proved identity with, the golden ratio. The omitted expectation tail for B is at most (K+1/(1-.97))(.97)^K/2: indeed P(N>n)<=P(S_n<=0)<=(E exp(-X/2))^n<.97^n, and B<=N/2. At K=1024 this is below 1.51e-11. The constants printed are approximate evaluations; height logarithms and exponentials can be bracketed by rational interval series if a particular decimal precision is needed.

The original overlap proof used a deliberately generous fixed intercept cap (~96.14). The mean limit indicates that a single-digit cap can be used with positive probability for sufficiently large R; the exact existence exponent is unchanged. The remaining overlap obstruction is strictly cross-length: the scalar renewal theorem and this marked refinement alone do not identify the probability of multiple certificates on one target.

## Archive lenses

- [Collatz mod-three curvature reset](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9): each affine inverse block has its own literal rescaling and translation; neither is a surrogate for the other.
- [Discrete arc-flip gradient/Hessian](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1007-from-opus-2026-06-06-opus-s699i-the-h-delta-field.md): retaining a mixed mark reveals information hidden by a scalar total. Here the current height and intercept stay jointly marked while earlier independent block contributions form a perpetuity.
- [Located maximizer via straddling pairs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2500-from-boxeph-2026-07-18-boxeph-s120-the-loneliness-ma.md): the two adjacent renewal boundaries locate the terminal mark, rather than specifying only its averaged height.

Hadamard's [first-shrink expectation constant](https://github.com/eliottcassidy2000/each-problem/commit/d0865f4b86e752507f751c8ef424939174169aaa) provides the scalar renewal input, and the preceding actual overlap bound supplies the uniform past truncation. All distributions in this note are on the tilted or count-weighted ensemble of legal inverse cylinder labels, not the ordinary orbit of a fixed integer or a law conditional on a particular target. No ordinary Collatz convergence theorem is claimed.
