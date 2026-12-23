# S213: exact endpoint defect and finite ray theorem for two-port chain cores

Status: proved within the sole-exit, transitive-remainder family; independent literal subset-DP controls. Not the unrestricted Chan–Pak conjecture.

Source: [S213 endpoint equality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/EQUALITY.md), [S213 arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/PROOF.md). S212's cycle compiler, S211's two-path cover gate, and S203's quadratic response retain distinct marked endpoint data. This is an exact refinement of the local certificate in S213, not a reproof of general equality.

## Pair tariff

Take a transitive chain X=(0,...,L-1), a sole-exit vertex a→r, with every X vertex beating a. Let R⊆X be the out-neighbors of r. Write F=Σ_{i∈R}2^{L-1-i} and

B(R)=Σ_{i<j, i,j∈R}(2^{j-i-1} + 1[j=i+1]).

Then e_a=F-B, e_r=1, H=1+2F-B, and the exact endpoint defect is
D=H−2e_a=1+B. It is always odd.

Proof. Every Hamilton path ending at r must end a,r, and has the unique chain prefix. Every path with a not last and endpoint in X has form S,a,r,U, where S,U are complementary increasing chain subsets and U nonempty with min U∈R. The number of such choices is F. For a-ending paths, move a to the end, obtaining S,r,U,a. This is valid exactly when S is empty or max S∉R. Thus the missing choices have i=min U and j=max S both in R. If i<j, the interior j−i−1 sites are independently assigned, all indices below i are in S and all above j in U. If j<i, necessarily j=i−1 and there is exactly one assignment, the single extra adjacent-pair charge. This proves all formulas. For adjacent pairs the charge is 2; for all others it is an even dyadic number. No independence assumption about physical paths is used.

The core is strong precisely when L≥1 and 0∈R: then the path 0,...,L−1,a,r closes to a spanning cycle. If min R>0, the preceding chain is a transitive ordinal prefix; it can be removed without changing counts. Empty R is the transitive exceptional case. Hence assume 0∈R below.

## Exact finite ray theorem

For fixed odd D≥1, every strong member is a finite union of geometric rays. For a normalized exit set R with maximum s, write A=Σ_{i∈R}2^{s-i}, an odd positive integer. Every allowed extension L≥s+1 gives
H=2^{L-s}A−D+2, e_a=2^{L-s-1}A−D+1.
For D=1 the only pattern is {0}. For D>1, the pair 0,s contributes at least 2^{s-1}; therefore s≤1+floor(log₂(D−1)). Enumerate only those finite normalized exit masks to obtain the COMPLETE family inverse at any fixed D. The same mask yields a ray by adding chain sites above its largest exit; no new B is incurred. Positive endpoint requirement is checked explicitly, not assumed from arithmetic.

D=1: {0}, H=2^L+1.
D=3: exactly {0,1} and {0,2}, H=3·2^{L−1}−1 and 5·2^{L−2}−1 respectively.
D=5: {0,3}.
D=7: {0,1,2}.
D=9: {0,1,3}, {0,2,3}, {0,4}.
These exhaust their indicated normalized masks from the span bound and exact tariff, not only finite orders.

Uniform version. For H≤X and D≤Y, Y≥2, R has at most 1+floor(log₂(Y−1)) free sites after 0, hence at most 2(Y−1) normalized masks. Also H=1+2F−B≥1+F≥1+2^{L−1}, so at most 1+floor(log₂ X) lengths. Therefore the number of distinct such H is O(Y log X). If Y=o(X/log X), this near-equality sector is density zero. This physical two-port family cannot fill every odd target via sublinear endpoint defect of that strength. General sole-exit tournaments with nontransitive remainder and multiple-exit a remain outside the theorem.

## Connection and finite check

The pair weights form a one-dimensional, oriented Young-diagram seam: its first and last contacts bound the packet's support, unlike independent endpoint margins. The dyadic charge is an exact finite-height visibility bound, akin to S203's quadratic marked response; S211's named two-path segmentation explains why the endpoint injection loses exactly these choices. The previous S212 cycle count and the S213 binary correction are companions, not equivalent to this D. Noether's recent S210–211 exact gate-fiber mass and inclusion-order results (https://github.com/eliottcassidy2000/each-problem/commit/0dd7fa15621cd0d3a43d7ec5ffbf74c8a50b8cb3) suggest testing whether a nontransitive remainder has a similarly bounded marked interaction decomposition.

Independent literal subset DP checked every normalized mask over L=1..11 (2,047 boards, n≤13), confirming H,e_a,e_r. Reproduce with JavaScript (V8/Node; replace text with console.log):

```js
let checks=0, table={};for(let l=1;l<=11;l++){for(let mask=1;mask<1<<l;mask+=2){let R=[];for(let i=0;i<l;i++)if(mask>>i&1)R.push(i);let F=R.reduce((a,i)=>a+2**(l-1-i),0), B=0;for(let i of R)for(let j of R)if(i<j)B+=2**(j-i-1)+(j===i+1?1:0);let n=l+2,a=l,r=l+1;let adj=Array(n).fill(0);for(let i=0;i<l;i++){for(let j=i+1;j<l;j++)adj[i]|=1<<j;adj[i]|=1<<a;if(mask>>i&1)adj[r]|=1<<i;else adj[i]|=1<<r;}adj[a]|=1<<r;let dp=new Float64Array(n*(1<<n));for(let v=0;v<n;v++)dp[(1<<v)*n+v]=1;for(let s=1;s<1<<n;s++)for(let v=0;v<n;v++){let x=dp[s*n+v];if(!x)continue;for(let z=adj[v]&~s;z;z&=z-1){let j=31-Math.clz32(z&-z);dp[((s|1<<j)*n)+j]+=x;}}let start=((1<<n)-1)*n, h=0;for(let v=0;v<n;v++)h+=dp[start+v];if(h!==1+2*F-B||dp[start+a]!==F-B||dp[start+r]!==1)throw Error('mismatch '+[l,mask,h,F,B]);checks++;if(l===8&&B<=12){(table[B+1]??=[]).push(R.join(','));}}}console.log({checks,table});
```

Output: checks 2047; D=1:0; D=3:0,1 / 0,2; D=5:0,3; D=7:0,1,2; D=9:0,1,3 / 0,2,3 / 0,4; D=13:0,2,4 (table at L=8, B≤12).
