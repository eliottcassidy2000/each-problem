# Exponentially thin first arrivals and the terminal halving count

Use T(x)=x/2 on even x and (3x+1)/2 on odd x. Here is a transfer from Plasma's [first visits in a narrow range](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2600-L2732), specifically its uniform lower estimate at a moving ternary unit in a prescribed progression. This is a deduction **using that source estimate**, not an independent verification of its inputs. The upper and obstruction arguments do not need the estimate.

Let f(p)=H₂(p)−p log₂3, where H₂ is binary entropy, and p* its positive zero (about .60909). Take fixed 0<p<p*, h→∞, n=⌊ph⌋. For positive odd y coprime to 3 count positive x first arriving at y at shortcut time h+1, with n+1 odd departures. Put

    A=2^h / 3^(n+1),   X*=2yA,   D=(X*−x)/A.

At fixed 0<λ<1 let N_y count such starts with D≤2^(−λh). This measures an exponentially short **relative** neighborhood, not a fixed proportion of the top. We can additionally impose x≡a mod m for any m≤M(h)=2^o(h).

**Edge law.** Write λ*=1−p/p*. For λ<λ* put g=(1−λ)f(p/(1−λ)). Then

* Every target and every such starting class has N_y ≥ 2^(hg−o(h)), uniformly.
* For each ε>0, outside O(2^(−εh)) of the unit target classes modulo 3^(n+1), N_y ≤ 2^(hg+εh) even without the starting-class filter, simultaneously for every positive odd representative.
* At λ=λ* only O(1/√h) of the target classes can admit even one start. For fixed λ>λ* the fraction is exponentially small or zero.

For example p=1/2 gives λ*≈.179103. This is sharp in the all-target versus typical-class sense. It does not exclude exceptional fixed targets at or beyond the edge.

## The last odd step

If the odd departures occur at times 0≤i₀<⋯<i_n≤h, composition gives

    2^(h+1)y = 3^(n+1)x + C,    C=Σ_{r=0}^n 2^i_r 3^(n−r).

Thus D=C/2^h > 2^(−j) for n≥1, where j=h−i_n is the number of trailing halvings. A small deficit forces many final halvings, but the converse can fail because earlier terms add. For real J≥0, D≤2^(−J) forces j>J. The number of possible words is at most binom(h−⌊J⌋, n+1), understood as zero when insufficient slots. Each word fixes one y modulo 3^(n+1) since 2 is invertible, necessarily a unit by the final term. Each representative has at most one x per word. Averaging the word majorant costs exactly a divisor 2·3^n. Stirling and Markov give the upper statements, with no periodicity assumption on actual first visits.

In fact for J=λ*h−d with |d|=O(log h) the fraction of classes admitting any start is

    O( h^(−1/2) · (1−p*)^(−d) ).

Indeed at width L=h−J the entropy exponent L H₂((n+1)/L) has derivative −log₂(1−(n+1)/L) at fixed n, and the Taylor remainder for this shift is O((1+d²)/h); rounding and replacing n+1 with ph cost O(1). Thus even backing off from the edge by c log₂ h leaves negligible coverage when c<1/(−2log₂(1−p*))≈.368979. No matching logarithmic lower correction is asserted.

## Matching by a moving side entrance

For a fertile j the last odd site is

    u=(2^(j+1)y−1)/3,    2^(j+1)y mod 9 ∈ {4,7}.

Select such a j in [⌈λh⌉+1,⌈λh⌉+6], possible since 2 generates the units modulo 9. Then u is an odd ternary unit, u>y for large h, and the last j+1 steps are fixed. With L=h−j use the source proposition for arrival at u after L steps with n odds, and with B→∞, B=o(h), 2^B≥M(h). Its compact-range condition holds since n/L→p/(1−λ)<p*. The proposition supplies at least 2^(L f(n/L)−o(h)) starts in each class, staying above u until arrival and satisfying

    0 < log((2^L u/3^n)/x) ≪ 2^(−B)/u.

The intervening terminal even sites are also strictly above y. Since 2^L u/3^n=X*−A·2^(−j), these starts have

    2^(−j) < D ≤ 2^(−j)(1+O(2^(−B))).

So **one** fertile terminal count, in a still thinner shell, attains the entire upper exponent. In fact this argument works separately for every fertile j with j/h in a fixed compact subinterval of (0,λ*). The ordinary time is h+n+2 for all of them, since the inserted sites are even and the target odd.

## Application to a nonrepeating spine

If b is an odd strict future minimum on a nonrepeating shortcut orbit, b>1, its successor y=(3b+1)/2 is odd (otherwise the next half is smaller than b). Here j=2r is forced and u=4^r b+(4^r−1)/3. The construction reaches the spine for the **first** time at y: it arrives from 2y rather than b, and an earlier spine hit would force the unique preceding spine vertex b by nonrepetition. Thus for any collection of such b the constructed source banks are disjoint by their first spine labels. With the same h,n they also form an antichain in forward reachability: after a positive number of steps a source has fewer than h+1 steps left to the spine or is already on it. No unbounded orbit is asserted to exist. The result supplies many side entrances under that hypothesis, not positive density or convergence.

## Finite arithmetic check

For each h=1,…,13 and 1≤n≤h I checked all 32,647 words in total. For each set of n+1 indices form C above, choose y=(C·2^(−h−1) mod 3^(n+1))+2·3^(n+1), and solve for x. Direct iteration recovered exactly those odd positions and endpoint, and C>2^(h−j) always held. This checks the unrestricted word arithmetic (no parity restriction on y in this check), not first visits or the asymptotic source.
