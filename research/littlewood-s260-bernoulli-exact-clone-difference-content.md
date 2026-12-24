# S260: exact universal clone-difference content and the Bernoulli/Fermat bridge

Pass 166/5413, 2026-12-24. Source [S260 prime/Carmichael clone invariance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session260_quasiperfect_chanpak_20261111/bridges/RESEARCH.md). This archived source ALREADY has the alternating transitive exterior probe T_r with leading coefficient (r−1)!, including its use for a prime/Carmichael test. It therefore anticipates that physical probe in our recent S253 transfer; credit the original archive explicitly. Our earlier S253 result identifies the full coarsest modular contextual weighted jet for arbitrary factors, beyond the source's clone test. Here we use both to prove a stronger exact integer ideal for any TWO transitive clone sizes, with a sharp exceptional dyadic digit.

## 1. Actual graph gcd, not scalar resemblance

For rooted tournament (T,v), let h_v(n)=H(T[v←TT_n]), n>=1. Given distinct positive clone sizes a<b, define

    G(a,b) = gcd over every finite actual rooted tournament T of
             h_v(b)−h_v(a).

The inherited skeleton expansion is h_v(n)=sum_k c_k(T,v) F_k(n), where F_k(n)=k! S(n,k) is the ordered-cover profile of a transitive block. By the free internal excursion permutation, (k−1)! divides c_k. Conversely the alternating probe T_k (one hole and 2k−2 ordered a_i,b_i exterior vertices) has top coefficient exactly (k−1)! and no larger terms, as proved in archived S260 and the S253 universal-context extension. The bare first coordinate F_1=1 is constant. Taking integer combinations of successively higher probe differences by triangular subtraction proves

    G(a,b) = gcd_(2<=k<=b) (k−1)! [F_k(b)−F_k(a)].

This gcd is attained as an ideal, not asserted to equal any single nonzero graph difference. Probe order at most 2b−1 suffices. We compute it completely.

Write d=b−a. Then

    G(a,b) = 2^eta * product_(p odd prime, p−1 | d) p^min(a,1+v_p(d)),

    eta = min(a,2)               if d odd,
          min(a,3+v_2(d))        if d even.

In particular universal clone congruence modulo any integer M is exactly M|G(a,b). The odd-prime exponents are the same as the scalar power-difference ideal. The physical contextual receiver may gain exactly one extra 2-adic bit; it never gains more.

## 2. Proof of the local exponents

Let f(j)=j^b−j^a for nonnegative integer j; f(0)=f(1)=0. Then F_k(b)−F_k(a)=Delta^k f(0), by the ordinary finite-difference formula. All common scalar divisors therefore divide every weighted coordinate.

For odd p, if p−1 does not divide d, choose a nonzero residue generator j<=p−1. Then f(j)!=0 modp. If every weighted coordinate vanished modulo p, for k<=p−1 the factor (k−1)! is a unit; Newton inversion up to j would force f(j)=0, contradiction. Thus no such p divides G.

If p−1 divides d, for each unit j modulo p, Fermat and lifting the exponent give v_p(j^d−1)>=1+v_p(d). For p|j, v_p(f(j))=a*v_p(j)>=a. Thus every f(j) is divisible by p^e, e=min(a,1+v_p(d)), so every weighted coordinate is. These bounds are sharp already on the small scalar bank: j=p has v_p(f(p))=a; j=p−1 is a unit with v_p((p−1)^d−1)=1+v_p(d), using even d and the expansion around -1 (p odd). For either witness j<=p, Newton inversion uses k<=p, where (k−1)! remains a unit. If the weighted gcd had higher valuation, both scalar reads would have higher valuation, contradiction. This proves exactness, including p=3.

For p=2, put s=1 when d is odd and s=2+v_2(d) when d is even. The minimum scalar valuation on odd j is s, attained at j=3, by the elementary 2-adic lifting formula; at even j the minimum is a, attained at2. The difference at k=2 is exactly f(2), with v_2=a, because f(0)=f(1)=0. Every k>=3 has extra factor2 in (k−1)!, and v_2(Delta^k f)>=min(a,s). Therefore the weighted minimum is at least min(a,s+1). If a<=s the k=2 probe realizes this lower bound. If a>s, at k=3,

    Delta^3 f(0)=f(3)−3f(2)

has valuation exactly s, so the weighted k=3 coordinate has valuation s+1. Together with k=2 it gives precisely min(a,s+1). This proves the dyadic formula. All primes beyond d+1 fail the odd prime criterion, so the displayed finite product is exact.

A useful finer statement: at an odd prime p, all modular tests for the clone pair are decided by the alternating probes of order at most 2p−1. At p=2, just T_2 and T_3 suffice at EVERY exponent. The finite local test is a physical observation bank, not an integer target constructor.

## 3. Bernoulli denominators are exactly the universal clone content

Take a=1, b=n>=2. All exponents are one, hence

    G(1,n) = product_(p prime, p−1 | n−1) p.

For odd n>=3 this is exactly the denominator of B_(n−1), by the classical von Staudt–Clausen theorem, already used in the repository's [THM-4838](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4838-von-staudt-clausen-as-reciprocal-sum-thresholds-orbifold-euler-characteristics-triangle-groups-2-3-p-and-the-twelve-behind-the-owners-sets.md). For even n, the only such prime is2, so G=2. The original S260 condition n|G(1,n) is exactly prime/Carmichael, now a consequence of the full integer ideal.

This makes the old [Bernoulli fixed point 6→42→1806→1806](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/bernoulli-fixed-point.md) a sequence of literal graph contents:

    G(1,7)=42, G(1,43)=1806, G(1,1807)=1806.

The last equality follows by checking all divisors of1806, as in the corrected historical note, not merely by knowing that1807 is composite. The original chain's correction about the false universal Sylvester analogy is respected. This is a bona fide operation-based dictionary: the denominator measures every universally preserved congruence of a physical transitive clone substitution, rather than simply appearing as a matching numeral.

For n=2^h+1 the odd primes in G(1,n) are precisely Fermat primes 2^(2^j)+1 with 2^j<=h. Indeed such a prime has p−1 a power of2 dividing2^h; if its exponent has an odd divisor>1, the usual factorization of x^odd+1 makes p composite. Thus the Fermat-prime question is equivalent to eventual stabilization of this dyadic sequence of graph contents at

    2*3*5*17*257*65537 = 8589934590.

The five known primes give this value at h=16, and h=32 adds no prime (F_5=2^32+1 composite). No assertion is made about all larger h; this is an exact reformulation, NOT a proof that there are exactly five Fermat primes. Similarly n=25 gives G=2730=2*3*5*7*13, the von Staudt–Clausen prime bank of B24 from the older Riesel/Niemeier theme.

## 4. Actual dyadic extra digit and controls

G(5,7)=48, while the scalar power-difference ideal has 2-adic valuation3 rather than4, and odd part3. G(5,6)=4 whereas the scalar ideal is2. In both cases the extra factor2 is due to physical internal-excursion permutations; all legal contexts are unable to see the missing bit. This is a new exact bridge of S253's contextual compression, not a generic statement that every Bernoulli quotient has an extra bit.

Exact DP: F(0,0)=1, F(n,k)=k(F(n−1,k−1)+F(n−1,k)). Using arbitrary-precision integers, compared the displayed prime-product formula with the weighted gcd for every 1<=a<b<=80 (3,160 distinct pairs). Examples 6,30,42,2730,1806,4,48 all match. No finite scan is used in the proof.

Archive roots: original corrected Bernoulli fixed-point reflection, THM-4838 denominator/triangle-group threshold, S260 alternating strong probe, S253 exact weighted jet. Riemann S174 finite-prime avoidance is a different physical construction: this theorem identifies ALL unavoidable congruence divisors for a fixed transitive clone change. It does not prove that the ideal gcd can occur as one actual difference, universal exact coverage, or Fermat-prime finiteness.

Historical attribution: the triangular top-coefficient probe was explicitly present in archived S260, even though it was not in the earlier S253 packet. Its use here and in our previous contextual work is credited accordingly.
