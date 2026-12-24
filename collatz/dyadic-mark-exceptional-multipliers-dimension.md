# Dyadic mark averages: null exceptional set of full Hausdorff dimension

2026-12-24. Take q=2 and let f be a binary Collatz mark, invariant under the ordinary shortcut map above a fixed cutoff. Assume its natural mean p lies strictly between zero and one. The public [Plasma geometric-progression section](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/geometric_progressions.tex) proves Lebesgue-a.e. convergence of A_N(t) = N^(-1) sum_{k=1}^N f(floor(2^k t)) to p: q=2 gives the nonresonant parameters r=1,s=0. Its natural-mean result also gives convergence of the mean of each individual sample on each fixed multiplier interval. The latter is much weaker than uniform convergence on shrinking intervals and is all the spatial information used below.

**A finite forcing cylinder.** On the dyadic cylinder [y/2^K,(y+1)/2^K), the entire prefix through time K is constant. Its first descendant of depth K+L, with L newly fixed zero bits, has floor(2^(K+j)t)=2^j y for 1<=j<=L. For y above the cutoff, every one of these samples has mark f(y), since T(2z)=z. On the descendant,
```
A_(K+L)=(K A_K+L f(y))/(K+L).
```

**Extremes on a residual set.** In any fixed open multiplier interval, a positive fraction of depth-K cylinders have either prescribed terminal mark, for K sufficiently large, by the natural-mean calculation. Work with cylinder interiors and take L/K as large as needed. This gives arbitrarily small open cylinders forcing A_N arbitrarily close to either 0 or 1 at some N exceeding any given cutoff. The intersection of the resulting countably many open dense unions is a dense G-delta on which liminf=0 and limsup=1. This set is null. No Hausdorff dimension for the extreme subset is asserted here.

**Dimension, with quantitative excursions.** For each lambda>0 there is a set of Hausdorff dimension at least 1/(1+lambda), in every open multiplier interval, on which
```
liminf A_N <= p/(1+lambda),
limsup A_N >= (p+lambda)/(1+lambda).
```
In particular the set on which A_N fails to converge has full Hausdorff dimension, though it is Lebesgue null.

Proof: Start in a closed dyadic interval inside the given interval; disregard the countable dyadic endpoints. At stage j use a common time K_j much larger than the previous depth n_(j-1). In each of the finitely many surviving parents, retain those K_j-cylinders for which |A_(K_j)-p|<=epsilon_j and for which f(y)=i_j, with i_j alternating 0 and 1 and epsilon_j tending to zero. By convergence almost everywhere the bad-average set has relative measure tending to zero in each fixed parent. By the natural-mean calculation the exact-terminal-mark set has relative measure tending to p or 1-p. Thus, for any sufficiently large common K_j, the number of retained cylinders in each parent is at least c 2^(K_j-n_(j-1)), with c=min(p,1-p)/2 independent of the stage. Choose the first descendant of each retained cylinder at depth n_j=K_j+floor(lambda K_j). The displayed inequalities follow by the finite forcing identity along the two stage subsequences.

For completeness fix s<1/(1+lambda). Give the children of each surviving parent equal conditional mass. Choose each K_j large enough that c^(-1) 2^(n_(j-1)-K_j)<=2^(-s n_j); hence each depth-n_j child has absolute mass <=2^(-s n_j). An interval of length r between 2^(-n_j) and 2^(-n_(j-1)) meets at most three level-(j-1) dyadic parents. For r<2^(-K_j) it meets at most a bounded number of children, since their starts lie on the K_j grid; their total mass is O(r^s). For r>=2^(-K_j) it meets O(r 2^K_j) children per parent, so its mass is at most O(c^(-1) r 2^((1-s)n_(j-1)))=O(r^s). The initial level contributes a fixed constant. This mass bound gives dimension >=s by covering. Let s increase to 1/(1+lambda), then let lambda decrease to zero for the entire nonconvergence set.

This separates the arithmetic marks on real multiplier samples from any assertion about deterministic integer powers. In particular, the frozen block is a literal dyadic cylinder, not an independent sample of f.
