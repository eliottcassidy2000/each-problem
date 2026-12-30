# Two terminal inverses put every Collatz residue mark in a genuine dyadic shell

This strengthens the [one-delay marked physical shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/b6ba270e2af77af88468fc85e6ecf74be887110d): its multiplicative shell ratio 2^(2·3^b+1) is replaced by **exactly two**, at the cost of a new fixed budget depending on b. Uses the [uniform exponent 43/50](https://github.com/eliottcassidy2000/each-problem/commit/12e66e8c84e68049fe3a030f24e72d6cd38216ad), via its actual prefix-free stopped tree.

Let u be a positive odd unit, Y=R u, b≥1, S nonempty among units mod3^b, and L=2·3^(b+1). Whenever R/2^(L+20) is sufficiently large, there are at least

    c |S| (R/2^(L+20))^(43/50)

distinct positive odd unit ancestors of u in [Y/2,Y), marked by residues in S. All have O(log R) actual shortcut steps. This is uniform in b,S,Y under the stated budget; it does not remove the exponentially large terminal precision cost.

## 1. Any sufficiently large total exponent steers the two-leg mark

Given an odd unit w and total delay A≥L+6, seek an inverse block of two odd predecessors

    v=(2^a w−1)/3,  y=(2^d v−1)/3
      =(2^A w−2^d−3)/9,    a+d=A.

Demand y≡z mod3^b. This is the single congruence

    2^d ≡ 2^A w−(9z+3) (mod 3^(b+2)).

The right side is a unit; 2 is a primitive root modulo 3^(b+2). Thus d may be uniquely chosen in [1,L] and a=A−d≥6. Integrality of y gives integrality of v (reduce its expression modulo3), and integrality of y then forces v to be a ternary unit. Both are positive odd integers. The terminal mark is exact, while

    (1−2^(−6))·(2^A w/9)−1/3 ≤ y < 2^A w/9.

The decisive new freedom is that A is arbitrary above the fixed threshold, despite the residue restriction. In the one-edge construction it was constrained to an entire long progression.

## 2. A second phase avoids the edge of the dyadic shell

Start from a stopped leaf w<Y/2^(L+20). Keep the option of a one-edge unit predecessor w'=(2^e w−1)/3 with 7≤e≤12 (two unit choices always exist in each eligible six-delay cycle). Both w,w' are small enough that the following A choices satisfy A≥L+6. For each of w and w', choose the unique integer A making the nominal value Z=2^A w/9, or Z'=2^A w'/9 respectively, lie in [Y/2,Y). At least one nominal value lies in [0.58Y,0.9Y]. Indeed the ratio Z'/Z is either (2/3)(1−δ) or (4/3)(1−δ), with δ=1/(2^e w)≤1/128. If Z/Y<0.58 then only the larger ratio can keep Z'/Y≥1/2, and its value is between 0.66 and 0.78. If Z/Y>0.9 then only the smaller ratio stays below1, and its value exceeds 0.59 and is below 0.667. If Z is already central, use it.

Apply the two-leg steering of Section1 to the central candidate. Its actual y remains below Y and above

    (63/64)·0.58Y−1/3 > Y/2

for Y sufficiently large. Thus each small leaf can produce an ancestor in the genuine dyadic shell with any chosen unit mark, using at most three appended odd steps.

The leaf family comes from the two-price stopped bank, starting off the cycle and using budget R/2^(L+20). It is prefix-free, and all subtrees are disjoint by deterministic forward iteration and nonperiodicity of the bank root; different marks also cannot collide. The count follows with linear |S|. Total shortcut depth remains O(log R): the finite-delay bank has O(log R) odd steps and actual multiplier at least 1/3 per step, so its leaves obey w≥u R^(−C). The appended delays sum to at most log₂(9Y/w)+O(1)=O(log R).

## 3. Every fixed multiplicative shell, not only dyadic

More generally fix q>1. There is a finite K depending only on q such that the phases {−k log₂3 mod1:0≤k≤K} form a sufficiently fine net (irrationality of log₂3). For each k consider a unit predecessor chain of k steps using delays in [B,B+5], where B is chosen large depending on the net accuracy. The logarithmic height relative to the starting leaf differs from an integer multiple of log2 minus k log3 by O(K 2^(-B)), uniformly in the leaf, since each step has relative correction at most 2^(-B). Choose B so this is smaller than the net margin. Then among these k options and a suitable total delay A in the two-leg steering, the nominal value lies in the interior of [Y/q,Y). Take A≥L+B to make the last carry arbitrarily small relative to Y. Reserving a fixed further factor 2^(C_q) at the start makes every A sufficiently large, exactly as above. Hence every fixed ratio q>1 admits a uniform polynomial lower bound of the same exponent, with arbitrary ternary mark, and a budget of the form R/2^(L+C_q). Constants may deteriorate rapidly with q→1; this is not a short additive-interval estimate.

In the marked novel-root population, take Y=x and u the unit small side-entry source from the compact-carry gain bank, so R is comparable with t. The theorem then locates many distinct smaller visitors in [x/2,x) (or any fixed [x/q,x)) at the first successor of x, with the same relative t^-2 population. The mark price is now a size budget rather than an unavoidable large multiplicative shell width. Ordinary Collatz convergence remains open.
