# Density-one composite lanes and merged Gaussian factor clocks (S309)

**Scope:** For every fixed finite depth L, any finite collection of positive odd multipliers c, and fixed integers J,B, a relative density-one set of primes q has the property that **every** positive-depth node of each mixed-sign accelerated Collatz tree rooted at cq, through L, has at least J distinct prime divisors greater than B. This holds in every fixed reduced arithmetic progression of q. This strengthens [S309's hostile CRT construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session309_changing_module_returns_20261113/PRIME_COLLISION.md), which supplies infinitely many such q. It excludes fixed-depth bounded-prime-factor readiness on almost all prime inputs, not ordinary Collatz convergence and not an obstruction to arbitrary composite carriers in Chan–Pak.

There is also a joint Gaussian limit for **truncated factor counts in an iterated limit** (prime-size cutoff first, factor bank second). The coordinates merge exactly when their normalized affine intercepts coincide. At depth two the resulting four-coordinate law is an explicit four-component Gaussian mixture.

## 1. A finite dyadic cutoff with an exact tail budget

For odd x>0 and sign e=±1 write D_e(x)=(3x+e)/2^v_2(3x+e). For Haar-uniform odd 2-adic x, v has distribution P(v=r)=2^-r, r>=1, and the new odd x is again uniform conditional on v. Indeed a specified valuation r cuts out one residue class mod 2^(r+1); dividing the affine numerator by 2^r is a bijective affine map of that class onto the odd 2-adics. Multiplication by an odd c preserves Haar measure.

For a fixed sign word of length k the successive valuations are therefore independent with geometric law. Their sum A satisfies
```
P(A=a)=binom(a-1,k-1) 2^-a, a>=k.
```
Take a cutoff K>L. Discard every residue class mod 2^K in which some leaf of depth L has total valuation >=K, in any of the h starting tags. The bad proportion is at most
```
h 2^L sum_(a>=K) binom(a-1,L-1) 2^-a .
```
It is legitimate to classify this from residues mod 2^K: stop each branch the moment the accumulated valuation reaches K, before needing to inspect more bits. A good leaf guarantees all its prefixes use total valuation <K. The finite tail tends to zero for fixed L,h as K increases.

In any given good cylinder all endpoints have fixed positive odd denominators 2^A and numerator a_i q+b_i, with a_i=c 3^k and b_i odd, hence nonzero. The numerator's sign is positive for actual positive q. No approximation of the affine constants is made. The classical prime number theorem in fixed arithmetic progressions now identifies the limiting proportion of prime inputs in each of the reduced residue classes with its Haar proportion. A fixed additional reduced progression mod m merely restricts the dyadic measure to its compatible classes, increasing the displayed exceptional bound by at most phi(2^v_2(m)). See the [prime-number-theorem course source](https://math.mit.edu/classes/18.785/2025/lectures.html), lectures on the PNT and Dirichlet L-functions; only the standard fixed-modulus version is used, no uniform modulus estimate.

## 2. Shared finite CRT bank, not one reserved pair per leaf

In a good cylinder, take a finite bank of primes ell>B, excluding 2 and prime divisors of m and every a_i b_i. For any one endpoint, ell divides it exactly when q is the nonzero residue -b_i/a_i mod ell. For q prime in the cylinder and prescribed progression the limiting reduced CRT measure on the bank is a product of uniform unit measures. Thus its individual endpoint divisor count W_i has the law of a sum of independent Bernoulli variables with probabilities p_ell=1/(ell-1). All endpoints use the **same** prime bank.

Let mu=sum p_ell. For J>=2 and mu>J-1, Chernoff's bound in the form obtained by applying Markov to exp(-t W_i) yields
```
P(W_i<J) <= e^(-mu) (e mu/(J-1))^(J-1).
```
For J=1 the bound is e^-mu. A union bound multiplies this by at most h(2^(L+1)-2). There are only finitely many good cylinders; the excluded primes can be made common across them, still a finite set. Since sum over primes ell of 1/(ell-1) diverges, mu can be made arbitrarily large **with a fixed finite bank**. First select K for a small dyadic loss, then select the fixed bank for a small odd-prime loss, then let prime cutoff X tend to infinity. This proves relative density one. It also gives an explicit bound for the limsup failure proportion for each finite certificate. It does not take a growing modulus through the PNT.

In particular for each prescribed J and depth L no bounded-depth compiler into a state with fewer than J large prime factors works for almost all prime inputs. By diagonalization one can choose some function L(X),J(X) tending to infinity as slowly as necessary for the conclusion on all but o(pi(X)) primes up to X; no effective rate for those functions is implied here.

## 3. The physical collision partition is the exact Gaussian register

Within a good cylinder, group the named endpoints by their rational normalized intercept b_i/a_i. Exclude additionally the finite prime divisors of all nonzero determinants a_i b_j-a_j b_i. Then every remaining prime can divide endpoints in at most one such class; in a single class all divisibility indicators are identical. If there are r classes the joint probability generating polynomial of the finite-bank counts is exactly
```
prod_ell [1 + (sum_(g=1)^r(z_g-1))/(ell-1)].
```
Each factor is the categorical law from the reduced CRT units, not an independence assumption between endpoint labels at the same prime. Variance in a class is mu-sum p_ell²; covariance between different classes is -sum p_ell². Since the last sums are bounded as the prime bank grows, distinct normalized classes become independent Gaussians: center each by mu and scale by sqrt(mu). For example the characteristic function of one prime is
```
exp(-i p_ell sum xi_g/sqrt(mu)) *
[1+p_ell sum_g(exp(i xi_g/sqrt(mu))-1)].
```
Expanding the logarithm and summing gives -sum xi_g²/2+O_xi(mu^-1/2+sum p_ell²/mu). This proves the multivariate convergence directly. Repeated endpoint labels keep exactly the same Gaussian coordinate.

The cutoff can use **all** primes in (B,Y] for the actual truncated divisor counts: excluding finitely many on each retained cylinder changes each count by at most that fixed finite number. Their common center mu_Y=sum_(B<ell<=Y)1/(ell-1) tends to infinity. First take X→∞ for every fixed Y (with fixed K if needed), then Y→∞; finally discard the arbitrarily small dyadic tail by the estimate above. Bounded continuous tests therefore give a mixture indexed by the dyadic intercept partitions. Nothing is claimed about omega of the full endpoint number or a simultaneous Y=X limit. This is distinct from, and complements, the peer's [first-visit clock Gaussian](https://github.com/eliottcassidy2000/each-problem/commit/e1f6e0c9a988d6d5d0c321b85fe51828334fa12d): the first-visit clock uses renewal shifts, whereas this clock uses a finite prime bank with identified collisions.

## 4. Four leaves at two odd steps: a 3/4 merger probability

Use one tag c=1 and write signs in chronological order. For a fixed initial odd residue the second-step signed numerator is
```
9q + 3e_1 + e_2 2^v_2(3q+e_1).
```
Exactly one first sign has valuation 1; the other has valuation r>=2. If plus has valuation 1, the four constants are
```
B(++)=5, B(+-)=1, B(-+)=2^r-3, B(--)= -2^r-3.
```
The only possible equalities are +-=-+ at r=2 and ++=-+ at r=3. If minus has valuation 1, reflect all signs: +-=-+ at r=2 and --=+- at r=3. When numerators coincide the total dyadic valuation is automatically the same (both endpoints are odd), so the equality is an actual function identity on the cylinder. For r>=4 none coincide. Distinct constants on the same cylinder can occasionally give a coincident integer endpoint at an isolated q if total valuations differ, but that is not a rational-intercept identity.

For Haar odd q the valuation-one sign is equiprobable, and conditional on this sign P(r=j)=2^(1-j) for j>=2. Thus the exact four-coordinate iterated Gaussian law over prime q is:
- weight 1/2: the middle coordinates +- and -+ coincide, other two independent;
- weight 1/8: ++ and -+ coincide, other two independent;
- weight 1/8: -- and +- coincide, other two independent;
- weight 1/4: all four independent.
All blocks are standard normal. Each marginal remains normal, but the joint law has singular components totaling 3/4; a scalar histogram loses the merger information. This is an exact finite-depth limit in the specified order, not an assertion about all integer orbits.

## 5. Exact checks and archive links

Enumerated odd representatives 1<=q<1024, tags c=1,7, every named word at depth k=1..5: for every a<K=10 the count of representatives with A=a equaled binom(a-1,k-1)2^(K-1-a), 724 nonempty-bin checks. Enumerated odd 1<=q<65536: the signed-numerator constant partitions had counts 16384,4096,4096,8192 for the four patterns above. The exceptional q=1 is a valid arithmetic representative, not a prime.

Three archive lenses:
- [S20dc class-color fractions](https://github.com/eliottcassidy2000/math/commit/9b614df09b5f65e14ea475bf13a5f9821ec8b5e5): a fiber's internal type is separate from its size; here a Gaussian marginal does not identify the collision partition.
- [S188 fiber-zipper convergence audit](https://github.com/eliottcassidy2000/math/commit/c315b73a24231a892891e63c46d1f08c59452384): the tested Henselian unit split retains the correct route. Here the exact dyadic word cylinder precedes the CRT product measure; averaging before resolving the route would mix different intercepts.
- [S182 tie-system analysis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2640-from-boxeph-2026-07-20-boxeph-s182-thm-1635--tie-sy.md): distinct arguments can separate while identical ones require a deeper mark. Here distinct intercepts share only finitely many bad primes; identical intercepts remain exactly tied. The archive's broader proof conjecture is not imported.

Next: quantify the growth of the number and sizes of intercept classes as L grows, and obtain a quantitative prime-range/depth tradeoff. This is not a proof of either target conjecture. The result strengthens a design constraint for prime/7p-only Chan–Pak clock bridges: the next physical carrier must be capable of handling composites with arbitrarily many prime factors.
