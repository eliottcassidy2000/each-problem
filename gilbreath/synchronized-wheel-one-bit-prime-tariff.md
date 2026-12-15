# One Boolean prime label suffices for the synchronized wheel tariff

The [full transport bound](https://github.com/eliottcassidy2000/each-problem/blob/e4b67cfeeeccf8996988d014ef0f29f5ac3322de/gilbreath/synchronized-wheel-uniform-prime-mass-transport.md) asks for an entire histogram to compute the best cutoff. To obtain its equilibrium coefficient at W=15015, **only one fixed Boolean label per prime is needed**, with an exact endpoint correction. More generally an arbitrary coarse observation certifies the same linear bound whenever it determines this bit. This is the counting analogue of the common-frame warning from the Petersen deletions: it matters which labeled cut is read, not that all prime classes were seen.

On the hypothetical odd three-loss rail write gaps as 2(1+Ht), with t nonnegative integer, and assume H≡−2 mod W. Rescale v=x/4 mod W so v_next=v+a−t, with a=(W+1)/2. For an origin s, lift v to u(v)=(v−s) mod W in [0,W). Let B_s(v)=1 if u(v)≥W−a, and 0 otherwise. The lifted supply is u(v)+a−WB_s(v). The backward transport cost is at least lifted supply minus lifted demand, since that difference is in (−W,W) and congruent to t. Summing over G gaps gives the exact lower bound
```
sum(t) >= a G - W N_s + u(v_first) - u(v_last),
N_s = number of starts v with B_s(v)=1.
```
Taking the maximum over all origins recovers the full directed-cycle matching lower bound: it chooses a cut with zero flow in the minimum free transport. But a prescribed good origin needs just a single tally and no per-class histogram. The count uses starts, not all labels, and the endpoint term is signed.

For W=15015, a=7508, s=58, the hit arc is [7565,15073) cyclically on the v wheel. It contains 2874 unit residues among 5760. A sliding-window scan gives four optimal start positions 7565,9875,12648,14958 for that arc, each attaining the same 2874. Therefore if the observed bit rate is no more than its uniform unit rate plus epsilon,
```
sum(t)/G >= 1033/64 - 15015 epsilon + (u(v_first)-u(v_last))/G.
```
To reach 16 per gap the sufficient one-sided discrepancy budget is 9/(64·15015) after including the endpoint payment. This isolates the specific arithmetic estimate needed rather than requiring short-interval equidistribution separately in 5760 residue classes. It does not supply the estimate for actual consecutive primes at the required location, and thus neither gives a new unconditional cutoff nor proves Gilbreath.

Replay: initialize a=7508 and c=sum of 1_{gcd(x,15015)=1} for 0≤x<a. At start l record c and update c by adding the indicator at (l+a) modulo W and subtracting the indicator at l. Across W starts the minimum c is 2874 and the argmin positions are those above.
