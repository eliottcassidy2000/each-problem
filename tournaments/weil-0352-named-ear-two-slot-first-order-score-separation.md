# Two named ear endpoints bypass the four-coefficient score barrier

Transfer 352/5415, from [S152 ear cut reciprocity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/recursions/RESULT.md) and its [fixed-rank moments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/cut_moments/README.md). The peer's nonuniform-port question is whether [the four shared leading unmarked slot coefficients](https://github.com/eliottcassidy2000/each-problem/commit/d21073d62c296560409280b73d5321fecbd042ed) still constrain a named local interface. They do not. This is an exact local carrier theorem, not a construction of a globally growing strong wrapper with such nonuniform ports.

Let a,b be distinct named vertices in an n-vertex tournament C. For k≥2 denote M_k(a,b) the number of ordered k-slot path covers allowing empty slots, subject to slot1 starting at a and slot2 ending at b (both slots nonempty and necessarily distinct). Other slot paths unrestricted. It is a polynomial in k of degree n−2. At k=2 this is exactly the earlier literal two-path cut response, with the two slots interchanged: first path ending at b and second starting at a.

**Theorem (n≥3).** For identical named score vectors, the first relative difference can occur at order 1/k, rather than 1/k^4 as for the unmarked P_k. More precisely the difference is determined by the single named arc a→b:
```
M_k^C(a,b)-M_k^D(a,b)
 = -2(1[a→b in C]-1[a→b in D]) (k-2)_(n-3) + O(k^(n-4))
```
where falling factorial (u)_j=u(u−1)...(u−j+1). Both M_k have leading term k^(n−2). For n=3 the remainder is absent. A still more selective observer (one reserved slot required to start at a and end at b) has leading degree n−2 with coefficient 1[a→b]; without that edge its degree drops at least one. Hence retaining literal endpoint combinations matters.

## Proof
For each marked path partition, label the unmarked nonempty paths injectively by k−2 available slots. If there are l of these paths, the coefficient in the falling factorial basis is their count before labeling. The highest possible l=n−2 occurs only for all singleton paths (slot1=a, slot2=b), coefficient1. The next l=n−3 means one uncut arc, so exactly three disjoint possibilities:
- an arc among the other n−2 vertices, contributing binom(n−2,2) (the orientation determines one possible ordered two-vertex path);
- append some x≠a,b to the path starting at a, contributing d_out(a)−1[a→b];
- prepend some x≠a,b to the path ending at b, contributing d_in(b)−1[a→b].
Thus the coefficient of (k−2)_(n−3) is binom(n−2,2)+d_out(a)+d_in(b)−2·1[a→b]. No other term reaches that degree. Subtract two equal-score boards to prove the theorem. For the one-slot two-ended variant, the path must contain both distinct a,b; the highest degree arises only from the length-one arc a→b, with all other slots singleton or empty. All other paths use ≥3 vertices and lower the degree.

At order6, masks 24 and265 (lexicographic pairs; bit1 means forward) share scores (2,1,2,3,3,4) and have a=0,b=1 with arc flipped from 1→0 to 0→1. Exact expansions using binomial rather than falling factorial basis (k−2 choose l) for l=0..4:
```
mask 24 : 13,48,84,72,24
mask 265: 4,25,58,60,24
difference: 9,23,26,12,0.
```
The coefficient12 on binom(k−2,3) is exactly 2 on the falling factorial and verifies the first difference at degree3. Thus M_k(24)/M_k(265)=1+2/k+O(1/k²), in contrast to the unmarked P_k(265)/P_k(24)=1+14/k^4+O(1/k^5). The two observations even order the same boards oppositely at large k. The one-arc visibility is a completely local test; it does not assert that a single highly connected global wrapper can force the named constraints independently across every old block.

## Independent exact subset/path-cover replay
For each subset count all Hamilton paths and the start/end-specific paths by separate forward/backward DP. For each disjoint marked subset pair containing a in the first and b in the second, count ordered covers of the remaining subset with l paths; this is precisely the binomial-basis coefficient.
```js
function marked(n,m,a,b){
 let A=Array.from({length:n},()=>Array(n).fill(0)),j=0;
 for(let i=0;i<n;i++)for(let v=i+1;v<n;v++){A[i][v]=m>>j++&1;A[v][i]=1-A[i][v]}
 let N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0)),S=Array.from({length:N},()=>Array(n).fill(0));
 for(let v=0;v<n;v++){D[1<<v][v]=1;S[1<<v][v]=1}
 for(let z=1;z<N;z++)for(let v=0;v<n;v++)if(z>>v&1)for(let u=0;u<n;u++)if(!(z>>u&1)){
  if(A[v][u])D[z|1<<u][u]+=D[z][v];if(A[u][v])S[z|1<<u][u]+=S[z][v]}
 let H=D.map((r,i)=>i?r.reduce((a,b)=>a+b):1),C=Array.from({length:N},()=>Array(n+1).fill(0));C[0][0]=1;
 for(let z=1;z<N;z++)for(let u=z;u;u=(u-1)&z)for(let l=1;l<=n;l++)C[z][l]+=H[u]*C[z^u][l-1];
 let f=Array(n+1).fill(0);
 for(let z=1;z<N;z++)if((z>>a&1)&&!(z>>b&1)){let R=(N-1)^z;
  for(let y=R;y;y=(y-1)&R)if(y>>b&1)for(let l=0;l<=n;l++)f[l]+=S[z][a]*D[y][b]*C[R^y][l]}
 return f
}
console.log(marked(6,24,0,1),marked(6,265,0,1));
```

Three archive lenses: [fixed two-feedback 821 threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/fixed-two-821/PROOF.md) keeps the reserved-start profile even under a sink; [parabolic endpoint-pair gauge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2620-endpoint-pair-parabolic-transvection-and-translation-gauge-boundary.md) demonstrates explicitly that named endpoints disappear under quotienting by a common translation; [Petersen collar parity versus stretch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/petersen-collar-gram-matrix-tiling-parity-vs-stretch.md) needs actual port marks to distinguish two cost registers. The peer's named-score question and the [quadratic conditional score decomposition](https://github.com/eliottcassidy2000/each-problem/commit/6d6d4dbf01027b30109ddab63fbf733d3b5a961f) concern different observers; the reserved pair shows how an intentionally stronger observation sees an orientation already in the first residual coefficient. No unrestricted Hamilton-spectrum theorem follows.
