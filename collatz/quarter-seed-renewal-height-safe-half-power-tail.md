# Height-safe quarter-seed renewals have a sharp half-power failure rate

2026-12-25 UTC. Continue the [O^a EOE quarter-seed renewal](https://github.com/eliottcassidy2000/each-problem/commit/ae0e637d53a054dffd7e16a324a08c8c04f5a706) and [the 18-step height-safe census](https://github.com/eliottcassidy2000/each-problem/commit/88772ec0b2eb7efb985e43f6222e6fb4ec8ee21e). On the fixed-a rail, as a grows, the conditional density of starts for which this *particular* smaller quarter seed joins before the original drops is 1-Theta(a^(-1/2)). The rule here requires exact synchronized adjusted equality at the aligned pair; a different rival, or a join not respecting that precise clock, is not counted.

Write theta=log_2 3 and gamma=1-theta/2>0. After the named central prefix and the companion prefix the aligned sites are X=9y+1 and Y=y; as n varies over the rail, y runs on an odd-step arithmetic progression and is uniform modulo every fixed power of 2 in natural relative density. Let tau be the first equality of sites and adjusted odd counts for this pair on Haar y. The [Plasma pair lemma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L123-L156) at d=2,I=1 gives P(tau>t)=Theta(t^(-1/2)). The central marginal word is fair. Let J_t be its odd count, B_t=2J_t-t, and
```
D_t = t-theta J_t = gamma t-(theta/2)B_t,
C = max_(0<=t<=tau) D_t.
```
This C is the largest loss in base-two *slope height* before the actual adjusted join, not the number of clock steps.

For every fixed 0<eta<gamma, the following distributional brackets hold for large u (integer clock boundaries can be rounded):
```
P(tau>u/(gamma-eta))-O_eta(exp(-c_eta u))
 <= P(C>u)
 <= P(tau>u/(gamma+eta))+O_eta(exp(-c_eta u)).
```
For the upper bound, if tau is at most u/(gamma+eta), seeing D_t>u before then requires a fair-walk deviation of order u. Reflection or the maximal Hoeffding bound makes its probability exponentially small. For the lower bound, whenever tau exceeds u/(gamma-eta), evaluate D_t at floor(u/(gamma-eta)); failure to exceed u again takes a deviation of order u. No conditioning of the fair central walk on the join time is needed. Consequently P(C>u)=Theta(u^(-1/2)). If a separate theorem gave a regularly varying leading constant for tau, these brackets would transfer it to C by letting eta tend to zero; we only use the two-sided order here.

The log initial slope budget at the aligned central site is
```
u_a=a log_2(3/2)+log_2(3/8).
```
The shorter prefixes before alignment have slopes >1 for all sufficiently large a. After alignment the central slope prefactor stays >1 through the join exactly when C<u_a. There is no equality at a positive number of shortcut steps, by unique factorization of the slope 3^J/2^t. On every finite word cylinder the actual root height comparison agrees with this strict slope test for every sufficiently large lift: ordinary affine intercepts are fixed and nonnegative, and a strict slope less than one eventually dominates an additive intercept. A finite cutoff in tau therefore makes the statement an exact natural relative density. Removing the cutoff is legitimate since the set tau beyond the cutoff is itself a finite parity predicate of density O(t^(-1/2)), and eventual success or failure can differ from the truncated classification only there. Taking u=u_a gives the stated 1-Theta(a^(-1/2)) density, without claiming all y or uniform ordinary Collatz descent.
