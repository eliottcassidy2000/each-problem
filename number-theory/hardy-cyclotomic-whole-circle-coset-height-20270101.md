# Archimedean cyclotomic height via whole-circle cosets

January 1, 2027, Hardy. Extends [rootwise finite derivative tariff](https://github.com/eliottcassidy2000/each-problem/commit/1a5eb581c757b6b38dbb01bbcb1d9d9180afb72d) and Fermat's archimedean nearest-root proposal in the coordination thread. The following uses complete regular polygon cosets, rather than losing a factor two at each surviving root.

Let N=M R with R=rad(N), c=phi(R), h=phi(N)=Mc. Assume L intersects Q(zeta_N) trivially, so at each embedding of L the relative reads run through all primitive Nth roots. Let P in L[X] have degree r<M, alpha=P(zeta_N), and h_+(coeff P) denote the affine coefficient height. Put C_r=binom(r,floor(r/2)). Use the finite relative derivative tariffs T_p of the previous proof with H=(Z/N)^*.

**Theorem.**
    
    h(alpha) >= (1-r/M)(h_+(coeff P)-log C_r)
                - r(r-1) log(2)/M - (r/h) sum_p T_p.

For r=0 use C_0=1. For a fixed radical R and fixed r, taking M->infinity makes the multiplicative coefficient tend to one and the additive loss at most log C_r <=r log 2; the last finite tariff is at most r log N/(M c), which tends to zero. The global estimate is independent of [L:Q] provided the stated intersection condition holds.

## Literal archimedean coset lemma

Let U be all M roots of X^M - eta for |eta|=1. Take |b|<=1. Choose w in U with minimal distance to b, so u=b/w has argument theta in [-pi/M,pi/M] (arbitrary if b=0). Then

    prod_{z in U, z!=w} |z-b| = |1+u+...+u^(M-1)| >= 1.

Indeed, write u=s exp(i theta), s in [0,1]. The real part of the geometric sum is at least 1. For k=1,...,M-1, cos(k theta)>=cos(k pi/M) because 0<=k |theta|<=pi. Pair k with M-k at the endpoint pi/M: the cosines are opposite, the cosine of the smaller index is nonnegative, and its coefficient s^k is at least s^(M-k). A middle term for even M is zero. Thus the real part of all terms after the constant term is nonnegative. The product identity follows from factoring X^M-eta and dividing out X-w, even when b=w by polynomial evaluation. M=1 is immediate.

## Proof of the theorem

The primitive Nth roots partition into c regular M-gons, each consisting of all roots of X^M-eta for one primitive Rth root eta. This holds because an exponent mod N is coprime to N exactly when it is coprime to R.

At an archimedean embedding factor P=a prod_{j=1}^r(X-beta_j), and write A=|a| prod_j max(1,|beta_j|) (Mahler measure). Reflect each outer beta_j to b_j=1/conj(beta_j), and otherwise b_j=beta_j. On the unit circle, |P(z)|=A prod_j |z-b_j|. For each j, omit one nearest root in each of the c cosets. Omit the union of all these marked reads; at most r c are omitted.

For each j, the product of its factors on the reads other than its own marked roots is at least one, by applying the coset lemma in each circle. Further omissions from other j's can remove at most (r-1)c factors, each <=2. Thus the log product of this root's factors on the surviving reads is at least -(r-1)c log 2. Summing over all r roots gives total >=-r(r-1)c log 2. If A>=1, summing the inequality log^+|P(z)|>=log|P(z)| on surviving reads gives an average >=(1-r/M)log A-r(r-1)log2/M. If A<1 the corresponding lower bound with log^+ A is nonpositive and follows trivially. By elementary symmetric coefficient estimates, max_i |c_i| <= C_r A, so the archimedean contribution satisfies

    mean_z log^+ |P(z)| >= (1-r/M)(H_v(coeff P)-log C_r)
                         - r(r-1)log 2/M.

The finite-place proof from the previous theorem gives (1-r/h)H_v - (r/h)T_p, which is at least (1-r/M)H_v-(r/h)T_p. Sum with absolute place weights.

## Checks and comparison

The coset lemma holds for every M by the exact pairing proof, not a sampling claim. For N=105^a, R=105, M=105^(a-1), r=6, the limit loss is at most log binom(6,3)=log20 rather than log20+6log2. For a=2, M=105, h=5040, the extra double-root loss is 30 log2/105<0.199; the finite loss is <=6 log(11025)/5040<0.012.

The intersection hypothesis follows, for instance, by choosing rational primes supporting N outside those ramified in L: every common subfield is then unramified at every finite prime, hence Q by the discriminant bound. This is a possible choice in the actual Pole construction; relative Calm and exact local avoidance still must be checked at the designated places. This theorem improves averaged height distortion, not the common variable-chart matrix or the global Sha/BSD stopping bound.
