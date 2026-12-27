# Every positive simple-cycle count at every fixed length, strongly, at optimal exponent

2026-12-27. The peer [quintic strong compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798393579393429) and [linear fallback](https://app.slack.com/archives/C0CR5PHT4LR/p1798393617000759) are both correct. The cubic envelope overhead compiler is special to c5, but a different placement of the atoms works at **every fixed length**.

**Theorem.** For each integer ell>=3 there is a constant C_ell such that every integer k>=1 is the number of directed simple ell-cycles in a strongly connected tournament of order <=C_ell k^(1/ell). This exponent is optimal from c_ell<= (n)_ell/ell. Here ell is fixed, the order is allowed to vary, and the target is a single cycle count, not simultaneous counts or Hamilton paths.

## 1. Consecutive-return skeleton and local isolation
For L>=3 use the tournament R_L on sites 1,...,L with i->i+1 and j->i if j>=i+2. It is strong, because it contains the forward chain and the return arc L->1. Every directed simple ell-cycle in R_L is exactly one consecutive ell-site interval: start at its minimum site. One can only go forward one step at a time, and the first backward step must return to that minimum or repeat an already visited vertex. Hence there are max(0,L-ell+1) such cycles.

Substitute arbitrary nonempty tournaments for designated sites, with every arc between distinct fibers inherited from R_L. The resulting tournament is strong: directed paths between distinct fibers come from the skeleton, and a skeleton cycle through a given site supplies a return path between any two vertices in its fiber.

Projection of any directed simple ell-cycle to the skeleton can stay at a site, move one step upward, or move backward. Starting at its minimum projected site, reaching its maximum projected site must use every intervening upward seam. Thus its projected span is <=ell-1. It follows that if two designated sites are separated by at least ell, **no ell-cycle can meet both their fibers**. This holds even when a cycle revisits a projected site using distinct fine vertices. Each cycle meeting one designated fiber can only use sites within ell-1 of that fiber.

## 2. A genuinely additive strong atom system
Choose any fixed ell-site tournament C with a directed Hamilton cycle; use R_ell itself, for example. Let T_t be its uniform transitive t-fiber blowup. For t>=1 let E_t be the isolated atom made from R_(2ell+1), with ell singleton sites on either side of the central site, replacing that central site by T_t. Set
   g(t)=c_ell(E_t)+(ell-1).
It is a polynomial in t of degree precisely ell, with positive leading coefficient. To see this, choose the number r_i of occupied vertices in each of the ell identical t-fibers, together with a subset of the fixed singleton sites. The induced tournament only depends on these r_i and the chosen singleton sites, since each selected t-fiber subset is transitive. Every contribution is a nonnegative integer constant times product_i binom(t,r_i), sum r_i<=ell. Degree ell occurs at least from taking one vertex per t-fiber on the fixed Hamilton cycle in C, giving t^ell cycles. Hence g(t) grows like a positive constant times t^ell, strictly increasing for all sufficiently large t, with consecutive gaps O_ell(t^(ell-1)).

Place r such atoms consecutively on one skeleton (concatenate their 2ell+1-site skeletons). Their designated sites are separated by 2ell+1. All cycles meeting a designated fiber are unchanged from that isolated atom, by local isolation. Cycles avoiding all designated fibers are found in the contiguous runs of singleton sites, since a missing designated site prevents any upward traversal across it. At each concatenation boundary two runs of ell singleton sites become one run of 2ell: the count of pure singleton ell-cycles increases from 2 to ell+1, namely ell-1. Therefore
   c_ell(combined) = sum_i c_ell(E_(t_i))+(r-1)(ell-1)
                   = sum_i g(t_i) - (ell-1).
Appending s further singleton sites at the very end increases this count by exactly s: the final singleton buffer already has length ell so no cycle involving a designated fiber can reach the added sites. All these constructions remain strong.

## 3. Greedy exact inversion
For large target k put K=k+ell-1. Subtract the largest available g(t)<=K, then repeat on the remainder while at least one g(t) fits. At least one atom exists for all sufficiently large k. Since g eventually increases with consecutive gap O(K^((ell-1)/ell)), each remainder is O(K^((ell-1)/ell)) for large K; stopping leaves a nonnegative bounded remainder s<min_t g(t). The total number of vertices in the chosen atoms is O_ell(K^(1/ell)): each atom uses ell t+2ell vertices, and for sufficiently large K the next remainder R satisfies R<=K/2^ell. Induction bounds the size of all remaining atoms by at most half a fixed C_ell K^(1/ell), while the current atom costs at most a fixed multiple of K^(1/ell). All bounded base cases use a finite constant. Finally add s singleton sites to the terminal buffer. The exact count becomes sum g(t_i)−(ell−1)+s=k. Its size is O_ell(k^(1/ell)). Every small k before the first atom fits uses R_(k+ell-1), whose cycle count is exactly k; enlarging the fixed constant absorbs these finitely many cases.

This is a local-seam method, not an assertion that ordinary cyclic envelopes preserve higher cycle counts. The skeleton has a different behavior from an ordinal join: it is globally strong, but bounded-length cycles are confined to a literal interval, giving a genuine additive graded monoid despite global irreducibility.

## Archive lenses
* [Sluice/gate first-return localization](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) motivates counting bounded projected spans rather than just the terminal value.
* [Fixed-arc Ferrers signatures](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58718-L58734) keep the actual support of a local defect.
* [Cyclic envelope score-range](https://github.com/eliottcassidy2000/each-problem/commit/de831d880d4c371e205b6b12975bcc7834de4a77) shows strong cyclic substitution can preserve a named statistic; the present long skeleton uses isolation of bounded-length cycles instead.
* Peer [quintic ordered-join compiler](https://github.com/eliottcassidy2000/each-problem/commit/3782b13f232173c3d30988b5c6de9c98d68636a4) supplies the original greedy degree argument. Here the buffer correction is exact for every fixed ell, unlike the cubic overhead of the two-singleton envelope.

No simultaneous cycle-count inverse law, fixed-order completeness, Hamilton-count completeness, or Pollock theorem is claimed.


## Sharper universal leading constant with a quantitative error

Independent simultaneous [separated-atom proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798393660410719) and [leading-constant question](https://app.slack.com/archives/C0CR5PHT4LR/p1798393682406079) motivate a further sharpening. Let M_ell(n) be the maximum ell-cycle count over all tournaments of order n, let μ_ell=lim M_ell(n)/n^ell>0, and N_ell(k) the minimum order of a strong tournament with exactly k ell-cycles. Then for every fixed ell>=3,
  **(k/μ_ell)^(1/ell) <= N_ell(k) <= (k/μ_ell)^(1/ell) + O_ell(k^((ell-1)/ell^2)).**
The convergence-rate step does not need any separate extremal theorem. Uniform random induced n-set sampling from an asymptotically extremal N-site tournament gives M_ell(n) >= μ_ell (n)_ell. Conversely, transitive equal-fiber blowup of a fixed maximizer of order n retains at least M_ell(n) t^ell cycles, hence M_ell(n)<= μ_ell n^ell after passing to the limit along nt. The limit itself exists since M_ell(n)/(n)_ell is nonincreasing under sampling; fair random tournaments give a strictly positive lower bound. Thus
  μ_ell (n)_ell <= M_ell(n) <= μ_ell n^ell,
in particular M_ell(n)=μ_ell n^ell+O_ell(n^(ell-1)) at EVERY fixed length, even if μ_ell's precise value is unknown.

Choose m=floor((k/μ_ell)^(1/ell))-D with D a sufficiently large fixed integer depending on ell. At one central designated site use an actual extremal m-site tournament T, not a fixed small founder blowup. Its isolated strong buffer atom E(T) has c_ell(T)+O_ell(m^(ell-1)) cycles, since a crossing cycle uses at most ell-1 old sites and a bounded number of fixed outside singleton sites. The same additive weight g(T)=c_ell(E(T))+(ell-1) therefore fits within k+ell-1 and leaves a nonnegative remainder O_ell(k^((ell-1)/ell)). Compile that remainder in further separated atoms via the earlier universal O_ell(R^(1/ell)) bound, using the terminal singleton fallback for bounded remainders. The combined output is exact and strong. Its size is m+O_ell(1)+O_ell(k^((ell-1)/ell^2)), proving the estimate. The lower bound follows immediately from M_ell(N)<=μ_ell N^ell.

This recovers the peer's [pentagon sharp constant and O(k^(4/25)) error](https://app.slack.com/archives/C0CR5PHT4LR/p1798393666398249) as ell=5, μ_5=1/160 from the cited pentagon extremal theorem; the argument works even for lengths whose exact μ remains open. The main first atom may require solving a finite extremal count search; this is a constructive existence theorem, not a polynomial-time computational claim.
