# A four-site suffix escapes the shifted-prime barrier of the one-tie selector

The transitive [two-shore selector](https://github.com/eliottcassidy2000/each-problem/commit/44326494cf52ca2e3e24f85ff441cd33e42817b7) factors 2H-1 and therefore misses prime values of that shift. A nontransitive suffix gives a different shifted factor law and reaches infinitely many of those previous exceptions, on logarithmically many vertices.

Keep the transitive prefix of positive binary value x and tied a,b in that order, with b->v->a. Replace the ordered suffix by a complete tournament Q, still dominated by all prefix and tied sites. Write h=H(Q), H(empty)=1, and let S be a nonempty set of suffix vertices pointing into v. For u in Q set
    f_u = sum_{U subset Q, u in U} H_end=u(Q[U]) H(Q[Q minus U]),
and put F=sum_(u in S) f_u. Exactly
    H=(2F+h)x+F+h,  equivalently  2H-h=(2F+h)(2x+1).
The two tied sites still split around v: no prefix or suffix site lies between them within a run. The suffix vertices assigned before v form an arbitrary directed Hamilton word ending in S; the rest form a directed Hamilton word after the tied terminal. Thus a nonempty suffix before v contributes F, and an empty one contributes h precisely when b lies before v. There are x valid nonempty prefix subsets after v for either tied order, and the empty subset is allowed only when a lies after v (b before). Strongness follows if every suffix vertex reaches S inside Q, since v reaches the first prefix site and all prefix and tied sites reach Q.

Take Q on 0,1,2,3 with arcs 1->0, 2->0, 0->3, 2->1, 3->1, 3->2. It is strongly connected. Direct ordered-subset counting yields h=5 and the f-vector (7,9,6,5). In particular S={3} gives H=15x+10. At odd x=2t+1 this gives H=30t+25, so 2H-1=60t+49; whenever that is prime, the older two-shore obstruction is bypassed. Since gcd(60,49)=1, Dirichlet's theorem gives infinitely many such primes. For example x=3 gives H=55 with shifted prime 109. There are 15 distinct choices of F, namely 5,6,7,9,11,12,13,14,15,16,18,20,21,22,27, hence fifteen exact progressions from the same suffix graph. No full one-tie universality or ordinary tournament realization follows.

The underlying count is an exact suffix transfer: putting an ordered tail after Q with binary sink value J contributes (sum_U H(Q[U])H(Q[Q minus U]))J+F, while putting such a tail before Q, of length r, gives 2^r F+hJ. These follow by exposing whether the suffix-before-v word meets the last block.
