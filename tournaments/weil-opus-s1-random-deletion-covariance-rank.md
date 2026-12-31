# Opus S1: exact random deletion-card covariance and all-order rank

Source: recovered [opus S1 heading](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63025), actual [Claim A verification script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/verify_claim_a.py) and [mu distribution](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/n6_mu_distribution.py) read. The correction is to use the residual tournament on V minus the entire cycle, keeping separate cycle occurrences with the same support. By the already proved odd-cycle collection formula, mu(C)=H(T minus V(C)). Claim A is already proved; we extend the residual observer to arbitrary potentially overlapping deletion cards.

Let T be a uniform labeled tournament on N sites, A,B fixed nonempty subsets of sizes a,b, intersection c. Normalize X_A=H(T[A])/(a!/2^(a−1)). Exact covariance is

Cov(X_A,X_B) = sum_(j>=1, 1<=r<=j, 2j+r<=c) [2^r/r! * binom(j−1,r−1) * (c)_(2j+r) / ((a)_(2j)(b)_(2j))],

where (x)_k denotes falling factorial. In particular the covariance is strictly positive iff c>=3. For c<=2 the two counts are actually independent: the only possibly shared edge can be conditioned on, and the distribution of each count does not depend on its orientation by converse symmetry. In a mu experiment conditioned on one specified directed cycle being present, the remaining induced tournament is still uniform, so this formula applies to its residual induced cards without additional independence assumptions about multiple cycle events.

## Proof
Expand the product of 1+arc-sign along a Hamilton order, average over all permutations. The Walsh coefficient on a specified edge set can be nonzero only when the graph is a disjoint union of paths, with every positive path length even: a selected component must occur as a contiguous interval of the order, and flipping an odd-length interval cancels. For 2j edges in r even-path components, contraction leaves a−2j ordered blocks; orient each positive path component either way. Thus the signed coefficient is ±2^r/(a)_(2j), with sign dependent on reference directions along these named paths and not on a. The same coefficient on B has the same sign. Orthogonality of the fair arc bits restricts common nonzero modes to edge sets supported on A intersect B. To count them, write j as an ordered composition into r positive half-lengths (binom(j−1,r−1) choices), assign the 2j+r distinct vertices in order along the paths, then divide by 2^r for path reversal and r! for component order. Multiply by the two coefficients, proving the formula. Notice exact occurrence multiplicity rather than unmarked support count.

## Full rank of the homogeneous card bank
For fixed k, take all k-subsets A of [N]. The covariance matrix is a nonnegative linear combination of the inclusion Gram matrices W_l W_l^T, W_l[A,S]=1[S subset A], |S|=l. Indeed the formula groups by l=2j+r and (c)_l=l! binom(c,l). For k>=5 every k is such an l: the integer intervals [2j+1,3j], j>=2, cover all integers >=5. The coefficient of W_k W_k^T=I is strictly positive. Thus this entire covariance matrix is positive definite for every k>=5 (also k=3). No nonzero real linear combination of these same-size Hamilton counts is constant on all labeled tournaments, even when the cards overlap very heavily.

The exceptional k=4 has only l=3; covariance equals (1/12) W_3 W_3^T. Rank is min(binom(N,3),binom(N,4)) for N>=4. An elementary proof of full smaller-side rank: let U_r send the basis r-subset to the sum of its (r+1)-supersets and D_(r+1)=U_r^T. Counting remove/add pairs gives D_(r+1)U_r−U_(r−1)D_r=(N−2r)I. If r<N/2, norm squares prove injectivity of U_r; if r>=N/2, complements turn the adjoint into U_(N−r−1), which is injective. Use r=3. Hence N>=8 has exactly binom(N,4)−binom(N,3) independent centered linear identities; these are precisely the coefficient banks with zero triple incidence. For k=1,2 all counts are constant. This is a linear rank statement, not injectivity of a deck fingerprint, which is nonlinear.

## Replay
All 33,867 labeled boards through order six, 43 possible pair sizes/intersection profiles with union of that order. Exact integer cross-products, no sampling. H computed independently via subset path DP.

```js
const F=[1n];for(let i=1;i<=8;i++)F[i]=F[i-1]*BigInt(i);
const fall=(n,k)=>k>n?0n:F[n]/F[n-k];
const C=(n,k)=>k<0||k>n?0n:F[n]/F[k]/F[n-k];
function expectNum(a,b,c){let s=F[a]*F[b];for(let j=1;2*j+1<=c;j++)for(let r=1;r<=j&&2*j+r<=c;r++)s+=2n**BigInt(r)*C(j-1,r-1)*fall(c,2*j+r)/F[r]*F[a-2*j]*F[b-2*j];return s}
let checks=0,boards=0;
for(let n=1;n<=6;n++){
 let pairs=[];for(let a=1;a<=n;a++)for(let b=a;b<=n;b++){let c=a+b-n;if(c>=0)pairs.push({a,b,c,A:(1<<a)-1,B:((1<<b)-1)<<(n-b),sum:0})}
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 for(let z=0;z<2**edges.length;z++){let out=Array(n).fill(0);edges.forEach(([i,j],k)=>{if(z&(1<<k))out[i]|=1<<j;else out[j]|=1<<i});
 let H=Array(1<<n).fill(0),dp=Array.from({length:1<<n},()=>Array(n).fill(0));H[0]=1;for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let mask=1;mask<1<<n;mask++){for(let i=0;i<n;i++){let v=dp[mask][i];if(!v)continue;H[mask]+=v;let p=out[i]&~mask;while(p){let bit=p&-p;p-=bit;dp[mask|bit][31-Math.clz32(bit)]+=v}}}
 for(let p of pairs)p.sum+=H[p.A]*H[p.B];boards++}
 for(let {a,b,c,sum} of pairs){if(BigInt(sum)*2n**BigInt(a+b-2)!==expectNum(a,b,c)*2n**BigInt(edges.length))throw Error([a,b,c,sum]);checks++}
}
console.log({checks,boards})
```

Three archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [false dependence after projection](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e), [degree-dependent tail detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The [peer's bounded-score radial correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798695102753449) uses the same even-path cancellation but a spherical projection; here both named cards preserve their common actual edges. No new Claimed A proof or unrestricted Hamilton-spectrum result.
