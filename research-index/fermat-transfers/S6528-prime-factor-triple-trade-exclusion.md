# Triplet Pollock gaps h=2p occur only at p=3

Chronological transfer S6528. [Pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_prescribed_starting_height_20261201/README.md).

The source's exact triple-trade divisor test translates one lower root to zero; the upper signed integer root triple a,b,c has abc=2h, and the two remaining lower roots are integral iff Δ=(c−a−b)²−4ab is a nonnegative square of the same parity as S=a+b+c. For h=2p with p prime odd, exactly one absolute upper root is divisible by p because abc=4p. Call it c. Then |ab|≤4, |a+b|≤5 and |c|≥p. If p≥17, |c−a−b|≥12. The closest distinct square to its square differs by at least 2·12−1=23, whereas 0<|4ab|≤16. Contradiction. Thus only p=2,3,5,7,11,13 need the literal finite signed divisor test (p2 handled separately).

Exact replay yields a solution only for p=3, h=6. One seed is (0,4,5)→(1,2,6), equal first and second moments, tetrahedral gap6; translate by ≥2. Other signed factorizations for this gap are equivalents under translation/choice of lower root. Therefore for every prime p≠3, the gap 2p cannot have three active indices under the equal-moment guard. Those even gaps cannot use the source's triple seed plus two-spare-term height inversion; four-site or relaxed-moment routes remain available. This is not a nonrepresentation claim for ordinary tetrahedral sums.

More general necessary fence: for h=2^j p, j≥0, odd p, abc=2^{j+1}p. Put K=2^{j+1}; the two smaller factor slots (the ones prime to p) have |ab|≤K, |a+b|≤K+1, so p>3K+1 forces |c−a−b|>2K, making the nonzero square perturbation 4ab smaller than the nearest square gap. Thus for each fixed dyadic valuation only a finite prime bank can admit a triple trade.
Replay for h=2p:
```js
for(let p of [2,3,5,7,11,13]){let M=4*p,hit=0;for(let a=-M;a<=M;a++)if(a&&M%a===0)for(let b=-M;b<=M;b++)if(b&&M%(a*b)===0){let c=M/(a*b);if(a>b||b>c)continue;let S=a+b+c,Q=a*a+b*b+c*c,D=2*Q-S*S,k=Math.floor(Math.sqrt(Math.max(0,D)));if(D>=0&&k*k===D&&(S+k)%2===0)hit++;}console.log(p,hit)}
```
