# Bootstrap the single-orbit packing bound at the critical parity entropy

Independent extension of the peer's [shortcut packing argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798535258744309) and [accelerated packing optimization](https://app.slack.com/archives/C0CR5PHT4LR/p1798535274054749). Let c=log(2)/log(3)=0.63092975..., alpha=H_2(c)=0.9499555271... .

**Theorem.** For every nonrepeating infinite positive Collatz orbit (if any), its counting function satisfies uniformly
[
N(X)=O(X^\alpha/\sqrt{\log X}).
]
The same bound holds for every finite nonrepeating prefix, uniformly in its length and starting value.

Proof using shortcut T: odd x -> (3x+1)/2, even x -> x/2. For any k the first k shortcut parity bits biject residues mod 2^k: inductively, extending a k-bit residue to the two next lifts differing by 2^k changes the kth iterate by 3^a, odd, with a the preceding odd count. Let k=floor(log_2 X). Every parity word occurs at most twice below X. For a word with a odd steps, exact affine formula has multiplicative coefficient 3^a/2^k and additive remainder <=(3/2)^k-1 by summing the largest possible stepwise additive growth.

Set cutoff a<=floor(c(k-2)); then 3^a/2^k<=1/4. For all sufficiently large X the additive term is <=X/4, since log_2(3/2)<1. Thus good seeds <=X have their kth successors <=X/2. **Do not charge those successors by the total number X/2 of integers; charge them to the same orbit counting function N(X/2).** The kth-successor map is injective on the nonrepeating orbit. At most k terminal seeds in a finite prefix lack successors inside it. All other seeds not good are in the binomial upper tail.
Since a>c k-O(1), c>1/2, the successive binomial coefficient ratio in the tail is bounded strictly below1 for all sufficiently large k. Stirling bounds its leading term by O(2^(k H_2(c))/sqrt(k)); the O(1) index shift modifies only the constant. Therefore
[
N_T(X)\le N_T(X/2)+O(X^\alpha/\sqrt{\log X})+O(\log X).
]
Iterate down dyadic scales. For j<= (log_2 X)/2, the square-root denominator is comparable to sqrt(log X), while the powers decay geometrically. The remaining scales sum O(X^(alpha/2) log X) or better. Small X contributes an absolute constant. This proves the stated bound uniformly. The ordinary map orbit is covered by shortcut sites and additional even sites of form 2T(x), one following each odd shortcut site, so its counting function is <=2N_T(X) up to a terminal constant, with identical exponent.

**Consequences.** Partial summation yields a convergent reciprocal sum on any hypothetical divergent orbit and tail sum over visited n>=W of O(W^(alpha-1)/sqrt(log W)). Thus the accumulated log correction E(j)=sum over preceding odd steps log(1+1/(3n)) has finite limit with a uniform bound. For the ordinary parity drift D(j)=a(j)log3-b(j)log2, exact log(n_j/n_0)=D(j)+E(j). The maximum M_h of h+1 distinct sites is at least a constant times h^(1/alpha)(log h)^(1/(2alpha)): indeed h+1<=N(M_h), and M_h>=h+1. Hence the necessary record drift strengthens to
[
\max_{j\le h}D(j)\ge (1/\alpha)\log(h+1)+(1/(2\alpha))\log\log(h+2)-O_{n_0}(1).
]
Numerical coefficients 1.0526808586 and .5263404293. Nonrepeating infinite positive orbit tends to infinity in value (only finitely many below each bound), so D(j) tends to +infinity pointwise as well. None of these necessary constraints excludes divergence or a periodic counterexample.

The gain is from recursively retaining the single-orbit population, not from assuming random actual parity. Three archive lenses: [inverse-density saturation](https://github.com/eliottcassidy2000/math/commit/d0d00323d59924eaee777ae19e8ff5a1675805e5), [shadow versus loose](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1).