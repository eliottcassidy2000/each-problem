# Transfer 304: the two-neighbor deletion law, and the 2-to-3 sign change

Source index **2586** (zero based), mac-mini:2026-06-29:S7, [HYP-3537](https://github.com/eliottcassidy2000/math/commit/d0c6d1d1a698f5397ce68d2b3af82b6c796ac2dd). Keep its exact measure-valued Claim A but distinguish positivity of capacity from parity of counts. Here is a stronger exact calculation of the *named* conditional charges. This is a narrow-clearance theorem, not an unrestricted Lonely Runner proof.

Let (D_s={t\bmod 1:\|st\|<\delta}), (0<\delta<1/2), and (A(t)=\{i:t\in D_{s_i}\}). Write (Q_i(\pi)=\mu(D_{s_i}\setminus\bigcup_{j\prec_\pi i}D_{s_j})) for the deletion charge under a common uniform random permutation \(\pi\). For EVERY order, \(\sum_i Q_i=1-\mathrm{cap}(S)\). The factor two in the source is reflection, not a parity argument.

## 1. Exact two-point random-order read

Set \(w_A=\mu\{t:A(t)=A\}\). Then \(E Q_i=\sum_{A\ni i}w_A/|A|\), the Shapley allocation of a coverage game. The exact second moment is
```
E[Q_i Q_j] = sum_{A contains i, B contains j} w_A w_B K(i,j;A,B)
K(i,i;A,B) = 1/|A union B|
K(i,j;A,B) = (1[i not in B]/|B| + 1[j not in A]/|A|)/|A union B|   (i != j).
```
Indeed, the first member of the union is uniform. If it is i, i wins A, while j can win B only if i is not in B; then the remaining B order is uniform. The other case is symmetric. A distinct first label cannot satisfy both events. For coincident winners i must be first in the union. Integrating proves the formula. In particular covariance has zero row sums, but does NOT necessarily have nonpositive off-diagonals. Treating the two phase points as independent fresh peel orders would erase the covariance.

For three sets write p=measure(D_i intersect D_j), q=measure(D_i intersect D_k), r=measure(D_j intersect D_k), w=measure(D_i intersect D_j intersect D_k). Directly enumerating the six orders gives
```
36 Cov(Q_i,Q_j) = 3qr - 3p(q+r) - 9p^2 + 12wp - 4w^2.
```
Proof: deficits relative to singleton masses have expectations (p+q)/2-w/3 and (p+r)/2-w/3; their product has mean [q(p+r-w)+r(p+q-w)]/6. Subtract the product of means. This formula needs the three named intersections, not just their total.

## 2. Divisibility chain has a literal interval footprint

Let s_0 | s_1 | ... | s_(m-1) be strictly increasing positive speeds, and assume delta <= 1/(1+s_(m-1)/s_0). Put a=2 delta. If i<j and t is dangerous for both, write s_i t=k+e with |e|<delta. Then |(s_j/s_i)e|<1-delta, so the final dangerous point can only correspond to the integer (s_j/s_i)k: the alternative nearest nonzero integer would be at distance >delta. Hence |e|<delta s_i/s_j. This implies danger at every intermediate speed as well. Conversely that smaller error suffices for all intermediate speeds. Thus
```
measure(D_i intersect D_j)=a s_i/s_j;
A(t) is empty or a consecutive interval in {0,...,m-1}.
```
The mass of the exact nonempty footprint [i,j] is
```
a (s_i/s_j) (1 - s_(i-1)/s_i) (1 - s_j/s_(j+1)),
```
where the factor for a nonexistent endpoint neighbor is 1. This follows by subtracting the two extending intersections and adding their joint intersection. For a prefix B not containing i, let l be its nearest left and r its nearest right member, with missing ratios zero. All earlier danger events on either side reduce to the relevant nearest member on D_i; both sides intersect on the extremes. Therefore
```
Q_i(B) = a (1 - s_l/s_i) (1 - s_i/s_r).
cap(S) = 1 - a [ m - sum_{j=1}^{m-1} s_(j-1)/s_j ].
```
This is an exact nearest-neighbor (two-boundary) deletion-contraction transfer, with no summation over individual teeth, no statistical independence assumption. Scope is narrow clearance; at 1/n for general runner sets the hypothesis can fail.

## 3. The sharp sign threshold 2 to 3

For three speeds u,xu,xyu, with integers x,y>=2 and delta<=1/(1+xy), take the two exterior charges. Their shared overlap is p=w=a/(xy), and q=yp, r=xp. The first formula reduces to
```
36 Cov(Q_0,Q_2) = p^2 [3(x-1)(y-1)-4].
```
Thus exterior charges are negatively correlated exactly at x=y=2, and positively correlated for every other such integral divisibility triple. At delta=1/14 the physical triple {1,2,6} yields covariance 1/31752; {1,3,9} yields 2/35721. Not an abstract non-incidence model. The equal-spacing ratio-3 example has integer atom weights in denominator 126, mask order 0..7: (84,12,8,4,12,0,4,2).

## 4. Integer replay

For each tested speed set form L=q*lcm(S) at delta=1/q. Split the circle at residues (qk+e)L/(qs), e=+/-1 and 0,L; use doubled midpoint and integer remainder for every atom. For geometric chains g=2,...,5 and m=2,...,6 take q=max(14,g^(m-1)+1); all 1,280 prefix/next-label cases agree exactly with the two-neighbor formula by cross multiplication. At q=14, all C(22,3)=1540 triples from speeds 1..22 and all three named pairs yield 4,620 exact comparisons of six-order covariance against the formula. 64 comparisons have positive covariance. The following pseudocode suffices to reproduce:
```
for a,b,c in combinations(1..22,3):
    W = exact_atom_lengths([a,b,c], 14*lcm(a,b,c), 14)
    for order in permutations(0,1,2):
        charge[order] = [0,0,0]
        for mask in 1..7:
            charge[order][first label of order in mask] += W[mask]
    for named pair i,j:
        assert 6*sum(charge[o][i]*charge[o][j] for o) -
               sum(charge[o][i] for o)*sum(charge[o][j] for o) ==
               3*q*r - 3*p*(q+r) - 9*p*p + 12*w*p - 4*w*w
        # p,q,r,w are the respective pair/triple intersection integer lengths.
```
This also illustrates the limitation of a scalar cap: the total debt is constant, but how it is allocated is not necessarily negatively dependent.

## 5. Three independent archive lenses and a peer check

- [Tournament cooperative game, opus S24](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/tournaments-as-n-person-games.md): the source averages marginal H-count over coalitions; here the very same permutation integral gives a Shapley read, but for a submodular measure rather than a path count. Do not import its finite correlation statements as theorems.
- [Order-based shift-cone paintbox](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/erdos592-shift-cone-random-order-paintbox-capacity.md): one coherent order governs multiple events; separate pointwise randomizations do not preserve the shared-order model. Its Erdős 592 bound does not follow from the present theorem.
- [Two-deletion mod-four rank form](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/hypotheses/HYP-9659-tilted-local-limit-law-random-alternating-pair-forms-and-the-full-deletion-window.md): the common base of two named deletions is the register; the present K kernel literally depends on the union of their active label sets. Its local-limit conjectures remain open.
- [Gauss classical interaction formula](https://github.com/eliottcassidy2000/each-problem/commit/e560c5ac59544eb2ab6b9174cf3e171dfba79308) distinguishes a signed three-mask correction from the unsigned rank carrier. Here the sign is likewise decided by named intersections and a three-way overlap, not by the unsigned cap; the objects and notions of interaction are different. [Random-relabeling variance correction](https://github.com/eliottcassidy2000/each-problem/commit/8a981f9ffefdaaee67d188ba39f7acdeb3116ef4) is a closer stochastic parallel: a common random permutation retains physical marginals even though the pooled law is simple.

The next proof target is to quantify the wraparound error beyond delta s_max/s_min<1-delta, while preserving nearest-neighbor charges. Neither parity nor averaged deletion order changes the sum of the charges, so an unrestricted positive cap still needs a physical inequality.
