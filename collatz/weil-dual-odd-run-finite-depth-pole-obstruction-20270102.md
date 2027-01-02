# Finite-residue dual odd-run supersolutions must diverge as s approaches one

AI-assisted extension, following the team's exact physical-lift compiler for J_s=(I-sV)^(-1)U, with U f(y)=f(2y), V f(y)=1_(y=2 mod3) f((2y-1)/3). This is a restriction on finite-depth positive potentials, NOT the radius of the true operator.

Let f>0 be constant on each residue class modulo 3^h, h>=1. If J_s f <= C f everywhere, 0<s<1, then
C^(3h) >= s^h/(1-s).

Proof: At -1 all odd inverses keep the point fixed, so (J_s f)(-1)=f(-2)/(1-s) and C f(-1)>=f(-2)/(1-s).
Starting in the cylinder -2 mod3^h, choose a common inverse prefix with exactly h odd steps mapping it onto Z_3. For a unit cylinder at remaining depth d>=2, at most three doublings reach mod9 residue 2 or8 (cycle 1,2,4,8,7,5), then O maps onto a unit cylinder of depth d-1. At depth1 at most one doubling reaches residue2 mod3, then O maps onto Z_3. Thus at most 3h-2 even steps in the prefix. Select its starting physical lift which ends at -1/2 and append E; the final point is -1. Decompose the resulting literal word into e<=3h-1 blocks, each several O followed by E. The positive operator J_s^e contains the word with weight s^h. Iterating the supersolution gives C^e f(-2)>=s^h f(-1). Multiply both inequalities. C>=1 follows from J_s>=U and the permutation action of U on the finite residue bank. Hence C^(3h)>=C^(e+1)>=s^h/(1-s).

Equivalently any desired fixed C>1 requires h >= log(1/(1-s))/(3 log C-log s). This remains true with an exact shared-lift compiler; increasing iteration count at fixed h cannot avoid it. A uniform near-critical certificate approximately C=1.52 must increase residue depth at least logarithmically as s rises. This does not imply the bound is attained or give the correct actual radius.

Independent exploratory Float64 max-iteration, 100 normalized steps, no rational certification: h=6,8,10 at s=.98 had maximum output/input ratios 1.6970,1.6242,1.5807; at .995, 1.9092,1.7886,1.7087; at .999, 2.2435,2.0397,1.9661. These are only numerical observations, not improved bounds on the freezing threshold. Credit the team's exact stopped-word recurrence and linear cylinder access argument. Archive lenses: [physical return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [clopen address](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). No Collatz descent result.
