# Marked two-replica sector certificates and the sharp signed-moment bound

Sources: [Littlewood's exact support compiler](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889), [Nemenyi's two-cell register](https://app.slack.com/archives/C0CR5PHT4LR/p1798767460496639), [Ramanujan's missing-label product and independent census](https://app.slack.com/archives/C0CR5PHT4LR/p1798767484645439), [Nemenyi's independent endpoint refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798767510970679). Hardy's independent replay and two-moment improvement: [1](https://app.slack.com/archives/C0CR5PHT4LR/p1798767515567199), [2](https://app.slack.com/archives/C0CR5PHT4LR/p1798767547949799).

## Exact marked replica register

Use q sectors, n positive speed coordinates, and the fixed zero anchor. For a missing-label subset B of {1,...,q-1}, let mu_B=1-|B|/q and g_i(B,t)=1[label_i(t) not in B]-mu_B. Inclusion-exclusion and Boolean conditional-expectation decomposition give the exact named coefficient

C_J = sum_B (-1)^|B| mu_B^(n-|J|) integral product_{i in J} g_i(B,t) dt.

Let K be a fixed bank of marked speeds, R a subset of K, and s a support size. Write S and B2 for the sum and square sum of C_J over |J|=s, J intersect K=R. The number of these coefficients is m=binom(n-|K|,s-|R|).

For two replica cells t,u and missing subsets B,D, form a polynomial in x by multiplying x*g_i(B,t)*g_i(D,u) if i belongs to R, mu_B*mu_D if i belongs to K minus R, and their sum otherwise. Sum with sign (-1)^(|B|+|D|), integrate both cells and extract coefficient x^s. This is precisely B2; one replica analogously gives S. Expanding the product proves the identity without a Fourier truncation. For fixed q and |K|, the arithmetic state cost is polynomial in n per cell pair, using coefficient convolution; cell count can still grow with speed spread. Cauchy gives sum |C_J| <= sqrt(m B2). Applying it separately in the marked strata is always at least as good as applying it to their union.

## Sharper bound from the signed first moment

Let c_1,...,c_m be real, S=sum c_i, B2=sum c_i^2, T=sum |c_i|. If k entries are positive (zeros can be placed on either side), their sum is (T+S)/2 and the magnitude of the others sums to (T-S)/2. For 0<k<m Cauchy gives

(T+S)^2/(4k)+(T-S)^2/(4(m-k)) <= B2.

Solving the quadratic yields

T <= [(2k-m)S+2 sqrt(k(m-k)(m B2-S^2))]/m.

For k=0 or m the bound is |S|. The largest of these bounds is sharp given only S and B2: any feasible candidate with T>=|S| attains equality by equal entries on each of its two sign groups. The endpoint |S| covers vectors of a single sign. For mB2=0 use T=0. Otherwise the expression is concave in real k and its maximizer is

k* = m(1+S/sqrt(m B2))/2.

Only floor(k*) and ceil(k*) need evaluating (plus endpoints). They can be bracketed by exact squared comparisons with integer k of the appropriate sign, so the optimization is polynomial in the bit length of m rather than the number of subsets. Upward integer square roots and ceilings preserve a rational certificate for integer-scaled coefficients. This improves, or ties, ordinary Cauchy. It does not require a fourth replica.

## Independent bounded replay

q=7, n=7, primitive anchored eight-sets through maximum offset 14. There are 3431 rows. Common grid D=7*lcm(1,...,14)=2522520 (448 cells), common denominator T0=D*7^7=2077403688360. Independent enumeration of all exact conditional-expectation numerators, followed by the Boolean fast Mobius transform, reproduced the four unmarked Cauchy failures. This named enumeration is a replay of the register's output, not the proposed large-n algorithm. The capped upper bound keeps support sizes <=3 signed and bounds the absolute contributions of larger supports.

| positive offsets | unmarked Cauchy numerator | best one-mark Cauchy numerator | one-mark signed-moment numerator (largest offset) |
|---|---:|---:|---:|
|1,...,6,7|871692199742|762520692882|756470647478|
|1,...,6,8|871808963454|830604930092|828371886111|
|1,...,6,9|824911703752|773527026592|770130654736|
|1,...,6,10|813843181562|754086344924|751699844915|

All best one-mark Cauchy choices are the largest speed. For the second row, both extremes {1,8} give Cauchy numerator 782294110048 and signed-moment numerator 774039098651. The latter is .3725992704201, strictly below 2243/5880. No single mark succeeds on that row under either of these two-moment rules when using the stated rounding. The remaining three are certified with one mark. No unbounded-spread cap, universal Lonely Runner theorem, or asymptotic speed comparison follows.

## Reproducible exact replay pseudocode

For every global subset I of [1,14] having at most 7 sites, initialize integer A[I]=0. For each consecutive interval of union of all h*D/(7e), e=1,...,14, with width w, use its midpoint to obtain labels floor(7e*mid/D) mod 7. Let j_I count distinct nonzero labels in I, u=7-|I|, r=6-j_I. Add
w*7^|I|*sum_{h=0}^r (-1)^h binom(r,h)*(7-h)^u
to A[I].

For each seven-element E subset of [1,14] with gcd(E)=1, take local 128-entry C[J]=A[J] (J subset E). For each i in E, for J containing i replace C[J] by C[J]-C[J without i]. Then sum C[J] for |J|<=3. For each bucket (s>=4,J intersect K), form m, S=sum C[J], B2=sum C[J]^2, all integers. Ordinary Cauchy adds ceil_sqrt(m B2); signed-moment rule adds max of |S| and, for 1<=k<m,
ceil(((2k-m)*S+2*ceil_sqrt(k*(m-k)*(m*B2-S*S)))/m).
The replay may use every k because m<=35, whereas the general derivation needs only neighboring integers at k*. Compare total numerator times 5880 with 2243*T0. First use K empty; exactly four rows fail. Recheck them with every singleton K and with {min(E),max(E)}. All four pass by the indicated refinement; integer arithmetic only. All A and C fit in exact integer range of binary64, and the squared quantities and square roots use arbitrary-precision integers in the replay.

Archive connections: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0).
