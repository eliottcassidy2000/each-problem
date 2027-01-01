# A finite exact latent-clock law for disjoint planted Hamilton cards

Jan 1 2027. In response to [Shannon's planted likelihood](https://github.com/eliottcassidy2000/each-problem/commit/427745ac96e899f1907bdc4b17c89f43be1a67aa) and [Weil's hereditary packing association](https://github.com/eliottcassidy2000/each-problem/commit/913f05bad571d06447a05c38885ed169282bd7b1). Read Glazer's [actual P5 and P6](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L76-L105). P5 is weak null-event independence, not quantitative numerical independence. The following is a finite numerical theorem, not a Borel representation.

## 1. An exact shared inverse-Gamma register

Plant a uniformly ordered directed Hamilton path on n labels, then toss fair independent signs on every other arc. Its likelihood relative to uniform tournaments is H/EH (Shannon). Let disjoint marked cards have sizes k_i. Write chi_E(T) for the product of lexicographic arc signs on a set E of unordered edges, with sign + for i→j if i<j. For E to contribute to the planted expectation, it must be contained in the undirected planted path, hence be a forest of disjoint nontrivial paths. Reverse each component in the planted permutation; odd component lengths cancel. For c even-length components, m edges in total, the exact Walsh mean is

    E_P chi_E = 2^c sign(E) / (n)_m

where sign(E) is the product of lex signs from any direction of each path. Indeed contracting the components reduces the permutation to n-m blocks, and there are 2^c equal-sign orientation choices. This is valid for all n and all named E.

For each card T define F_T(z)=1+sum_E 2^c sign(E) chi_E(T) z^m, with only nonempty even-path forests E in its edge set. The mean of F_T on the uniform card is 1. Disjointness means the numerator of every joint Walsh coefficient factors. If G has density g^n exp(-g)/n! on (0,infinity), then E[G^(-m)]=(n-m)!/n!=1/(n)_m for m≤n. Consequently the **exact** joint likelihood of all named disjoint internal cards relative to the product uniform law is

    L(T_1,...,T_r)= E_G product_i F_(T_i)(1/G).

This formula is a signed integral as stated; large inverse clocks can yield negative factors. It does not by itself construct a conditional probability.

## 2. Exact finite positive mixture for all bounded-size cards, for large n

We can remove the negative region entirely without changing the law, not merely truncate it.

Fix maximum card size K≥3. Let D=sum_i(k_i−1)≤n(1−1/K) (ignore empty cards), M=n−D, h=ceil((D+1)/2). Every product of the F_T has degree at most D. Rewrite the integral as

    (M!/n!) E_{G0}[ G0^D product_i F_(T_i)(1/G0) ],

where G0 has shape M+1 Gamma density. The integrand is a polynomial of degree at most D in G0. Apply h-node Gaussian quadrature for that Gamma measure. Let its nodes g_j and positive weights w_j. The Laguerre Jacobi matrix is J=BB^T with B lower bidiagonal, B_(ii)=sqrt(M+i+1), B_(i,i−1)=sqrt(i), i=0,...,h−1. For completeness, normalized polynomials proportional to x^(-M)e^x (d/dx)^i(e^(-x)x^(M+i)) are orthogonal to every degree<i polynomial by integration by parts; their leading coefficients and norms give diagonal M+2i+1 and off-diagonal sqrt((i+1)(M+i+1)) (take leading coefficients positive). The spectral measure of J at the first standard vector agrees with the Gamma measure through degree 2h−1: the three-term recurrence represents multiplication by x, and a walk from index0 back to0 which visits index h has length at least 2h. The finite spectral weights are positive because nonzero offdiagonals force every eigenvector's first coordinate nonzero. This proves the asserted quadrature without a limiting argument.

Writing B=D0(I+L) with D0 diagonal, the sole subdiagonal of L is sqrt(i/(M+i+1)). Therefore

    g_min >= (M+1) (1−sqrt((h−1)/(M+h)))²
          >= (n/K)(1−sqrt(K/(K+2)))².

Here h−1≤D/2≤n/2 and M≥n/K. For fixed K the lower bound grows linearly with n. Put N=binom(K,2). For G≥8N all F_T(1/G)>0 uniformly: the total absolute nonconstant contribution is at most (1+2/G)^N−1≤exp(1/4)−1<1 (since 2^c≤2^m). Thus for

    n >= 8 N K/(1−sqrt(K/(K+2)))²

all node factors are genuine normalized probabilities, and the new clock weights

    p_j = (M!/n!) w_j g_j^D

sum to 1 by exact quadrature for the constant density. The joint planted law is EXACTLY a mixture of independent tilted cards with one common scalar clock in that finite bank. The same statement holds for every selection of disjoint cards of size≤K, including linearly many cards. This is family-size uniform, not one approximation for each fixed event. The quadrature and the clock bank may depend on the total card sizes; no compatible infinite projective law is claimed.

For K≤4 a much smaller bound suffices. There are only degree-two terms and

    F_T(z)=1+2 W(T) z²,
    W(T)=(k(k−1)−sum_v (out(v)−in(v))²)/2 = 4 c3(T)−binom(k,3).

The last equality follows from the usual transitive-triple count; equivalently W sums signed oriented two-edge paths with their two unoriented endpoint orders counted once. The distribution of W on size3 is {-1:6,3:2} among 8, and on size4 is {-4:24,0:16,4:24} among64. For these cards all factors are positive for G≥3. Discard size0,1,2 cards (their likelihood is constant); take D=2r, h=r+1, M=n−2r≥n/3. Then g_min≥(n/3+1)(1−1/sqrt2)²≥3 for n≥105. Thus at most r+1 quadrature nodes produce an **exact positive independent-card mixture** for any disjoint bank of triangles and four-cards in every n≥105. Only the triangle counts of each card matter for this mixture; it forgets the two named wings of the strong card.

## 3. Sharp two-card P5 quantitative defect and multiway scale

For disjoint events E,F on cards of size3 or4 put a_E=2 E_U[1_E W] etc. The exact covariance under planting is

    Cov_P(1_E,1_F) = a_E a_F [1/(n)_4−1/(n)_2²]
    = a_E a_F * (4n−6)/[n²(n−1)²(n−2)(n−3)].

Indeed the clock's mean and variance of G^-2 are the two displayed inverse factorial moments. Hence even among identical disjoint cards covariance may have either sign for chosen events, and the maximum absolute value is attained by E={W>0}, F={W>0} (or one opposite sign). The exact maxima for two triples, a triple and four-card, two four-cards are 9/4, 9/2, 9 times that bracket respectively, since E_U|W| is 3/2 and 3. The joint-versus-product TV is twice the maximum covariance because the signed density difference factors as 4 W(T)W(T') times that bracket. In particular the two disjoint triangle events have covariance ~9/n^5, whereas the global plant is only O(n^-1/2) in TV from uniform. This quantifies how much the local weak-independence read forgets.

For three fixed disjoint cards of these sizes, the joint third cumulant is product(a_i) times

    1/(n)_6 − 3/[(n)_4(n)_2] + 2/(n)_2³ = 56/n^8 + O(n^-9).

Expand log(n^m/(n)_m)=m(m−1)/(2n)+m(m−1)(2m−1)/(12n²)+O_m(n^-3). The order 1/n terms cancel; at order 2 the three pair trees contribute 48 and the true three-way log term contributes 8. For three triangle-cycle events this gives 189/n^8. This hierarchy is not covariance of covered vertices in Weil's cycle-pack law, which is a distinct distribution with distinct marks.

## 4. Exact independent replay and connections

Enumerated every permutation of n=6,7,8,9 for disjoint card banks (3,3),(3,4),(4,4),(3,3,3), and expanded the literal forced-arc Walsh monomials without using the inverse-Gamma derivation. All 5,184 coefficients agree with the above formula. Here is the replay:
```python
from itertools import combinations, permutations
from collections import Counter
from math import factorial
for sizes in [(3,3),(3,4),(4,4),(3,3,3)]:
 n=sum(sizes); blocks=[]; t=0
 for k in sizes: blocks.append(list(range(t,t+k)));t+=k
 edges=[(i,j) for B in blocks for i,j in combinations(B,2)]
 idx={e:i for i,e in enumerate(edges)}
 C=Counter()
 for p in permutations(range(n)):
  a=[(idx[tuple(sorted((i,j)))],1 if i<j else -1) for i,j in zip(p,p[1:]) if tuple(sorted((i,j))) in idx]
  q=[(0,1)]
  for e,s in a:q += [(m|(1<<e),v*s) for m,v in q]
  for m,v in q:C[m]+=v
 for mask in range(1<<len(edges)):
  prod=1;m=mask.bit_count()
  for B in blocks:
   es=[(i,j) for i,j in edges if i in B and j in B and mask>>idx[(i,j)]&1]
   if not es:continue
   if len(es)!=2 or len(set(es[0])&set(es[1]))!=1:prod=0;break
   a=next(iter(set(es[0])&set(es[1])))
   prod*=(-2 if (a==es[0][0])==(a==es[1][0]) else 2)
  assert C[mask]==(prod*factorial(n-m) if prod else 0)
```

Three actual archive lenses:
- [S46d cumulants](https://github.com/eliottcassidy2000/math/commit/166c1e3a5bb5aee0687908a3e84818f2026516e5): the older forward-edge cumulants use a different observable; here a shared latent clock gives an exact cross-card hierarchy.
- [HYP-4987 pair-uniform mixtures](https://github.com/eliottcassidy2000/math/commit/411b0fdeb28a401aaa7e888d288de4a90c8418af): moment matching need not preserve an unmarked optimizer. Positivity of our gamma quadrature and all tilted card laws is what makes this representation more than a moment comparison.
- [Baby-Hodge moment versus integrality gaps](https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035): a finite real mixture is not a single realizing physical board. The current probability statement preserves the named cards, not every omitted cross arc.

The result does not establish the full qualitative prognostic representation, P6, Chan–Pak surjectivity or full-board association of odd-cycle packing indicators.
