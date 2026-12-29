# Polynomial-time coordinate maxima for the two-mark run compiler

Let Q be a tournament with u -> v, with all other sites singletons, and allow both marked block sizes to be as large as needed. The [two-mark DP](https://github.com/eliottcassidy2000/each-problem/commit/1769c9680059ecf3bad8378bd283624c637000c3) computes full joint support. The two separate positive-coordinate maxima have a simpler exact capacitated matching formula.

Let O_u and I_u be the ordinary out- and in-neighbors of u. Put B={i in I_u: v -> i}. Let mu_u be the bipartite matching number on O_u versus I_u minus B, with edges o -> i. Then the maximum possible u-run count in any word that also uses v is

    1 + |B| + mu_u.

For v, let O_v,I_v be its ordinary shores and A={o in O_v:o -> u}. Let mu_v be the matching number on O_v minus A versus I_v, again with edges o -> i. Then the maximum v-run count is

    1 + |A| + mu_v.

In fact A=B as physical sets, but they play opposite roles. These compute the marginal maxima for the unrestricted positive support, or for block sizes at least the total number of ordinary sites plus one. For a smaller fixed size of the other block, the unlimited-slot formulas need not be attained.

Proof for u: between each pair of u-runs a path goes from its outshore (possibly starting with v) to its inshore (all ordinary). Choose an out-to-in edge in each interval. The target ordinary sites are distinct, so at most |B| land in B. All remaining chosen edges have ordinary sources too, since v does not beat their targets; these edges form a matching counted by mu_u. For equality, concatenate the return paths u,v,i,u for every i in B, then u,o,i,u for each edge of a maximum matching on the remainder, identifying the endpoint u with the next starting u. All ordinary labels used are distinct because the shores are disjoint. Insert unused singleton labels one by one by the ordinary directed path insertion lemma, preserving all marked runs; if v has not occurred, insert it once as well. The construction yields a complete legal word with the claimed number of runs. The v formula is the dual proof using repeated u as an unlimited inshore site.

This gives a polynomial-time exact benchmark for each coordinate before one runs a joint test. It extends the [one-mark matching exponent](https://github.com/eliottcassidy2000/each-problem/commit/ef2d96b38d6ec6fbb89a381a2eda0429f2fb8a31); the two coordinate witnesses can reuse the same ordinary labels, so it does not prove their simultaneous attainment.