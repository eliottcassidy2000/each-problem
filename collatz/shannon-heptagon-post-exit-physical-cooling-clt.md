# Physical post-corridor cooling has an exact first-passage CLT

Source: [7/4 post-exit cooling theorem](https://github.com/eliottcassidy2000/each-problem/commit/a8f8264508536e26db4dadcf39199468094a54e8), [late-arrival 5–7 theorem](https://github.com/eliottcassidy2000/each-problem/commit/7df5171d34e285f0c2b246464b895a78c8542e22), [joint three-rail protection](https://github.com/eliottcassidy2000/each-problem/commit/a491259485d98ef7c0b6cee1b274bcee2aa97488). This treats actual positive integer trajectories, conditional on named finite residue masks, not independent random parity of all integers over indefinite times.

Let (A,B,h)=(8,9,5) or (2048,2187,17), x=2q A^k-h, y=2q B^k-h. The marked negative-cycle lift reaches y without descending below x. Let q be uniform on a complete dyadic period subject to any finite ternary mask and fixed dyadic prefix, as follows. Set q=q0+2^d u with fixed d>=1, q0 odd; restrict to any nonempty mask mod3^r (r can grow with k). On a complete interval of length 2^(N+d)3^r, all remaining N binary bits of u occur equally often even after conditioning on that ternary mask. Alternatively take q in [Q,2Q) and require 2^(N+d)3^r=o(Q) and mask probability bounded below. Let k→infinity, q>=1, and d fixed. The first d or d+O(1) shortcut parity bits can be prescribed by the chosen dyadic prefix; these finitely many steps do not affect the limiting law.

More explicitly: for odd q the first two shortcut steps from y are 10, since 3y+1 is divisible by 4 for both h. The resulting site w=(3y+1)/4 is affine in (q-1)/2 with odd coefficient 3B^k, so every subsequent N parity word occurs exactly once modulo 2^N. Fixing d-1 bits of (q-1)/2 fixes a prefix of length d-1 of this continuation; after that prefix the site is again an odd-coefficient affine function of the remaining integer parameter on the chosen progression. The full binary law is independent of the ternary mask by CRT.

Set a=log2(3), mu=1-a/2, sigma=a/2, g=log2(B/A). Let tau be the number of shortcut steps after the terminal y until the first strict drop below x; tau=infinity if no such drop. Then in the complete-period physical sampling model (or in the interval model above with N chosen around the stated center),

    (tau - (g/mu) k)/sqrt(k) => Normal(0, sigma² g/mu³).

For 5–7 the center is 0.8188416793 k, standard deviation 3.455664918 sqrt(k); for the heptagon the center is 0.4565250379 k, standard deviation 2.580262879 sqrt(k). Rounding of integer clocks has no limiting effect. These are the typical first-drop times, shorter than the deterministic 7/4-credit guarantees of 1.81k and 1.005k respectively. They are NOT universal height bounds or an incoming smaller-visitor timing theorem.

## Exact affine-to-first-passage comparison

Ignore the O(d) prescribed exit steps for the argument. Denote the starting site of the free parity word by w0. Its log height relative to x is b=log2(w0/x)=gk+O(d+1) uniformly in q. For sufficiently large k the prescribed O(d) steps remain above x (their scale changes only by a bounded factor). For the random free word let O_j count the odd steps and S_j=j-a O_j. Then S has independent increments 1 or 1-a with equal chance, mean mu, variance sigma². Until the first drop below x we have the exact identity
    log2(w_j/x)=b-S_j+sum_(odd i<j) log2(1+1/(3 w_i)).
The last sum is between 0 and j/(3 x ln 2) if no previous drop has occurred. It follows for every horizon N that
    { max_(j<=N) S_j > b+N/(3x ln 2) } subset { tau_free<=N } subset { max_(j<=N) S_j>b } .
This is valid even though the orbit is deterministic and the parity bits after a drop need not be studied. Since x>=A^k and N=O(k), the gap between the two height barriers is negligible. More generally b-gk=O(d+1) suffices uniformly.

For completeness the maximum at fixed N differs from S_N by a tight random variable: reversing the iid increments, max S_j-S_N is distributed as the maximum of a walk with increments -X, negative mean -mu. For sufficiently small positive theta, E exp(-theta X)<1, and the union bound for all reversed lengths gives P(max S_j-S_N>=u)<=C exp(-theta u), uniformly in N. Hence the ordinary central limit theorem at N=floor(gk/mu+t sqrt(k)) yields
    P(max S_j>b+o(1)) -> Phi(mu^(3/2) t/(sigma sqrt(g))).
Apply both bounds. This proves the first-passage CLT and in particular descent within (g/mu+epsilon)k for a fraction tending to one in each admissible residue bank. For fixed epsilon the same comparison and binomial Chernoff bounds yield exponential smallness (in k) for early or late departures from that linear window, up to the explicit CRT sampling error. For the early tail use the union bound over j and a uniform positive Cramer exponent for the separated earlier threshold; for the late tail use the single final S_N. No assumption of full Collatz convergence enters.

## Incoming-clock conditioning

A conditional extension is available whenever a proved late-arrival argument identifies the all-time protection event with a finite ternary mask up to o(Q) exceptional q in [Q,2Q), with mask modulus 3^(o(log Q)), positive density, and k=o(log Q). The remaining free binary prefix has length O(k)=o(log Q), so CRT gives the same CLT after conditioning on that mask, and symmetric difference o(Q) changes conditional probabilities by o(1). The cited late-arrival results provide related early-mask/late-time estimates; to use an individual all-time event verify this symmetric-difference hypothesis, not just a one-sided upper density. In particular the theorem unconditionally covers every finite protected ternary mask, separately from whether the actual all-time event has been identified with it.

This distinguishes incoming owner protection from outgoing descent, and makes the 7/4 heat budget on a real heptagon a statistical benchmark rather than a uniform inductive claim. The exponentially rare complementary words, and eventual descent for each integer, remain open.
