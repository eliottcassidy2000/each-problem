# S31x: exact relative relation compiler and a mixed-scale multiplicativity obstruction

Source [S31x](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1309-from-kind-pasteur-2026-06-22-kps-s31x-flushed-out-the-lrc.md), read in full. It claims numerical cluster multiplicativity and suggests deletion-contraction for a resonance lattice. The correct algebraic condition is a *direct sum of relation lattices*, not magnitude separation alone.

## Exact limiting product criterion

For integer speed vectors along a sequence, pass to a diagonal subsequence where every integer relation stabilizes. The phase laws converge to Haar on H=R^⊥, R the eventual relation lattice, because every Fourier coefficient is the indicator of the exact relation. For a split A,B, let R_A and R_B be the restrictions supported in the respective blocks. The limiting phase law is the product of its two marginal laws iff

R=R_A⊕R_B.

Indeed equality implies equality of every Fourier coefficient of the two laws, and vice versa. This characterizes factorization for all continuous observables, hence also boundary-null safe events. Individual safe events can factor accidentally even if the full relation law does not. A large speed ratio by itself does not exclude a bounded difference of two large speeds coupling to the core.

## Literal speed counterexample

Use core {1} and far cluster {V,V+1}, integer V→∞. Limit phases are (t,x,x+t), with t,x independent Haar turns. The far pair alone is independent (the map (t,x)→(x,x+t) preserves Haar). For a bad interval of length p≤1/2 around zero, the conditional overlap of the two far intervals at phase t is h(t)=(p−||t||)_+. Thus on the core-safe region ||t||≥p/2, the simultaneous safe mass is exactly

(1−p)(1−2p)+∫_{||t||≥p/2}h(t)dt=(1−p)(1−2p)+p²/4.

At p=1/7 this is 121/196=847/1372, whereas the product of the marginal safe masses is (6/7)^3=216/343=864/1372. Difference −17/1372; ratio 847/864. Boundary-null convergence gives these as genuine asymptotic values for integer speeds, so universal factorization fails even with arbitrarily large magnitude separation and exactly uniform far pairs. Positivity itself is not disproved.

## Relative coordinate deletion compiler

Let H be a connected phase subtorus on old coordinates and one new coordinate x. Project to the old marginal H0, with compact kernel in the last coordinate circle. If there is no nonzero eventual relation involving the last coordinate, this kernel is the whole circle (independent new phase). Otherwise its order is the positive generator d of the last-coordinate entries of R (the annihilator of the kernel is exactly these integers: a character trivial on the kernel descends to H0 and extends to the ambient old torus). Choose a relation a·y+d x=0. The conditional Haar law over y∈H0 then assigns equal mass to the d solutions x=(−a·y+j)/d mod1. This is the exact relative phase fiber, not a scalar deletion-contraction identity.

A bad interval of length p contains at most ceil(dp) of the d evenly spaced points, with open bad interval convention. Thus for d≥2 and p≤1/2, conditional safe mass is at least 1−ceil(dp)/d>0. Every such deletion/lift preserves positive old safe mass. d=1 is the deterministic coupling regime, where positivity need not follow; d=0 (no last relation) is the truly independent case. This is an elementary fiber criterion, not a Tutte polynomial.

For a literal finite integer speed vector, old gcd g and new speed v give d=g/gcd(g,v): shifting a time by j/g leaves every old phase unchanged and cycles through exactly d distinct new phases. Therefore if a primitive speed set becomes nonprimitive upon one deletion, the deleted runner can always be restored at threshold 1/14 once the smaller set has a witness. More generally the exact relative safe mass lower bound holds on the full old safe set. A primitive counterexample not already excluded by the smaller-runner theorem must have gcd 1 after every deletion. This isolates another real reduction distinct from prime omission.

The source's numerical identification of the AP boundary with the tournament's forbidden 7-count atom supplies no mathematical bijection; the specific cross-domain transfer established here is relation projection and fiber multiplicity, not numerical equality. No unrestricted LRC14 proof follows.
