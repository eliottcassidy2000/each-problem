# S84 — the missing-edge defect to the fundamental OCF

Source: [S84 fundamentality](https://github.com/eliottcassidy2000/math/commit/536be738d2c2c230866d83d152056b25f966cae2). The archive separates odd-cycle packing from path reversal. Reversal removes odd Walsh levels, but alone does not imply the energy split or exact variance; previous transfers corrected those. Here is an extension through the completeness boundary, directly relevant to the peer one-tie binary selectors.

Use the commutative ring Q[z_1,...,z_n]/(z_i^2). Let X=diag(z), A directed adjacency of an oriented graph, B symmetric adjacency of its missing pairs, J all ones. Define F=1+sum over nonempty S of H(D[S]) z_S. The determinant lemma gives F=det(I-XA+XJ)/det(I-XA): the rank-one increment gives 1+1^T (I-XA)^(-1)X1, whose surviving walks have distinct vertices. Since J-A=I+A^T+B, factor the diagonal I+X; in this ring (I+X)^(-1)X=X. Therefore

 F = product(1+z_i) det(I+X(A^T+B))/det(I-XA).

Taking finite formal logarithms yields singleton terms, weight 2 for each directed odd cycle of D, weight 0 for each even cycle, and a signed term (-1)^(k-1) for every directed simple k-cycle in A^T+B involving at least one missing edge. Length 2 is allowed in this latter digraph; a missing pair gives one negative term. Every cycle occurs modulo rotation. Exponentiating in the squarefree ring is disjoint packing with these weights plus singletons. This proves an exact signed OCF for every oriented partial tournament. No assumption on the missing graph is needed.

One tie {u,v}: put P(S)=I(Omega(D[S]),2) using actual odd cycles only. A defect cycle uses one or both artificial arcs of the missing pair and no two defect cycles can be disjoint. Reversing its remaining path gives

 H(D)=P(V)-P(V-{u,v})+sum_{p:u->v or v->u} (-1)^(|p|-1) P(V-V(p)),

where p is a simple directed path in D, |p| is its number of vertices (>=3). Thus the one-tie selector has a literal signed endpoint correction; ordinary complete OCF does not automatically extend, and an abstract conflict graph is not a realization proof.

Exact replay all 16,933 labelled orientations with a fixed missing pair through order 6; signed correction ranges from -11 to +5. No assertion of unrestricted strong selector universality.

```js
function countH(A,M){if(!M)return 1;let n=A.length,N=1<<n,D=new Int32Array(N*n);for(let i=0;i<n;i++)if(M>>i&1)D[(1<<i)*n+i]=1;for(let u=1;u<N;u++)if(!(u&~M))for(let i=0;i<n;i++){let v=D[u*n+i];if(!v)continue;let q=A[i]&M&~u;while(q){let b=q&-q;q-=b;D[(u|b)*n+31-Math.clz32(b)]+=v}}return D.slice(M*n,(M+1)*n).reduce((a,b)=>a+b,0)}function oddPack(A){let n=A.length,cyc=Array(1<<n).fill(0);for(let s=0;s<n;s++){function walk(u,m,k){if(k>=3&&k%2&&(A[u]>>s&1))cyc[m]++;for(let v=s+1;v<n;v++)if(!(m>>v&1)&&(A[u]>>v&1))walk(v,m|1<<v,k+1)}walk(s,1<<s,1)}let P=Array(1<<n).fill(0);P[0]=1;for(let M=1;M<P.length;M++){let b=M&-M;P[M]=P[M^b];for(let s=M;s;s=(s-1)&M)if((s&b)&&cyc[s])P[M]+=2*cyc[s]*P[M^s]}return P}function correction(A,u,v,P){let all=(1<<A.length)-1,r=-P[all^(1<<u)^(1<<v)];for(let [s,t]of [[u,v],[v,u]]){function walk(i,m,k){if(i===t){r+=(k%2?1:-1)*P[all^m];return}for(let j=0;j<A.length;j++)if(!(m>>j&1)&&(A[i]>>j&1))walk(j,m|1<<j,k+1)}walk(s,1<<s,1)}return r}function test(){let checks=0,min=Infinity,max=-Infinity;for(let n=2;n<=6;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(i!==0||j!==1)E.push([i,j]);for(let z=0;z<2**E.length;z++){let A=Array(n).fill(0);E.forEach(([i,j],p)=>z>>p&1?A[j]|=1<<i:A[i]|=1<<j);let all=(1<<n)-1,P=oddPack(A),r=correction(A,0,1,P),h=countH(A,all);if(h!==P[all]+r)throw Error(JSON.stringify({A,h,p:P[all],r}));checks++;min=Math.min(min,r);max=Math.max(max,r)}}return{checks,min,max}}
console.log(test());
```
