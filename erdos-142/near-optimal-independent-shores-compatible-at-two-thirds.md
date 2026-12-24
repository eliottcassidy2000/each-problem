# Erdős 142: compatible near-maximizers can stay below the second-moment threshold

Write r(m)=r_3(m). Fix k≥3 and take h=(k+1)^j, m=kh. On a set of indices j of asymptotic density one there exist two AP-free shores A,B in [0,m) with the following properties:
- both have r(m)−o(r(m)) sites;
- A∪(B+h) is itself AP-free;
- |A∩(B+h)|/r(m)→(k−1)/k;
- |A∩B|/r(m)≤(k+1)/(2k)+o(1).

In particular k=3 gives a clean shift in the short-shift window at shifted overlap 2/3, below 1/√2, and repair |A\B|≥(1/3−o(1))r(m). This is an obstruction for a route allowing a vanishing *relative deficit*, not an assertion about both shores exactly maximizing.

## Proof

At scales h=(k+1)^j put t_j=log(h/r(h)). Subadditivity gives r((k+1)h)≤(k+1)r(h), hence t_j is nondecreasing. Also t_j=o(j). For an elementary proof of the latter, fix a large integer B≥2. In [0,(2B)^d) take vectors with d digits from {0,…,B−1} on a most populous Euclidean squared-norm shell. Digitwise 3-AP equations have no carries, and a strict convexity argument excludes any nonconstant progression on one shell. The shell has at least B^d/(d(B−1)^2+1) sites. Choosing the largest d with (2B)^d≤h gives liminf log r(h)/log h ≥log B/log(2B); let B grow. Thus the average forward increment of t_j tends to zero. There is a density-one subsequence on which the individual increment tends to zero: for instance choose a decreasing positive threshold piecewise on successive sufficiently late tails, using the zero density of indices with increment exceeding any fixed threshold. Equivalently on that subsequence r((k+1)h)=(k+1−o(1))r(h).

Choose U maximizing the (k+1)h-window. Its consecutive h-blocks each have ≤r(h) sites, so all have (1−o(1))r(h). Take A as the first k blocks and B as the last k blocks translated back by h. Both shores are near-maximal because r(m)≤kr(h), and their shifted union is exactly U. The overlap consists of the middle k−1 blocks. The unshifted intersection names pairs x,x+h in U. Those pairs form a matching (two with a shared endpoint would give a forbidden 3-AP), so its cardinality is at most |U|/2.

Sources: [Weil's integer second-moment bound](https://github.com/eliottcassidy2000/each-problem/commit/23f9662a531ae9749550b23e1568fc8cea272bc5), [the weighted shift roster](https://github.com/eliottcassidy2000/each-problem/commit/b42e0372422ec5d886c3e3a7fb16a52654f9f72d), the [single-shift plateau correction](https://github.com/eliottcassidy2000/each-problem/commit/f9aefe897c132934d99b6e2b340038cd6cd19cc8), and [dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). No consequence for the signed square or cube means follows.
