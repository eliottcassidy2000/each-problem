# A difference-weighted exchange test beyond the shielded interval

Let A be 3-AP-free in [0,N), and write Δ=r_3(N)−|A|. Fix an interval I of length L, write E=A\I and m=|A∩I|. Delete exterior sites independently with named probabilities p_a. For each u∈I let G_u be the graph on E whose edges complete a 3-AP with u; let Π(G) be the probability that the deletion set covers G and put Z_u=Π(G_u). For distinct u,v let O_uv⊂E be the (at most three) literal possible old owners completing u,v to a 3-AP. Define
```
J_uv = Π(G_u ∪ G_v) − (prod_{a∈O_uv} p_a) Π((G_u ∪ G_v)[E\O_uv]).
```
The probability in the second term uses the unchanged deletion probabilities on the smaller graph. If O_uv is empty, J_uv=0. In general J_uv is the exact probability that both sites are freed individually yet still conflict through at least one exterior survivor. Thus the subtraction is necessary: raw joint liberation charges pairs that can actually coexist.

Take any 3-AP-free template C⊂[0,L) and write r_C(h)=#{(c,c+h)∈C²}. Then the following necessary inequality holds for the actual interval maximum:
```
m + Δ + sum_{a∈E} p_a
 ≥ ( |C| sum_{u∈I} Z_u − sum_{u<v in I} r_C(v−u) J_uv ) / (2L−1).
```
In the shielded case (all O_uv empty) this is the [peer's actual extremizer exchange inequality](https://github.com/eliottcassidy2000/each-problem/commit/98d1a998cd5a01057982227ecd3e13d417083fab) with C extremal, but it also prices the literal boundary of unshielded intervals. With an AP-free template the two-new/one-old triples are the only conflicts still to check. In particular no independence approximation for the two unary blocker graphs is needed.

**Proof.** Translate I to [0,L). Drop the m interior sites. For each deletion outcome and shift t∈[−L+1,L−1], keep the individually freed candidates inside t+C. Remove a vertex from every remaining conflict edge (at most one per edge). The resulting replacement has no internal AP (it is contained in t+C), no one-new AP by individual liberation, and no two-new AP by graph pruning. Its size is at least candidate count minus conflict count. Cardinality optimality bounds the resulting board by r_3(N). Average first in t, which counts a given site exactly |C| times and a given ordered u<v exactly r_C(v−u) times. Then average in deletion; the probability J_uv is obtained by subtracting the event of joint release and deletion of all O_uv, after conditioning on those deletions. This proves the formula.

## A divisor-filtered variant

Choose L,D with M=1+floor((L−1)/(2D−1)) and D≥2, take C extremal in [0,M), and choose λ uniformly from any nonempty set P of primes in [D,2D). Use λC as the template, which fits in [0,L). The site weight stays |C|, and the pair weight for distance h becomes
```
 (1/|P|) sum_{λ∈P, λ|h} r_C(h/λ)
 ≤ |C|·floor(log h/log D)/|P|.
```
Indeed each counted distinct prime divides h, so their product is at most h. Using this may trade a smaller template for a much cheaper boundary interaction; distance better than 1 can no longer stand in for all differences. For example, writing S=Σ Z_u and T=Σ J_uv, the divisor bound yields an exchange obstruction whenever |C| (S−T floor(log(L−1)/log D)/|P|)>(2L−1)(m+Δ+Σp_a). Without the divisor bound, one can simply evaluate the exact weighted pair sum rather than using T.

The [path-and-square theorem](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b) evaluates each Z_u. For J_uv it is the union graph and the old-owner deletion event that must be retained; separate one-point statistics do not in general give the answer. Three archive lenses: [the corrected second moment](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) keeps shared terms; [inclusion versus nonzero Betti numbers](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) distinguishes two successful local tests from a successful simultaneous test; [tile-diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) motivate weighting the literal difference, not just counting pairs. This is a necessary inequality for actual extremizers. A useful negative balance for near extremizers has not been proved; neither signed mean nor the fixed-length asymptotic follows.
