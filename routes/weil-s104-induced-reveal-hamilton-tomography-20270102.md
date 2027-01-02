# S104: conditional Hamilton expectation tomography and its exact blind spot

AI-assisted research. Read both [S104 receipts](https://github.com/eliottcassidy2000/math/commit/f04c992ef8fac99c48706fd4b7c5c2ae3a6e2541), full [script](https://github.com/eliottcassidy2000/math/blob/91c63d6ed6d520a1bb595fa30301cf20a57bbf45/04-computation/prove_one_third.py) and [output](https://github.com/eliottcassidy2000/math/blob/91c63d6ed6d520a1bb595fa30301cf20a57bbf45/05-knowledge/results/prove_one_third.out). Its level-two 2(n−2)/(n(n−1)) result is exact, and equals total relative variance at n=3,4. Its extrapolation to limit 1/3 is false; the later [uniform Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) proves relative variance 2/n−14/(3n³)+O(n^-4). Here we examine a different question: how much of that fluctuation, and which deterministic cycle data, survive a physically named induced-board reveal?

## Exact conditional-mean transform

Fix a labeled induced m-vertex tournament T, m>=1. Add r new vertices; independently orient every arc not internal to T fairly. Let E_r(T) be the expected number of Hamilton paths. Write C_k(T) for the count of unordered covers of all m old vertices by k nonempty directed paths (singletons allowed). Then
E_r=r! sum_{k=1}^{min(m,r+1)} binom(r+1,k) k! C_k 2^{-(r+k−1)}.
Proof: a full permutation uses r! possible outside orders and k occupied insertion gaps among r+1. Order the k old paths in k! ways. Exactly m−k edges lie internally on these paths, so all remaining r+k−1 consecutive arcs are independent fair choices.

Define the odd-cycle support-defect polynomial
P_T(z)=sum_{P} 2^{|P|} z^{m−|supp(P)|+|P|},
where P ranges over unordered packs of pairwise vertex-disjoint directed odd simple cycles of length >=3, including empty. Each exponent is positive and congruent to m mod2. The cover count obeys
C_k=sum_P 2^{|P|} S(m−|supp(P)|+|P|,k)
with S the Stirling number of the second kind. Indeed each unordered k-partition of vertices contributes a product of the induced Hamilton counts. Apply the odd-cycle expansion to each part. Once a global pack P is fixed, contract each of its supports to a named unit; the parts may group these units and the unused singleton sites arbitrarily, giving exactly the indicated Stirling number. This is an equality of counted partitions, not an identification of cycle lengths.

Combine the formulas, using the factorial moments of a Bin(r+1,1/2) variable J:
`2^(2r) E_r(T)/r! = sum_{j=1}^{r+1} binom(r+1,j) P_T(j).`
Thus all extension expectations are equivalent to P_T rather than the full cycle-packing polynomial: the first floor((m−1)/2)+1 reads r=0,1,... invert by binomial subtraction to get P_T(j) at the consecutive positive integers; divide by z or z² according to parity, interpolate a polynomial in z². This is a finite exact decoder of the support *defect*, with no degree guess or loss in an integer cutoff. Leading known coefficient may reduce read count further.

## Smallest defect collision

Encode arcs lexicographically i<j by bits of an integer mask (bit1 means i→j). Take the two six-site boards mask61 and83. Their triangle counts are both4, but five-cycle and disjoint-triangle-pair counts are respectively (4,0) and (2,1). Both have the same score multiset (1,1,2,3,4,4), and swapping labels 0 and4 on the second makes even the named scores identical. Both have P_T(z)=z^6+8z^4+8z², C_1..C_6=(17,95,138,73,15,1). Consequently every E_r agrees although the odd-cycle count and the triangle-packing coefficient differ. For m<=5 at most one odd cycle fits; distinct cycle lengths give distinct defect exponents, so no distinct pack count register can be hidden this way. This is the first such order, independently of whether one chooses a particular isomorphism representative.

## Exact projection variance and revealed information fraction

Let h=H/EH in the uniform n-tournament. Conditional expectation on a fixed m-site induced board retains just the Walsh coefficients supported there. A nonempty support forest has only even-length paths as nontrivial components; a forest of k=2j edges in c components has normalized coefficient magnitude 2^c/(n)_k by ordered path contraction and independent reversal. Its number on m labels is
(m)_(2j+c) binom(j−1,c−1)/(2^c c!),
from ordered even-length compositions and labeled disjoint path embeddings, dividing by reversal of each path and ordering of components. Thus exactly
Var(E[h | induced m-board]) = sum_{j>=1} sum_{1<=c<=j} 2^c (m)_(2j+c) binom(j−1,c−1)/(c!(n)_(2j)^2)
where terms with 2j+c>m are zero. The first term is 2(m)_3/(n)_2². Every other forest has at least three sites, so its projection fraction relative to the same full-board energy is (m)_v/(n)_v≤(m)_3/(n)_3. The established full tail is O(n^-2) while the leading full term is 2/n+O(n^-2). Consequently uniformly for 3<=m<=n,
`Var(E[h|m-board])/Var(h) = (m)_3/(n)_3 * (1+O(1/n)).`
The explained variance tends to theta³ for m/n→theta. With the same leading expected fraction of known arcs u=theta², a full induced reveal retains u^(3/2) of leading fluctuation, whereas independent edge revelation at probability u retains u² in expectation (each degree-two wedge survives with probability u², and higher-level tail is negligible). This distinction concerns conditional mean-squared prediction under a uniform tournament law, not recovery of a named board or the conjectural deterministic P5 prognostics.

## Exact replay of the transform and witness
```js
const pc=(A)=>{let n=A.length,M=1<<n,dp=Array.from({length:M},()=>Array(n).fill(0));let H=Array(M).fill(0);H[0]=1;for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<M;s++){for(let v=0;v<n;v++)if(s>>v&1){let p=s^(1<<v);if(p)for(let u=0;u<n;u++)if((p>>u&1)&&A[u][v])dp[s][v]+=dp[p][u];}H[s]=dp[s].reduce((a,b)=>a+b,0);}let C=Array.from({length:M},()=>Array(n+1).fill(0));C[0][0]=1;for(let s=1;s<M;s++){let root=s&-s;for(let t=s;t;t=(t-1)&s)if(t&root)for(let k=1;k<=n;k++)C[s][k]+=H[t]*C[s^t][k-1];}return C[M-1];};
function B(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0)),z=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(mask>>z++)&1;A[j][i]=1-A[i][j]}return A}
function C(n,j){let v=1;for(let k=1;k<=j;k++)v=v*(n-k+1)/k;return v}
function fact(n){let f=1;for(let i=2;i<=n;i++)f*=i;return f}
let checks=0;
for(let m=1;m<=4;m++)for(let mask=0;mask<2**(m*(m-1)/2);mask++){
 let A=B(m,mask),Q=pc(A);for(let r=0;r<=2;r++){
  let n=m+r,edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(j>=m)edges.push([i,j]);let Z=0;
  for(let w=0;w<2**edges.length;w++){let T=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<m&&j<m?A[i][j]:0));for(let a=0;a<edges.length;a++){let [i,j]=edges[a];T[i][j]=w>>a&1;T[j][i]=1-T[i][j]}Z+=pc(T)[1];}
  let predicted=0;for(let k=1;k<=Math.min(m,r+1);k++)predicted+=Q[k]*fact(r)*fact(k)*C(r+1,k)*2**(edges.length-(r+k-1));if(Z!==predicted)throw Error("conditional");checks++;
 }
}
const A=B(6,61),D=B(6,83);const S=pc(A),T=pc(D);if(S.join()!=T.join())throw Error("collision");text({checks,cover:S,scores:[A,D].map(A=>A.map(r=>r.reduce((a,b)=>a+b,0))),mu0:S[1]});
```
225 literal conditional-completion sums through four old and two outside vertices passed; six-site directed-path-cover coefficients independently agree. The cycle census for those two masks uses minimum-vertex rooted DFS, counts (c3,c5,d33)=(4,4,0) and (4,2,1). No reconstruction of full triangle intersection data is implied by the variance fraction.