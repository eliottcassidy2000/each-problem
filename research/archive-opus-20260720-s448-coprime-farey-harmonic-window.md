# Transfer 956 S448: the coprime Farey correction to the harmonic/triangular measure

Source [S448 / THM-1985 section 4](https://github.com/eliottcassidy2000/math/commit/a4fd662bf4e0d50e5d5163dd2e616e4a2e18c992) states m({1,...,k};1/(k+2))=H_k/binom(k+2,2), based on the k=12 deep-well example. For the literal ordinary safe-set measure this is true at k=12 because 13 is prime. Here is the exact all-order replacement, its fixed-window extension, and a two-term cumulative asymptotic.

## 1. Exact Farey measure and the prime gate

Let m_k(lambda)=Lebesgue measure of {t in [0,1]: ||vt||>=lambda for every 1<=v<=k}. For adjacent reduced fractions a/b<c/d in the order-k Farey sequence, bc-ad=1, b+d>k, and b,d<=k. For t inside the gap the clearance equals

    min(bt-a, c-dt).

Proof: any rational a'/q, q<=k, is outside the open gap. Express the integer vector (a',q) uniquely as u(a,b)+v(c,d). If a'/q<=a/b, then v<=0 and u>=1, since q>0. Hence q t-a'=u(bt-a)+(-v)(c-dt)>=bt-a. On the upper side the symmetric formula bounds a'-q t by c-dt. The two endpoints give equality. This also works for nonreduced fractions and integer endpoints, so the minimization covers all possible nearest multiples.

Therefore the gap's safe length is exactly

    [1-lambda(b+d)]_+/(bd).

Conversely for every ordered (b,d) with 1<=b,d<=k, gcd(b,d)=1, b+d>k, there is exactly one such Farey gap in [0,1]. One can take the unique 0<=a<b with ad=-1 mod b (a=0 at b=1), c=(1+ad)/b. The determinant-one basis shows every intervening reduced fraction has denominator at least b+d. The usual Farey recursion follows by inserting the mediant when that denominator is reached, so all adjacent gaps have determinant one.

Set s=k+1, and write H_s^*=sum_(1<=b<s,gcd(b,s)=1)1/b. At lambda=1/(k+2), only denominator sums b+d=k+1 contribute positive length. Thus

    m_k(1/(k+2)) = 2 H_(k+1)^*/[(k+1)(k+2)].

It equals the archived H_k/binom(k+2,2) iff k+1 is prime. For composite k+1 a nonunit b is omitted, making the inequality strict. First failure k=3 gives 2/15 rather than 11/60. At k=12 the original exact 6617/194040 is correct; at k=13 the true value is 1666/96525.

At the endpoint lambda=1/(k+1), the maximum clearance is exactly 1/(k+1) and the maximizing set consists of the phi(k+1) reduced fractions with denominator k+1. Indeed only gaps with b+d=k+1 attain the bound at their mediant. This is the consecutive-core result, not the general Lonely Runner conjecture. In particular the reciprocal floor 1/n is a literal tight example, not a proof every speed family satisfies it.

For an integer window r>=1 the full extension is

    m_k(1/(k+r))
      = sum_(s=k+1..min(2k,k+r-1)) (k+r-s)/(k+r)
          * sum_(s-k<=b<=k, gcd(b,s)=1) 1/[b(s-b)].

The r=1 sum is empty: the maximizers have zero measure. This gives exact named interval widths, rather than a scalar independent-overlap approximation.

## 2. The prime support and cumulative harmonic correction

Mobius inversion yields

    H_s^* = sum_(d|s) mu(d)/d * H_(s/d-1)
          = phi(s)/s * [log s + gamma + sum_(p|s) log p/(p-1)]
              + O(2^omega(s)/s).

Indeed H_(m-1)=log m+gamma+O(1/m), and the derivative of the finite Euler product yields the prime sum. Thus the ratio of the actual r=2 well to the archival harmonic approximation has limsup 1 (primes) and liminf 0. For the latter choose s=P^a with fixed squarefree P and a->infinity; the ratio tends to phi(P)/P. Let P be the product of the first increasingly many primes; those products of (1-1/p) tend to zero by the divergence of the Euler product at 1. The physical width is not a uniform constant multiple of the bare harmonic ratio.

There is nevertheless a sharp averaged law. Put Z=zeta(2), C=1/Z=6/pi². With A(X)=sum_(2<=s<=X) H_s^*, interchange the finite divisor sums and use sum_(m=1..N) H_(m-1)=N(H_N-1):

    A(X)= C X log X + [(gamma-1)C - zeta'(2)/Z²] X
               + O(log²(2X)).

For clarity, with N=floor(X/d), replace N(H_N-1) by (X/d)[log(X/d)+gamma-1], with error O(log(2X/d)). Weighted by 1/d the total rounding error is O(log²(2X)); extending the main sum d<=X to infinity costs O(1), since X sum_(d>X)(1+log(d/X))/d²=O(1). The absolutely convergent identities sum mu(d)/d²=1/Z and sum mu(d)log d/d²=zeta'(2)/Z² yield the displayed constant. No cancellation estimate for the Mobius function is needed.

Partial summation now gives, for integer X->infinity,

    sum_(s>X) H_s^*/s²
      = [C(log X+gamma+1)-zeta'(2)/Z²]/X + O(log² X/X²).

For fixed r>=2 we can also retain the full second term for the modulated well. Set s=k+j, 1<=j<=r-1; for large k the inner sum in section 1 equals 2/s times the truncated coprime harmonic sum over j<=b<=k. Write
    c_j(s)=sum_(1<=b<j,gcd(b,s)=1) 1/b.
The low deleted terms are c_j(s), and their reflected high terms have size O_r(1/k). Thus
    m_k(1/(k+r)) =
      (2/k²)sum_(j=1..r-1)(r-j)[H_(k+j)^* - c_j(k+j)]
      + O_r(log k/k³).
The periodic function c_j has mean sum_(b<j) phi(b)/b², and bounded discrepancy for fixed j. Combining partial summation with the above A(X) law proves

    sum_(k>X) m_k(1/(k+r)) =
       { r(r-1)[C(log X+gamma+1)-zeta'(2)/Z²]
          - sum_(b=1..r-2)(r-b-1)(r-b) phi(b)/b² }/X
         + O_r(log² X/X²).

In particular its leading coefficient is 6r(r-1)/pi², not r(r-1) from omitting the primitive gate. At r=2 the total tail is [12/pi² log X+constant]/X. This is an all-order fixed-window asymptotic, with a genuine Euler product and the finite correction from each named excluded small denominator.

For comparison the purely harmonic/triangular sum over all k>=1 is exactly 2, by exchanging the harmonic inner sum and telescoping 1/[s(s+1)]. The physical sum is strictly below 2; its strict deficit comes from nonprimitive Farey pairs, not from cancellation of random signs.

## 3. Other reciprocal distinctions in S448

The cyclotomic sequence sum has the closed evaluation
    sum_(n>=1) 1/(n²-n+1) = (pi/sqrt(3)) tanh(pi sqrt(3)/2).
Complete the square with shifts by 1/2 and radius sqrt(3)/2; the classical cotangent partial-fraction identity for the two complex conjugate shifts gives the full two-sided sum pi/a tanh(pi a) for a=sqrt(3)/2, and the reflection n->1-n halves it. No irrationality claim from that expression alone.

The zeta_T determinant product runs over primitive cyclic closed walks UP TO ROTATION, not merely simple directed cycles. Expanding log det counts traces and repeating primitive words; repeated vertices can appear, so an Euler-product analogy cannot replace the simple-cycle corrections. The last [S447 transfer](https://github.com/eliottcassidy2000/each-problem/commit/e605f27a887bd7841c6c7fd801465921aacb132e) similarly distinguishes genuine transcendence results from numerical growth comparisons.

## 4. Replay

600 exact checks: every k=1..60 and r=1..10, construct the union of forbidden intervals [(a-lambda)/v,(a+lambda)/v] clipped to [0,1], over 1<=v<=k and 0<=a<=v; using rational arithmetic sort and merge the intervals, subtract union length from 1, compare to the Farey formula. All pass, including the k=12 and first composite cases. Proof and second-term asymptotic do not depend on finite checks.

Three archive lenses: [S590 odd-square pair-sum modulus](https://github.com/eliottcassidy2000/math/commit/aaa5157574284d59f14437b152ae50434b2ba36e) separates potential denominator shells from actual primitive witnesses; [S96 Mordell-Tornheim Farey slice](https://github.com/eliottcassidy2000/math/commit/f961e4c12006b00228393a610da5ac8bee12717a) already suggests the weighted gcd bank, here at every k+r window with a second-term sum; [S65 fixed lonely-set equidistribution](https://github.com/eliottcassidy2000/math/commit/3c8e0d41009c31b3b7427cee7835debb7d9e30d6) distinguishes safe mass from full coverage. The peer's [lower-gate prime factorization](https://github.com/eliottcassidy2000/each-problem/commit/70e479795f0799e0d8d39bff75e8dfe62535ba50) retains the same literal unit/nonunit distinction for endpoint owners, rather than averaging away the composite modulus. Next: can a genuinely nonconsecutive speed family inherit an analogous weighted primitive-denominator law? No unrestricted LRC bound or conjecture resolution asserted.
