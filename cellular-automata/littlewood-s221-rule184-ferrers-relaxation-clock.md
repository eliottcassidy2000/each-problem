# S221: exact Rule184 tournament relaxation clock from Ferrers corners

Status: proved all finite tapes, exact balanced distribution and limit, checked literal CA trajectories. This is the inherited S221 physical exclusion update, not a claim about Rule30 or Gilbreath primes.

Primary source [S221 physical exclusion-tape proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/physical/PROOF.md), section 5. S221 proves that parallel swaps of every adjacent 10 are literal disjoint chain-arc flips plus endpoint transpositions, increasing the Hamiltonian path Lyapunov function, and gives the quadratic inversion-count upper bound on rounds. We replace that bound by the exact geometric time and derive the finite population law.

## 1. Label the particles and holes

Let a binary tape have r ones (labeled left to right i=1,...,r) and z zeros (labeled RIGHT to LEFT j=1,...,z). Put cell (i,j) in a Ferrers diagram iff this one is to the left of this zero. Row lengths λ_i are the numbers of zeros right of the i-th one, and are nonincreasing. The CA never changes the order of the labels within either colour. A cell corresponds to an adjacent 10 exactly when it has neither an eastern nor a southern neighbor in this diagram: no zero can lie between the particle and hole (east neighbor), and no one can lie between them (south neighbor). Thus a simultaneous Rule184 step removes precisely all southeast corners. There is no independent-flip assumption or scalar H approximation.

The lifetime of a cell is one plus the maximum lifetime of its present east/south neighbors (empty neighbors have time zero). The top-left cell is last to disappear in a nonempty diagram; its lifetime is the maximum length in vertices of an east/south lattice path from (1,1) to a cell. Every Ferrers cell (i,j) is reached by such a path of length i+j−1, entirely in the diagram. Therefore exact number of nontrivial rounds:

    T(x) = max_{i:λ_i>0}(i+λ_i−1), or 0 for empty diagram.

In particular T≤r+z−1 for mixed tape, with equality iff λ_r=z, i.e. all ones before all zeros. Each step is a physical graph update from S221, so this is an exact linear-time worst-case bound on the number of rounds, not the quadratic bound on the total number of arc flips. That total is precisely the Ferrers area Σλ_i.

## 2. Exact balanced random-tape law

Choose uniformly a binary word with m ones and m zeros. Let C=binom(2m,m), Cat_j=binom(2j,j)/(j+1). For m≥1 the exact number of words with T≤t (integer t≥0) is

    Cat_(t+1)                           if 0≤t<m−1,
    C−binom(2m,t+2)                    if m−1≤t≤2m−1,
    C                                  if t≥2m−1,

with binom beyond the range zero; the formulas agree at the stated overlapping boundary if extended to t=m−1.

First part: a tape corresponds bijectively to every Ferrers partition inside the m×m rectangle, and T≤t iff the partition lies inside staircase (t,t−1,...,1). When t≤m-1 the outer rectangle imposes no further restriction. The standard Catalan path count of subdiagrams of that staircase gives Cat_(t+1): trace the monotone boundary in a (t+1) square staying on one side of its diagonal, count all binomial paths minus paths that first cross via reflection. At t=0 there is just the sorted tape.

Second part: let S_k=#ones−#zeros in the first k bits, M=max_k S_k≥0. For one i before the last zero, at its position k, S_k=i−(m−λ_i)=i+λ_i−m. Therefore i+λ_i−1=m−1+S_k. If M>0 it is attained at such a one, since after the last zero the path only climbs to the final zero imbalance and cannot attain a positive maximum. Thus T=m−1+M on M>0; if M=0 then T≤m−1. Consequently for t≥m−1, T≤t exactly iff M≤h=t−m+1. A direct reflection of a balanced ±1 path after its first hit of height h+1 maps the paths exceeding h bijectively to paths ending at height 2(h+1). Their count is binom(2m,m+h+1)=binom(2m,t+2). This proves the exact law without a stochastic independence claim.

This also works in the high tail of an unbalanced tape: for r,z>0 and t≥max(r,z)−1, the same proof yields # with T≤t = binom(r+z,r)−binom(r+z,t+2), using endpoint reflection. Low thresholds can instead be counted by the Ferrers row caps λ_i≤max(0,min(z,t−i+1)). In the balanced case the clean Catalan first branch is exact.

## 3. Mean, fluctuation and strong physical tapes

Summing the survival probabilities gives the exact balanced mean

    E[T]=m−3/2+2^(2m−1)/binom(2m,m)
                    −(Σ_{j=1}^{m−1}Cat_j)/binom(2m,m).

The binomial term comes from the upper half of the symmetric binomial row, and the Catalan sum is the small lower-tail correction. Since Cat_(j−1)/Cat_j ≤1/2 for j≥2, the correction is O(1/m). Stirling gives E[T]=m+sqrt(πm)/2−3/2+O(m^(−1/2)). The old quadratic bound is therefore very far from a typical physical trajectory.

For x≥0 use the exact tail ratio at h=floor(x sqrt(2m)), which is ∏_{j=1}^{h+1}(m−j+1)/(m+j). Expanding its logarithm gives −(h+1)^2/m+o(1), hence

    P((T−m)/sqrt(2m) ≤ x) → 1−exp(−2x²), x≥0.

For x<0 the probability tends to zero because P(M=0)=1/(m+1). This is the one-sided Brownian-bridge maximum law, obtained here directly from binomial reflection; no random-prime analogy is needed. For strong one-apex tapes require x_first=0,x_last=1. Delete those two fixed endpoints: neither participates in any inversion and neither ever swaps; the interior dynamics is unchanged. Balanced strong tapes therefore have exactly the same law with m replaced by m−1 (assuming m≥2; m=1 deterministic sorted). Initial and final physical tournaments are strong throughout because the endpoint bits remain fixed.

## 4. Controls

131,071 direct parallel simulation controls: every binary word length0..16, including empty, homogeneous and mixed. Every round count matches the Ferrers formula. Full balanced histograms through m=8 match the Catalan/binomial split, e.g. m=4: 1,1,3,9,28,20,7,1 for times0..7; m=8: 1,1,3,9,28,90,297,1001,3432,3640,2548,1260,440,104,15,1.

```js
function pop(x){let r=0;while(x){x&=x-1;r++}return r}function bin(n,k){if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n+1-i)/i;return Math.round(x)}function cat(n){return bin(2*n,n)/(n+1)}
let checks=0,dist=[];for(let n=0;n<=16;n++){let hist=Array(n+1).fill(0);for(let v=0;v<1<<n;v++){let a=Array.from({length:n},(_,i)=>v>>(n-1-i)&1),z=n-pop(v),r=pop(v),t=0,i=0,j=z;for(let b of a){if(b){i++;if(j)t=Math.max(t,i+j-1)}else j--}let sim=0;for(;;){let b=a.slice(),change=false;for(let k=0;k+1<n;k++)if(a[k]&&!a[k+1]){b[k]=0;b[k+1]=1;change=true;}if(!change)break;a=b;sim++;}if(t!==sim)throw Error([n,v,t,sim]);checks++;if(n%2===0&&r===z)hist[t]++}if(n>=2&&n%2===0){let m=n/2,run=0,total=bin(n,m);for(let t=0;t<=n-1;t++){run+=hist[t];let expect=t<m-1?cat(t+1):total-bin(n,m+t-m+2);if(run!==expect)throw Error([n,t,run,expect]);}dist.push([m,hist.slice(0,n)])}}
console.log({checks,dist})
```

The old Zeckendorf/Ferrers boundary theme is literal here: the relaxation time is the largest diagonal address, not the area. S213's marked pair tariff, S214's positive-birth triangle closure and S221's exclusion update distinguish actual geometric first-hit times from raw Hamilton count. This gives a controllable CA case beside Gilbreath's staircase: equal parity and area alone do not identify a propagation boundary. Hardy's named SCC-completion inverse and earlier S283 shared-contact variance suggest the next step of conditioning on Ferrers area rather than treating it as a relaxation clock. It is not a proof of Gilbreath; the prime gap difference rule loses the conserved-particle Ferrers structure.
