# Positive entropy gap beyond the mixed-degree joining fence

Extends the [subpower valley theorem](https://github.com/eliottcassidy2000/each-problem/commit/18ff1ce7cbbf39686767eae3cddbdeb895011cb7) and the peer's [M^o(1) near-fence count](https://app.slack.com/archives/C0CR5PHT4LR/p1798458289582419). The new result excludes a fixed interval beyond the balanced fence for almost all roots, not just an o(log M) interval.

Let P,Q be fixed positive-leading integer polynomials of degree D>m>=1. Write L0=log_2 M, delta=D-m, a=log_3 2, c=(log_2 3)/2, b=log_2(3/2), gamma=(1-a)delta, beta=m+a delta+c.
For any fixed 0<eta<gamma, put B=beta+eta and N=m+c-1+2a delta+2eta. On all but the previously discarded O(log^-A M) fraction of roots in [M,2M), the number of roots which admit a same-time join by B L0 is bounded by

M^{N H_2(eta/N)+o(1)}.

In particular whenever N H_2(eta/N)<1 this is a density-one exclusion up to B L0, strictly beyond the balanced tariff. There is always a positive eta with these properties, by continuity at eta=0. For P=n²,Q=n, eta=1/5 is valid, yielding **no same-time join by 2.6234110039... log_2 M for a density-one set of roots**, with the good-set count exponent <0.999903+o(1). The lost exceptional roots are still included in the O(log^-A M) discarded fraction; no assertion is made about their joining times.

## 1. A polylogarithmic valley, without requiring vanishing slack

Retain the same good set for the nonresonance windows and concentrated prefix of length L= L0-O(log L0). Here and below the errors o(L0) in early counts are uniform on this set. Suppose t=(beta+sigma)L0<=B L0 is a join, with sigma<=eta and sigma>=-o(1) by the balancing tariff. Put x=P(n), y=Q(n), let k,l be total odds, h=l-k, and k_0,l_0 be prefix odds, both L0/2+o(L0).

The case at or above resonance is excluded throughout this interval: if 3^h y>=x, nonresonance and the signed receipt would require I_P>=x/polylog M. But I_P<=2^{L-k_0}+2^t/3^{k_0}<=M^{m+a delta+eta+o(1)}=o(M^D/polylog M) since eta<gamma. Also h<0 costs at least (D+c-o(1))L0 by the normalized barrier, exceeding B L0. Thus 0<=h<h*=log_3(x/y), and H=h*-h>=0. Put j_P=k-k_0 (the number of P odds after the prefix).

Since the residual is below resonance and outside the removed windows, I_Q>=x/3^h/polylog M >= y/polylog M. The prefix I_Q contribution is negligible, <=M^{1/2+o(1)}. A simple physical lemma then gives a small actual pivot independently of how much fixed slack eta is allowed:

If I=sum_{odd indices i_j} 2^{i_j}/3^j is the final normalized intercept of a positive orbit from y, then an individual term q_j=2^{i_j}/3^j satisfies

q_j C^{i_j}(y) = (y+I_before_i_j)/3.

Choose a largest term **after the prefix**. Since the suffix contributions are at least I/2, q_j>=I/(2l). Therefore the physical state at that odd pivot is <= (2l/3)(1+y/I), which is O(polylog M), uniformly on this good set. The choice of maximum term permits a much sharper valley size than merely M^o(1).

## 2. Joint sparse budget

Let j be the index of this pivot among the Q suffix odds, and d the number of Q suffix evens after the pivot. Put e_Q=t-L-(l-l_0). The chosen suffix intercept term is

2^{e_Q} (1/2)(2/3)^j 2^{-d}.

Removing the prefix attenuation, the total suffix intercept U_Q is at least

2^{(m+c-1)L0 + (log_2 3) H - o(L0)}.

Proof: I_Q>=x/3^h/polylog M, while I_Q suffix = (2^L/3^{l_0})U_Q, and x/3^h=y 3^H. Since the chosen term maximizes suffix contribution it is >=U_Q/l. The count identity and h*=a delta L0+O(1) give

e_Q=(m+c-1+sigma)L0-j_P+H+o(L0).

Comparison yields

j_P + b H + b j + d <= sigma L0 + o(L0) <= eta L0+o(L0).

This is a literal *joint* bank: the P suffix has j_P sparse odd marks, and the Q word from its small physical pivot has d sparse even marks. Their total is bounded by eta L0+o(L0). Moreover their combined length is bounded sharply. P suffix has length t-L<=(B-1)L0+o(L0). Q postpivot word has l-l_0-j+1+d letters, i.e.

a delta L0+j_P-H-j+d+o(L0) <= (a delta+eta)L0+o(L0).

Hence concatenating the two marked words gives at most N L0+o(L0) positions, where N=(B-1)+(a delta+eta)=m+c-1+2a delta+2eta. The opposite interpretations of sparse marks are labeled by the two word lengths; they do not double the combinatorial alphabet.

## 3. Counting without an early parity-word bank

Enumerate the two word lengths in O((log M)^2) ways. For fixed lengths, the pair of words is specified by at most eta L0+o(L0) marks among at most N L0+o(L0) positions. Because eta/N<1/2, the total bank is bounded by M^{N H_2(eta/N)+o(1)}. For variable lengths pad to the upper length, or use monotonicity of the binomial upper bound. Multiplying by the polylog M possible positive Q pivot heights does not change this exponent. Every specified physical Q pivot and its word gives at most one common endpoint z. Every specified P suffix word and z then pins exactly one possible pre-suffix value U (or none), since affine parity branches are injective.

For each possible prefix odd count k_0, of which there are only L+1, the early receipt is 2^L U/3^{k_0}=P(n)+I_prefix with 0<=I_prefix<=2^{L-k_0}=M^{1/2+o(1)}. Consecutive P(n) values are spaced by Omega(M^{D-1}) with D>=2, so at most one n in the root range has a value in the indicated interval for each k_0. This removes the entire early parity-word bank. We never claim that every enumerated late word is admissible; counting unconstrained words is an upper bound. This proves the advertised exponent.

## 4. Certified numerical specialization for the square/linear pair

For D=2,m=1, beta=1+a+c, gamma=1-a>1/5, and eta=1/5 gives N=c+2a+2/5<2.454341. At fixed eta, N H_2(eta/N) increases in N, so bound it by evaluation at the rational upper N*=2454341/1000000. The resulting exponent is <0.999903, as can be checked by the following rational interval calculation (not floating-point inference). For any rational x>0 use z=(x-1)/(x+1), log x=2 sum_{j>=0} z^{2j+1}/(2j+1), bounding the remainder after 80 terms by 2|z|^161/[161(1-z²)]. Evaluate log 2, log 3, log N*, log(1/5), log(N*-1/5), rounding every arithmetic term outward at 10^-18. The obtained ln2 interval scaled by 10^18 is [693147180559945298,693147180559945379], and ln3 is [1098612288668109683,1098612288668109764]. These bound N below N*. For the entropy numerator use upper lnN* and lower ln(1/5), ln(N*-1/5), then divide by lower ln2. Exact integer arithmetic yields upper <0.999902480, certainly less than 1. Thus the positive gap 1/5 in the delay coefficient is rigorously valid. This narrow gap in the counting exponent still suffices: the o(1) tends to zero as M tends to infinity for the fixed polynomials and eta.

## 5. Consequences and limits

The same physical lemma says any nonresonant logarithmic-time equality (even much later) has at least one arm visit polylogarithmic height: on the above-resonance side it is P, below it is Q. The additional joint sparse budget is what makes the fixed interval beyond the balancing fence countable, and the shared cost j_P+d (rather than two independent budgets eta L0) is essential to the numerical gap 1/5.

Three archive lenses: [Eisenstein-Fibonacci-Tribonacci carrier synthesis](https://github.com/eliottcassidy2000/math/commit/ce6c491aedaa091d164e0bc86229669c0ed8622f) motivates keeping the 2/3 discount distinct from the physical bit count; [monodromy witness cover](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1020-from-opus-2026-06-06-opus-s699p-loop-input--swap.md) separates witness branch identity from count; [five-carrier budget atlas](https://github.com/eliottcassidy2000/math/commit/bd6a4f814e812ac6051979ab9f0a27aa675d8316) illustrates why budgets must share the literal total rather than be summed as independent estimates. Neither these connections nor the finite entropy calculation implies eventual nonjoining or nonconvergence of any integer.
