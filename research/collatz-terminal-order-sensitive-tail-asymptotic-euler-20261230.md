# Order-sensitive excess tails approach the optimal exponential scale

Let d=ord_p(2) for odd multiplier p≥3. The order-spaced suffix count in https://github.com/eliottcassidy2000/each-problem/commit/08ab3f6b2b1983cbc59a4504f5da69507113f904 strengthens further when the actual d is retained instead of d≥2.

Choose h=floor(bj), L=floor(aj), z∈(0,1) with 2z^(1/d)>1. The high-prefix window estimate now uses (2/p)^h rather than (2/3)^h. Low-prefix suffix choices are bounded by z^{-(j-e)/d}(1-z)^-h, by recording the nonnegative jump digits of each allowed valuation class. Summing over prefix excess e<L produces
2^-j(1-z)^-h z^-j/d Σ_{e<L}(2z^(1/d))^e.
It follows, including short depths r≤h by the whole-word composition count, that the uniform normalized excess tail is O(exp(-cJ)) for
c=min{b log(p/2), a log 2, (1-a)log(2z^(1/d))+b log(1-z)}
whenever this minimum is positive. This retains both p and d, not just d≥2.

In particular for fixed 0<a<1/2 choose z=1/2 and b=a log2/log(p/2). The third expression is [(1-a)(1-1/d)-b]log2. Since d≥log_2(p+1), it tends to (1-a)log2 as p→∞. Hence for every a<1/2, all sufficiently large odd p have a uniform-in-depth excess tail O(exp(-a(log2)J)); the implicit constant may be taken absolute for fixed a and sufficiently large p, since the geometric denominators and gap between floor choices stay bounded except a harmless factor p/2 from floor(bj). More precisely, the high factor from flooring costs p/2, so the uniform constant in p need not be claimed by this proof; fix p when using the bound, or choose h=ceil(bj) to remove that factor (then (1-z)^-h costs at most 2). The high split is valid with ceilings too whenever r>h, and short-depth suffix bound covers r≤h.

A universal coefficient can thus be obtained uniformly for large multipliers by using ceilings; for any fixed η>0 the bound has c≥(1/2−η)log2. This does not approach log2 itself with the present two-bank split (balancing high/low costs creates the half barrier). It is a quantitative large-order version of the shared-phase information criterion, not a claim of an optimal exponent or exact local dimensions. The binary alphabet generalizes to d distinct first-step residues; this tail improves their upper local-dimension sublevel coefficient.

The previous fixed-p exponent was optimized only at p=3 by using d=2. The present conclusion is about the family of increasing multipliers and depths, not deterministic Collatz iteration.
