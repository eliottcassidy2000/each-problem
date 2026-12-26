# Origin-sensitive physical inverse coupling and zero-minority rolling survivors

## Conditional endpoint bank

After fixing a literal forward shortcut or ordinary Collatz word on a named dyadic start class, the endpoint has affine form y=A+2^s 3^u j (u is the total actual odd count, j runs over N consecutive integers). This follows by following the affine maps through the consumed dyadic bits, fixing any final parity through one additional bit if needed. The step 2^s is coprime to 3; the ternary digits of depth u are not fresh.

For theta=log_2 3<a<a0=1.641794..., put f(a)=a log_2 a-(a−1)log_2(a−1). A literal depth-r inverse exponent word with cost <=ar fixes one residue modulo 3^r. For r>u such a word costs at most N/3^(r−u)+1 endpoints; for r<=u its condition is all or nothing. Counting words by binom(floor(ar),r) proves that the conditional relative exceptions over L<=r<=h, L>u, cost

    O_a(3^u (2^f/3)^L/sqrt(L) + 2^(f h)/(N sqrt(h))).

This yields a physical endpoint expansion whenever those terms tend to zero and the endpoint lower height pays O((3/2)^L) early normalized carry, using the [simultaneous inverse entropy proof](https://github.com/eliottcassidy2000/each-problem/commit/f88537e674287d965b64bfd1654714186a17c9b7). No independence of residue and physical height is assumed.

A uniform conditioning counterexample: x=-1 mod2^k for the initial positive odd start. Its first k ordinary even steps alternate with k odd steps and the released endpoint obeys y+1=3^k(x+1)/2^k. After t further ordinary steps ending at an odd endpoint, the actual inverse word returning to x has r=k+o and E=k+e with o+e=t and E/r<=1+t/k. If t/k<a0−1, every such physical endpoint has a below-threshold inverse prefix, even while its released dyadic tail can mix. An unconditioned inverse exclusion cannot be transplanted uniformly to arbitrary released prefixes. The example does not preclude a conditional Bellman estimate for rival inverse words that extend past the known address.

## Smallest literal K=4 zero-minority survivors

For the period-window boundary 2K−2, consider blocks of a odd shortcut steps followed by one even shortcut, a∈{K−2,K−1}. For K=4 this is a=2 or 3; the [rolling periodic atlas](https://github.com/eliottcassidy2000/each-problem/commit/9833eb3492d10d77653611b099701ba7f1d786c8) explains why these gap tapes are relevant. Every finite block word has a positive start residue modulo its total shortcut length in bits. To find least physical starts for a fixed number of blocks, maintain the exact progression

    initial x=x0+M*t, current y=y0+P*t, M=2^h, P=3^o.

For next block a, require y+1=2^a mod2^(a+1). Since P is odd there is one t0 in [0,2^(a+1)) meeting that residue. Replace

    x0 <- x0+M*t0;
    y0 <- (3^a (y0+P*t0+1)/2^a−1)/2;
    M <- M*2^(a+1);
    P <- P*3^a.

The congruence gives exactly a odd shortcuts then one even; the formulas are exact, not a real approximant. Starting with x0=y0=0, M=P=1, every node is the least nonnegative start of its literal parity cylinder. The first block forces an odd positive root. Extending a prefix never decreases x0. Branch-and-bound by the current best completed start is therefore exact. Sorting the two child starts simply speeds up the search.

|complete blocks|least positive start|actual endpoint|shortcut bits|odd run word|visited nodes|
|---:|---:|---:|---:|---|---:|
|10|22067879|544179478|35|3223222333|613|
|15|129537393243|3837496798660|49|232232322222223|8281|
|20|188629308582567|33985873391259361|67|32222322333222222233|58287|
|24|276791395060118619|119823829631855114593|80|233332222232322322222232|617445|

All endpoints checked by direct shortcut iteration; for the last start every one of the 75 rolling width-six windows of the 80-bit prefix admits a period at most four. Its next sixteen bits are 1010111010110111, so it is genuinely only a finite survivor. Minima are at complete block boundary, not arbitrary partial windows. Every block expands x+1 by at least (3/2)^2/2=9/8 up to an additive half, so an infinite positive realization would diverge, but no infinite positive realization is shown or excluded.

The earlier [same-address prefix-cost atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md) and [Plasma L284 affine margin](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallk/L284_diagonal_exact_mu/_proof.md) retain the actual residues. A density-zero bank or a long finite expanding word is not a proof of ordinary Collatz.
