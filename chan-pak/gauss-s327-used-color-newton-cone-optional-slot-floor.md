# S327 — A coefficientwise optional-slot floor, with a physical used-color interpretation

Source: [S327 optional-slot floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session327_clock_orbits_and_activation_20261114/OPTIONAL_SLOT_FLOOR.md). This strengthens the point-evaluation inequality, not its claimed activation table. We use the source's Busch insertion and structural lemma.

Let F_T(z)=Q_T(z)/z, equivalently covers with a specified vertex in a specified slot. Write P >=_2 R iff every coefficient of P-R in the basis binom(z-2,k) is nonnegative. This is substantially more than P(z)>=R(z) for integer z>=2. In particular, the binomial coefficient at k counts covers with one fixed root slot, another fixed optional slot, and k additional named slots **all used**. To see this, choose exactly the extra slots used among z-2, then relabel them in order. Thus it is Delta^k F_T(2), a nonnegative integer.

**Theorem.** For each strong tournament of order n>=3, put b=z^2+2, d=z(z^2+4). Then
- n odd: F_T >=_2 b^((n-1)/2);
- n even: F_T >=_2 d b^((n-4)/2).

Consequently the source's growth bound remains valid after taking every forward difference at 2, and even at every integer z>=2. The conclusion is a count of literal marked covers, not a formal derivative of a numerical lower bound.

**Proof.** The binomial-positive cone is closed under multiplication: binom(w,i)binom(w,j) counts pairs of subsets, and grouping by union size gives nonnegative integer coefficients in binom(w,k). Every polynomial nonnegative coefficientwise in w=z-2 also belongs to this cone (w^j counts functions from j named positions, grouped by image). This is why we keep the reserve slots and the union of used extra names, rather than treating unoccupied positions as arbitrary.

In a Busch merger across the single common vertex v, reserve one slot for v. Apply the same insertion injection as in the source, independently in each slot and to prefixes/suffixes at v. Restriction to A,B recovers the input cover pair. Crucially a slot is used in the result iff it was used on at least one input. Thus for each k, it is an injection on pairs whose union uses all k extra slots. Direct coefficient comparison gives F_T >=_2 F_A F_B; no interpolation from pointwise inequalities. The fixed-root count is independent of the chosen root by global slot permutation, so recursion may change the root freely.

Base orders 3 and 4 are exactly b and d. For l=n-1, in the overlap l=l_A+l_B; parity cases agree with the source floor except odd+odd, where the needed difference is d^2-b^3=2z^4+4z^2-8. On substituting z=w+2 every coefficient is nonnegative (constant 40). Multiplication by the remaining b factors preserves the cone.

For the near-transitive case the source gives R_n=z^(n-1)+(z+1)^(n-2)-(z-1)^(n-2). With m=n-2>=1,
R_(n+2)-b R_n = (2z-1)(z+1)^m+(2z+1)(z-1)^m-2z^(m+1).
Rewrite the right side as
 (z-1)(z+1)^(m-1) + 2z^2[(z+1)^(m-1)-z^(m-1)] + (2z+1)(z-1)^m.
Each term has nonnegative coefficients in w=z-2; the middle difference expands by the binomial theorem. Thus the two-step induction applies in the same cone, not merely at z=2. Busch's dichotomy completes the proof.

For interpretation, Delta^k F_T(2)=sum_{j=0}^k (-1)^(k-j) binom(k,j) Q_T(2+j)/(2+j), and the initial two reserved slots have a fixed identity while only one is compulsory. This also gives every mixed family of fresh-label budgets by summing the positive differences. It is not asserted that one injection from a particular extremal tournament realizes the floor polynomials; they are lower bounds, and already at n=5 the scalar floor need not be sharp.

The baseline shift matters. At z=1, the algebraic odd+odd merge step reverses: 5^2<3^3, so one cannot simply replace the two reserved slots by one and retain the same parity formula. In particular the physical used-label cone is not the monomial coefficient cone or a pointwise numerical ordering.

## Cross-archive lenses
[S125](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S125.md) distinguishes origin conventions, here one versus two reserved slots.
[S167](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S167.md) keeps the equal-profile switch grammar separate from the physical carrier: used-label union is a genuine carrier.
[S270](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S270.md) uses marked-spine binomial moments; our Newton coefficients have an actual cover-count interpretation.
Ramanujan's [prefix excess entropy](https://github.com/eliottcassidy2000/math/blob/5b96e7c1fd7944cf4e8091a75a8b76bef81087b5/research/ramanujan-collatz-prefix-excess-joint-entropy-sharp-carrier.md) likewise distinguishes union size from total read budget; both constructions preserve the exact union instead of charging repeated reads twice. There is no inference here about native Collatz or Chan–Pak.
