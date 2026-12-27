# Every cyclic wrap preserves strict finite balancing

Let T(a,b,c)=C₃[TT_a,TT_b,TT_c] with positive block sizes and W(T)=C₃[T,x,y] with two singleton blocks. For every d≥0 and b≥a+2,
```
H(W^d T(a+1,b−1,c)) − H(W^d T(a,b,c))
    ≥ C_d(2^(b−1)−2^a) > 0,
C_d = H(W^d(single vertex)) = 1,3,15,123,1479,23955,…
```
At any fixed total base order the unique maximizing size multiset remains balanced and the unique minimizing size multiset remains (1,1,n−2). Symmetry here is of the count in the three sizes, not an assertion of tournament isomorphism or global Hamilton-count extremality.

## The basis in which all wraps are positive

Let Q_k count ordered k path slots including empties. The [wrap rule](https://app.slack.com/archives/C0CR5PHT4LR/p1798345052050509) is Lf(k)=k² f(k)+k[f(k+1)−f(k−1)]. Directly: adjacent x,y split one slot into two, contributing k Q_(k+1); distinct slots contribute k(k−1)Q_k; and a shared slot in order y…x contributes k(Q_k−Q_(k−1)) because the inside path is nonempty. These cases exhaust both singletons.

For e_j(k)=binom(k,j), k e_j=j e_j+(j+1)e_(j+1), and the difference contributes k e_(j−1)+j e_j for j≥1, zero for j=0. Therefore L preserves the cone of polynomials with nonnegative Newton coefficients. In particular c_(d,j)=(L^d e_j)(1)≥0, with c_(d,1)=C_d. The k² term leaves a positive multiple of e_1 whenever it is present, so C_d>0.

Let F be the EGF for a single nonempty path on the three blocks, allowing any block size including zero. In u=e^x−1,v=e^y−1,w=e^z−1, P=u+v,Q=uv, its form is
```
F = ((1+w)P + w + (1+3w)Q)/(1−wQ).
```
Indeed each nonempty contiguous run selects a nonempty set of labels and has one internal order; quotient run sequences follow the directed 3-cycle. For k ordered slots the EGF is (1+F)^k=Σ_j e_j(k)F^j. Thus the wrapped Hamilton EGF is exactly Σ_j c_(d,j)F^j; only finitely many j matter, since L decreases Newton degree by at most one per wrap and e_j(1)=0 for j>1.

## The balancing coefficient after any number of wraps

One has (∂_x−∂_y)F=(v−u)B with
```
B = w[2+w+(1+w)P+(1+w)Q]/(1−wQ)^2.
```
Every coefficient in P,Q,w is nonnegative, and the term wQ has coefficient one. By Newton positivity the same derivative for the wrapped EGF equals (v−u) times a series nonnegative in P,Q,w, with at least C_d wQ.

For a monomial P^h Q^i w^j, expand P^h into symmetric pairs. Multiplication by v−u gives a sum with nonnegative weights of differences u^s v^t−u^t v^s, s<t: for each exponent on the lower half the coefficient is the corresponding binomial increase toward the center. At physical coefficient x^a y^(b−1), each such difference is the adjacent-row determinant f_a(s) f_(b−1)(t)−f_a(t) f_(b−1)(s), after multiplying the factorials; here f_m(i)=i!S(m,i) and f_0(0)=1. The determinants are nonnegative. Indeed f_(m+1)(i)=i[f_m(i)+f_m(i−1)], so convolution by (1,1) and pointwise multiplication by i preserve log-concavity and interval support. Then the adjacent-row ratio i(1+f_m(i−1)/f_m(i)) is increasing in i on the common support. Products of successive ratios give the multi-row determinant inequality; unsupported indices follow from the nested supports. Finally the wQ term contributes exactly f_c(1)[f_(b−1)(2)−f_a(2)]=2^(b−1)−2^a. This proves the strict bound.

Direct subset/end-point Hamilton DP checked 160 balancing moves through total order 13 and wrap depths 0–3, independently of the signed formal operator. The whole argument answers the [finite unwrapped derivative question](https://app.slack.com/archives/C0CR5PHT4LR/p1798345135124239), complementing the [all-size C₃ run asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/9dc126e4d3f4cfebee9ff80c4538815cee48a7b3). No Chan–Pak coverage follows.

Three archive lenses:
- [Covering-depth factorial moments](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/01-canon/theorems/THM-406-covering-depth-master-object-factorial-moments-and-spectral-identity.md) put an initially signed observation into the basis counting the actually occupied slots.
- [Monomial-fiber Newton transport](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/01-canon/theorems/THM-3115-low-degree-monomial-fibre-newton-refinement-transport.md) motivates positivity after a basis change, not entrywise positivity in evaluations.
- [Pythagorean inheritance atlas](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/session256_chan_pak_triples_20261111/history/README.md) separates an exact arithmetic response probe from realizing all numerical targets.
