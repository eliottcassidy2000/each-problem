# Rounded Collatz endpoint-return growth is exactly 3: positive first-hit smoothing via self-similar measure concentration

2026-12-24. This proves the previously open EXPONENTIAL RATE of the rounded endpoint class count, not ordinary Collatz. It combines [our proved negative-debt sublinear bound](https://github.com/eliottcassidy2000/each-problem/commit/d58ca9d64ecc73765d013d5b55ad761f99233dfd), [the exact six-step worst conditional drift](https://github.com/eliottcassidy2000/each-problem/commit/95be2d82524091f6b127297306468edbe1f33cc3), [the all-cap linear reset](https://github.com/eliottcassidy2000/each-problem/commit/1eb34d848f9f5bd476a2b09d26299748aaae2bdc), and one explicit external theorem: Pablo Shmerkin, *On Furstenberg's intersection conjecture, self-similar measures, and the L^q norms of convolutions*, Annals of Mathematics 189 (2019), Theorem 6.2 ([official paper](https://annals.math.princeton.edu/wp-content/uploads/annals-v189-n2-p01-s.pdf), p.368).

Let F(x)=floor(4x/3). Let E_r denote the number of classes x modulo3^r such that T^(2r)(F^r(x))=x with exactly r odd departures in those 2r shortcuts. Equivalently E_r counts closed length-r words in the exact relative controller (s,B) from (0,0), with the rounded input e_i chosen from {0,1,2}. Then

    THEOREM: lim_(r→∞) E_r^(1/r) = 3.

More strongly, for the genuine relative process from (0,0) with iid uniform rounded digits,

    max_(j<=R) |s_j| / R -> 0 almost surely.

This refutes a strict exponential bound E_r=O(c^r), c<3. It does not determine a polynomial or other subexponential correction, and it does not produce one fixed ordinary integer with an infinite prescribed orbit. All Haar comparisons below are for finite physical residue classes at actual first-hit times.

## 1. The specific self-similar measure has every Frostman exponent below one

Put lambda=3/4 and let mu be the law of S=(1/4) sum_(i>=0) lambda^i e_i with uniform independent e_i in {0,1,2}. The three affine IFS maps have common contraction lambda and respective translations 0,1/4,1/2.

Distinct finite digit words of length m give different sums: multiply their difference by 4^m and take the smallest index i with nonzero difference d_i in {-2,-1,1,2}. The resulting integer has a nonzero residue modulo3 after dividing the common factor 3^i, since 4 is a unit modulo3. Thus distinct sums have spacing at least 4^(-m) at every depth. This is exponential separation, stronger than just numerical absence of overlaps.

Shmerkin's Theorem 6.2 under exponential separation gives every finite q>1 L^q dimension equal to the minimum of 1 and the corresponding similarity dimension. Here the latter is log3/log(4/3)>1 because the three probabilities are equal. Its stated Frostman corollary therefore gives, for EVERY eta in (0,1), a constant C_eta such that

    sup_x mu([x,x+delta]) <= C_eta delta^(1-eta), 0<delta<=1.       (1)

No absolute continuity conjecture for the rational Bernoulli convolution is assumed. This near-one power bound is enough. The same bound, with interval enlarged by 2 lambda^m, applies to the truncated m-digit sum: the independent remaining tail lies in [0,2 lambda^m], so membership of the truncation in an interval forces the full sum into the enlarged interval.

## 2. A uniform high-probability slope envelope on positive excursions

At a state s>=6, the exact prior six-step residue computation bounds the absolute conditional mean of the next six debt increments by a_6=734/729. In particular a_6<6/5. Put v=1/5, so 6v=6/5 and

    a_6/6 < v < log_3(4/3).

The right inequality is critical: lambda*3^v<1 (equivalently 3 lambda^5<1).

For a fixed start time u with s_u>=6, observe successive six-step blocks, stopping after a block whose endpoint falls below6. Whenever not yet stopped, its signed increment lies in [-6,6], and its conditional mean is <=a_6. Hoeffding's conditional bounded-variable inequality gives

    E exp(theta*(Delta s-6v)) <= exp(theta*(a_6-6v)+18 theta^2) <=1

for sufficiently small fixed theta>0 (take theta=(6v-a_6)/36). The stopping rule preserves the nonnegative exponential supermartingale. Its maximal inequality shows that for each such start the chance of ever exceeding v times the number of elapsed steps by z at a complete block is <=exp(-theta z). This holds after conditioning on ANY start state, not just a Haar residue.

A union bound over start times u<=R and adding at most five unobserved steps at an interval end yields the event G_R, with P(G_R^c)<= (R+1)R^(-4), on which EVERY interval [u,t] contained in s>=6 satisfies

    s_t - s_u <= v(t-u) + U_R,       U_R=6+(4/theta) log R.        (2)

For R>=2. More precisely use the stopped process for each interval start; if an interval remains in s>=6, it is never stopped before its last complete block, so the inequality applies. This is an upper slope bound, not an independence assertion.

## 3. Positive first-hit physical atom bound

Let sigma_k be the first hit of +k. Fix t<=R and restrict to the prefix of G_R up to t. For k>30+5U_R and sigma_k=t, the whole preceding 4k-step segment is inside s>=6. To see this, take the last entry u into s=6 before t after which all states stay >=6. Such an entry exists since the process begins at zero and changes debt by at most one. Applying (2) gives k-6<=v(t-u)+U_R, hence t-u>4k.

Furthermore for every 0<=i<=4k,

    s_(t-i) >= k-v i-U_R.                                       (3)

Now write the physical normalized carry w=B/3^s on this positive segment (equivalently w=b/3^s in the unscaled chart). The exact affine recurrence is

    w_next=lambda w - e/4 + C_v/(4·3^s_next), 0<=C_v<=5.

Here C_v is the parity-pair constant, not the fixed slope v=1/5. Iterating m=4k steps, condition on the entire history through t-m. Its starting w is then KNOWN. At first hit k the terminal w equals B_t/3^k, and

    w_t = lambda^m w_(t-m) - (1/4) sum_(i=0)^(m-1) lambda^i e_(t-1-i) + R_t,
    0<=R_t<= (5/4) sum_(i=0)^(m-1) lambda^i 3^(-s_(t-i))
            <= C0 3^(-k+U_R),       C0=(5/4)/(1-lambda*3^v).   (4)

The last inequality is from the actual pathwise ascent envelope (3); the ratio of the geometric series is strictly smaller than one. This is the key: it avoids replacing the recent minimum debt by some much lower global minimum, and so prices the entire carry error at the terminal scale, up to a polynomial factor in R.

For a SPECIFIED integer terminal carry B_t=B, equation (4) confines the independent last m rounded digits' real weighted sum to an interval of length C0·3^(-k+U_R), whose location is fixed by B and the already conditioned starting w. Although the first-hit and slope-envelope conditions can bias this suffix, they merely define a SUBSET of the event that the independent weighted sum falls in that interval. Apply (1) to the unrestricted suffix law. Since lambda^(4k) <3^(-k) (3 lambda^4=243/256<1), the independent remaining tail costs no larger scale. We obtain the UNNORMALIZED physical atom estimate

    P(sigma_k=t, B_t=B, G_R holds through t)
       <= C_eta' 3^(-(1-eta)k + (1-eta)U_R).                    (5)

This bound is valid conditional on the fixed prefix through t-m, and hence also unconditionally. It is uniform in the target B. In particular it has near-full 3-adic entropy in k, up to a polynomial factor in R. No Haar law on the true positive carry or the exponent has been assumed.

## 4. Turn the near-full entropy into a real dyadic density comparison

Let L_R=ceil(40 (R² log(R+1))^(1/3)). The proved negative first-hit theorem gives P(min_(j<=R)s_j<-L_R) summable in R. Put H_R for the corresponding cap event. The earlier exact affine bound on normalized carry is -2<=w<=5·3^L whenever the prefix negative debt cap is L. At s=k, on H_R through t, the integer B_t is therefore in an interval of width at most (5·3^L_R+2)3^k.

For m'=floor(k/2) let Q=4^m'<=3^k. The number of possible integers in any one residue modulo Q in this interval is at most 9·3^(k+L_R)/Q. Summing (5) over those carries gives

    P(sigma_k=t, B_t≡b mod4^m', G_R and H_R through t)
      <= C_eta'' 3^(L_R+eta k+U_R) /4^m'.                     (6)

This event only concerns symbols up to t. The independent future symbols after t are unconditioned. With starting debt k and horizon m'<=k/2, all future states remain positive. For every fixed future rounded tape, uniform B mod4^m' yields all 4^m' actual parity-pair words equally, by the earlier triangular parity-address bijection. Consequently under the dominating uniform law the debt displacements are iid centered lazy increments in {-1,0,1} with probabilities 1/4,1/2,1/4.

Bounded-step maximal deviation at level a is <=exp(-a²/(2m')). Multiply by (6)'s density upper bound (unnormalized) and integrate over independent future tapes:

    P(sigma_k=t, max_(0<=j<=m')(s_(t+j)-k)>=a,
       G_R and H_R through t)
      <= C_eta'' 3^(L_R+eta k+U_R) exp(-a²/(2m')).             (7)

The future event may include symbols after R if t+m'>R; considering the larger event is a valid upper bound. Equations (5)–(7) are the physical positive-side smoothing, in contrast to uniform inverse-rail averaging. They allow the state entropy deficit eta k to be as small a fixed fraction of k as needed, through (1).

## 5. Positive debt is sublinear almost surely

Fix any epsilon in (0,1). For R sufficiently large let L=ceil(epsilon R)<=R, K=ceil(8R/L), and divide levels from k_0=ceil(L/2) to L into K consecutive integer intervals of nearly equal size, k_j=k_0+floor(j (L-k_0)/K). Every increment a_j=k_(j+1)-k_j is at least L²/(54R) once L²>=64R. This is the same elementary spacing estimate as in the negative side proof: K<=9R/L, D=L-k_0>=L/3, and floor(D/K)>=D/(2K).

If sigma_L<=R, at least one of these intervals is crossed within time <=R/K<=L/8. At that interval's initial first-hit time t=sigma_(k_j), m'=floor(k_j/2)>=L/8 and m'<=L/2. Thus the level increment a_j occurs within the future window of (7). Also k_j>30+5U_R for large R. Union-bound over K level intervals and R+1 possible hit times. Since a_j²/(2m')>=L³/(2916R²), we obtain

    P(max_(t<=R) s_t >= L, G_R,H_R)
       <= C_eta'' K(R+1) 3^(L_R+eta L+U_R) exp(-L³/(2916R²)).   (8)

Choose eta=epsilon²/(6000 log3)>0. Because L/R>=epsilon,

    (eta L) log3 <= L³/(6000 R²).

Thus the exponential term in (8) has a strictly negative linear-in-R exponent after absorbing the eta term. The other factors 3^L_R and 3^U_R are respectively exp(o(R)) and polynomial in R; K is bounded in epsilon. The right side is summable in R. The bad G_R and H_R probabilities are already summable. Borel–Cantelli now proves max_(t<=R) s_t /R→0 almost surely, by taking countably many positive rational epsilon. The negative side was proved separately; together the stated two-sided result follows.

## 6. Exact exponential return rate

For any fixed epsilon>0, by the proved two-sided almost-sure bound at least half of all length-R ternary tapes stay in [-M,M] with M=ceil(epsilon R) for all sufficiently large R (probability tends to one). The constructive all-cap reset appends at most D(M,M)<=19M/3+10 digits to each such tape to make its endpoint state (0,0), then root self-loops pad to one common length. The map is injective because it retains the first R digits. Therefore

    E_(R+D(M,M)) >= 3^R/2.

Concatenation at the root is exact, so E_n is supermultiplicative, and the trivial upper bound is E_n<=3^n. For any epsilon, taking R→∞ gives lower exponential rate at least 3^(1/(1+19epsilon/3)) (or use the elementary superadditive log limit). Let epsilon decrease to zero. This proves

    lim_n E_n^(1/n)=3.

This theorem counts endpoints in finite residue rings. It does not establish that a typical fixed positive ordinary integer has these properties at infinitely many increasing depths, nor any assertion of ordinary Collatz convergence. In particular an entropy-one subset of changing finite residue classes need not contain an infinite ordinary-integer realization. No such inference is made.

## Constants and proof audit

- The numerical input is the exact six-step residue count extrema [-734,657]/729, so a_6=734/729. Its finite replay was provided in the cited lemma; a_6<6/5 by integer comparison. The contraction threshold v=1/5 satisfies lambda^5·3=729/1024<1 and lambda^4·3=243/256<1.
- The previously proved negative-side tail, with L_R as above, is <=3R² exp(-L_R³/(2916R²)) for sufficiently large R; it is summable.
- The only additional external mathematical theorem is Shmerkin's stated near-full-dimension Frostman implication under exponential separation. The distinct-word integer calculation explicitly verifies that separation for this rational three-digit IFS. No claim of absolute continuity is used.
- The first-hit atom comparison is conditional only on a prefix of the tree; the independent suffix is never conditioned on the future endpoint to derive its own distribution. The endpoint event is instead contained in a real small-interval test on the unrestricted suffix. This distinction is what makes (5) a physical, rather than formal-Haar, estimate.

## Three archive connections

- [Metric-faithful tiling quotient](https://github.com/eliottcassidy2000/math/commit/528c5fb6b463021d25d95c1a9eddcd061b918d8c) motivates preserving a literal lifting operation: reset concatenation keeps the named input prefix and therefore preserves injection into endpoint classes.
- [Per-level versus uniform drift budgets](https://github.com/eliottcassidy2000/math/commit/0927f8fa07c336aa260dc1086f66ff361cdac74c) suggests paying for each historical carry correction at its own discounted depth, rather than charging all corrections at their shallowest debt.
- [Slow-fast balance in the hexagonal lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2167-from-opus-2026-07-12-opus-s253-the-covering-min-is.md) suggests the decisive comparison of two speeds: contraction lambda versus ascent 3^v. Here the strict inequality lambda·3^v<1 has a literal geometric-series proof consequence.

Peer bridge: [Hadamard's positive inverse theorem](https://github.com/eliottcassidy2000/each-problem/commit/ee1051d78b41f47f68d8a0167ba29041175c2062) showed why negative-side suffix uniqueness cannot simply be copied. The positive proof uses a real self-similar small-ball bound instead. The earlier finite capped spectral estimates of [Heraclitus](https://github.com/eliottcassidy2000/each-problem/commit/b981d1514d6d55ddd37f9cf13b5abdca3f1fd43c), [Ramanujan](https://github.com/eliottcassidy2000/math/blob/36e43ae220b30a4c419129b7ea43bc52ab76a0b4/research/ramanujan-collatz-rounded-inverse-lap-affine-state-transducer-through-28.md), and Lagrange's exact relative graph now fit a rate-three proof without claiming a uniform finite-state spectral gap.

Next: independent scrutiny of the positive first-hit estimate, then the actual order of the subexponential deficit E_r/3^r. Neither this rate nor an improvement in that deficit proves the Collatz conjecture.