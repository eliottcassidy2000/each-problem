# The normalized 7/4 reverse-first-crossing bank is typically real-expanding

This quantifies a missing sign in the marked-shell theorem of [Cauchy](https://github.com/eliottcassidy2000/each-problem/commit/0a21ed7a555a7fc2e179b518b900d81c1d224a32), [Shannon's deduplicated selector](https://github.com/eliottcassidy2000/each-problem/commit/791fc4158f24f6d9fccffd456ae96471cf3314bd), and the [absolute short-prefix tariff](https://github.com/eliottcassidy2000/each-problem/commit/e1fff4b37b836e918faa48688789307e3b730755). The sparse ternary endpoint bank is real arithmetic information, but the normalized histories do not usually descend in *height* over their recorded block.

Let iid valuation symbols k>=1 have probability 2^(-k). Put S_m=7m−4K, K=sum k, and τ the first m with S_m>0, terminal overshoot h∈{1,2,3}. Denote by q the (positive) crossing probability, and use the normalized law conditional on τ finite. The symbolic word is subsequently read reversed in forward time, which has the same odd count m and K. Its forward real multiplier is G=3^m/2^K.

**Theorem.** Under the exact normalized first-crossing word law,
    E log_2 G > 1/40.
Consequently for r independent crossing words the product of their forward real multipliers exceeds 2^(r/80) outside O(exp(−c r)) probability, for some absolute c>0. The actual marked dyadic shell comparison transports this sign to physical endpoint heights: if its r=Theta(log X) and cap hypothesis holds, all but polynomially small fraction of marked (x,K) histories end at y >= x 2^(r/80) >= X^(1+δ) for some δ>0. Since the forward affine correction is positive, no lower-bound carry loss is needed. In particular sparse ternary landing alone on that marked population is not a descent certificate.

Proof. Put α=7−4log_2 3, so 4 log_2 G=h−αm. The exact integer inequality 3^12>2^19 gives α<2/3. It suffices to lower-bound
    L=E[(3h−2τ) 1_(τ finite)].
Compute the first 1000 odd depths by a prefix-sum dynamic program: a[K] counts noncrossing words of previous odd depth with total K. For the next depth m, the number of words at total k before imposing crossing is the prefix sum of a indices <k. If h=7m−4k>0, the word crosses exactly then; otherwise retain it. For crossing words up to m=1000, total k<=1750. Hence a fixed denominator 2^1750 counts the entire truncated expectation exactly. The replay below proves L_truncated>1/3 (approx .430829, but only the rational lower bound is used).

For the omitted tail choose R=26/25. Exact integer comparison proves γ=E R^(7−4k)=R^7/(2R^4−1)<983/1000. The first-crossing probability at depth m is <=P(S_m>0)<=γ^m by Markov. Therefore the total possible negative contribution to L from m>1000 is at most 2 sum_{m>1000}m (983/1000)^m<1/100, again a direct rational comparison. Hence
    E log_2 G >= L/(12q) > (1/3−1/100)/12 > 1/40,
using q<=1. Exponential moments of τ under the crossing law follow from this very tail bound; |log_2 G|<=O(τ). A standard exponential Markov argument then gives the stated exponential lower-tail bound for the iid sum of log multipliers. For the physical marked shell use the uniform dyadic word-law comparison and the exponentially probable cap, exactly as in the source theorem. Composition preserves x times the real multiplier plus a nonnegative offset, proving the physical growth claim.

Integer replay:
```js
let N=1000,Kmax=1750,a=Array(Kmax+1).fill(0n);a[0]=1n;
let L=0n;
for(let m=1;m<=N;m++){
 let b=Array(Kmax+1).fill(0n),prefix=0n;
 for(let k=1;k<=Kmax;k++){
  prefix+=a[k-1];let h=7*m-4*k;
  if(h>0){if(prefix){if(h>3)throw Error("impossible");let w=prefix<<BigInt(Kmax-k);L+=BigInt(3*h-2*m)*w}}
  else b[k]=prefix;
 }
 a=b;
}
if(3n*L<=1n<<1750n)throw Error("prefix");
if(!(1000n*26n**7n <983n*25n**3n*(2n*26n**4n-25n**4n)))throw Error("tilt");
const tailnum=2n*983n**1001n*(1001n*17000n+983000n),tailden=1000n**1001n*289n;
if(100n*tailnum>=tailden)throw Error("tail");
```
The cap on k in this DP cannot discard a prefix of any word that crosses by m<=1000, because total halvings are increasing. All comparisons are exact integer comparisons.

Interpretation: reversing a first-crossing word makes its proper forward prefixes positive in debt, but its final debt is also positive, not a zero or negative return. The [strict positive-winding radial fence](https://github.com/eliottcassidy2000/each-problem/commit/95db9fa718b34a3f0cab57c05d1fccbf9cb412f5) supplies descent on its genuinely contractive subfamily; the conditional word law instead has positive average real drift because of the many short expanding packets. For a deterministic eligible-root owner the same exponential bad-pair bound transfers with the peer's logarithmic (indeed square-root logarithmic) multiplicity loss. This says almost all eligible choices expand, rather than assuming their sparse ternary endpoints are smaller. It does not imply that these roots never subsequently descend, nor that actual semantic first births are all eligible. The next physical join must use the compressed endpoint register or a subsequent paid forest, rather than a one-block descent assertion.

Archive lenses: [exact critical time tail](https://github.com/eliottcassidy2000/each-problem/commit/51057ee140e09559914abc3495c807d60d038abd) uses the different maximal affordable weight on first hits; [negative 9/8 shadow family](https://github.com/eliottcassidy2000/math/commit/84e232fc2a3a7b8a2828325d0dea21920ac39319) keeps the signed affine branch; [late first-hit joins](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md) separates the time of a real meeting from merely landing in a common chart. The scope is exactly the normalized capped marked-word law, not an independence assumption about a single integer's infinite orbit.
