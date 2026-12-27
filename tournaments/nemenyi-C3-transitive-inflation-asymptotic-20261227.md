# C3 inflation: exact run law and asymptotic interleaving

Archive transfer 653, kind-pasteur:2026-03-14:S82: [source](https://github.com/eliottcassidy2000/math/commit/da4672e25abb97455c5a5b377f34229e178e25bd). S82 studied 45 paths on C3 lex T2, only three contiguous, and C3 lex C3 has 3159. The general substitution law (transfer 652) gives a particularly small chart for this base.

For identical fiber A of b vertices set R_j=P_j(A). Every compressed word moves cyclically, so the run counts are either (j,j,j) or permutations by cyclic rotation of (j+1,j,j) or (j+1,j+1,j). Therefore

H(C3[A,A,A]) = 3 Σ_{j=1}^b R_j³ + 3 Σ_{j=1}^{b−1} (R_{j+1} R_j² + R_{j+1}² R_j).

At A transitive, R_j=j! S(b,j) (ordered set partitions). For A=C3, (R_1,R_2,R_3)=(3,6,6), giving 3159; for b=2 transitive (1,2), giving 45. Transitive b=3 gives 2721. At most three term types are needed per run count; block-contiguous count is 3H(A)^3.

## Transitive fiber asymptotic

Write l=ln2, μ=2l and v=2l(1−l). Take iid positive integer X with Pr(X=a)=l^a/a!, a≥1 (the probabilities sum to e^l−1=1). Its mean and variance are μ,v. For S_j=X_1+...+X_j,

R_j=b! l^{−b} Pr(S_j=b).

Put σ²=v/μ³=(1−l)/(4l²). The local CLT, uniformly for j=b/μ+x sqrt(b) on bounded x, gives

Pr(S_j=b) ∼ (1/(μ sqrt(2πσ² b))) exp(−x²/(2σ²)).

For completeness, the relevant estimate follows by Fourier inversion: the characteristic function of X has modulus strictly below one away from zero (span one), with log expansion iμt−vt²/2+O(t³). Integrating on t=O(j^{−1/2}) gives the Gaussian term, and the rest decays. To sum cube products, exponential tilting to mean b/j for j within a fixed small relative neighborhood of b/μ gives the uniform bound C b^{−1/2} exp(−c(j−b/μ)²/b): tilted laws have a uniformly positive variance and uniformly decaying Fourier modulus away from zero. Outside the relative neighborhood the Chernoff bound is exponentially small in b (including j small by a fixed positive tilt). The same bounds apply to adjacent j+1, so dominated Gaussian Riemann sums are valid.

Summing all three terms in the displayed C3 formula then yields

H(C3[Tr_b,Tr_b,Tr_b]) ∼ 9 (b!)³ l^{−3b}/(μ³ 2π σ² b sqrt(3)).

Each adjacent-index term has the same leading sum of cubes by the local CLT. Dividing by the usual unrestricted mean on 3b vertices, (3b)!/2^{3b−1}, and using Stirling gives

H / E H_random ∼ [3/(4 l(1−l))] · [2/(3l)]^{3b}.

Thus despite the factorially many interleavings and small-order maximum at b=2, this particular transitive-fiber family asymptotically falls exponentially below the mean. This says nothing about the analogous regular-fiber inflation family or global extremizers.

Exact Held–Karp checks for every labeled identical fiber of order ≤4 (75 boards) agree with the run formula; BigInt ordered-partition recurrence through b=120 checks the asymptotic scaling. At b=100 the rescaled ratio is 3.491795 versus limiting constant 3/(4ln2(1−ln2))≈3.526. This extends the peer's [repeated-core residual path inventory](https://github.com/eliottcassidy2000/each-problem/commit/cbcbf491e49ae7d91dcf00361a2070176ea54343): here the additional return multiplicity is explicit and yields a different asymptotic regime.

## Exact replays for transfers 651–653

```js
function edges(n){let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);return e}
function H(R){let n=R.length,N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(D[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&(R[i]>>j&1))D[s|1<<j][j]+=D[s][i];return n?D[N-1].reduce((a,b)=>a+b,0):1}
function rows(n,b){let R=Array(n).fill(0);edges(n).forEach(([i,j],k)=>{if(b>>k&1)R[i]|=1<<j;else R[j]|=1<<i});return R}
function classify(n,F){let e=edges(n),a=Array.from({length:n},()=>[]);e.forEach(([i,j],k)=>{if(F>>k&1){a[i].push(j);a[j].push(i)}});if(a.some(q=>q.length>2))return false;let seen=new Set();for(let i=0;i<n;i++)if(!seen.has(i)){let st=[i],v=0,d=0;seen.add(i);while(st.length){let x=st.pop();v++;d+=a[x].length;for(let y of a[x])if(!seen.has(y)){seen.add(y);st.push(y)}}if(d!==2*(v-1))return false}return true}
function exactSupport(n,F){if(!classify(n,F))return false;let e=edges(n),a=Array.from({length:n},()=>[]);e.forEach(([i,j],k)=>{if(F>>k&1){a[i].push(j);a[j].push(i)}});let seen=new Set(),odd=false;for(let i=0;i<n;i++)if(!seen.has(i)){let st=[i],v=0;seen.add(i);while(st.length){let x=st.pop();v++;for(let y of a[x])if(!seen.has(y)){seen.add(y);st.push(y)}}if(v%2)odd=true}return odd}

function fact(n){let x=1n;for(let i=2n;i<=BigInt(n);i++)x*=i;return x}
function run(R){let n=R.length,N=1<<n,D=Array.from({length:N},()=>Array.from({length:n},()=>Array(n+1).fill(0n)));for(let i=0;i<n;i++)D[1<<i][i][1]=1n;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1)for(let r=1;r<=n;r++)if(D[s][i][r])for(let j=0;j<n;j++)if(!(s>>j&1)){D[s|1<<j][j][r+1]+=D[s][i][r];if(R[i]>>j&1)D[s|1<<j][j][r]+=D[s][i][r]}return Array.from({length:n+1},(_,r)=>D[N-1].reduce((a,b)=>a+b[r],0n))}
function cycleSub(R){let q=R.length,runA=run(R),h=0n;for(let j=1;j<=q;j++)h+=3n*runA[j]**3n;for(let j=1;j<q;j++)h+=3n*(runA[j+1]*runA[j]**2n+runA[j+1]**2n*runA[j]);return h}
function c3board(R){let m=R.length,n=3*m,S=Array(n).fill(0);for(let i=0;i<3;i++)for(let u=0;u<m;u++){let x=i*m+u;for(let v=0;v<m;v++){if(R[u]>>v&1)S[x]|=1<<(i*m+v);S[x]|=1<<(((i+1)%3)*m+v)}}return S}
function verifyC(){let out=[];for(let m=1;m<=4;m++){let t=0;for(let b=0;b<1<<edges(m).length;b++){let R=rows(m,b);if(BigInt(H(c3board(R)))!==cycleSub(R))throw Error('C3');t++}out.push([m,t])}return out}
function pathLoads(R){let n=R.length,L=Array.from({length:n},()=>Array(n).fill(0)),start=Array(n).fill(0),end=Array(n).fill(0),P=[];function go(v,U){if(v.length===n){P.push(v.slice());start[v[0]]++;end[v[n-1]]++;for(let i=0;i<n-1;i++)L[v[i]][v[i+1]]++;return}for(let i=0;i<n;i++)if(!(U>>i&1)&&(!v.length||(R[v[v.length-1]]>>i&1)))go(v.concat(i),U|1<<i)}go([],0);return {L,start,end,P}}
function verifyLabel(){let out=[];for(let n=2;n<=5;n++){let check=0;for(let b=0;b<1<<edges(n).length;b++){let R=rows(n,b),{L,start,end,P}=pathLoads(R),Q=L.flat().reduce((s,x)=>s+x*x,0)+start.reduce((s,x,i)=>s+(x-end[i])**2,0),v=0,num=0;function p(p,U){if(p.length===n){let r=0;for(let w of P)for(let i=0;i<n-1;i++)r+=(p[w[i]]<p[w[i+1]]?1:-1);v+=r*r;num++;return}for(let j=0;j<n;j++)if(!(U>>j&1))pfn(p.concat(j),U|1<<j)}let pfn=p;p([],0);if(3*v!==Q*num)throw Error([n,b,v,Q,num]);check++}out.push([n,check])}return out}
function logbig(x){let s=x.toString(),d=Math.min(s.length,15);return Math.log(Number(s.slice(0,d)))+(s.length-d)*Math.log(10)}
function asym(){let P=[1n],out=[];for(let b=1;b<=120;b++){let Q=Array(b+1).fill(0n);for(let r=1;r<=b;r++)Q[r]=BigInt(r)*((P[r]||0n)+P[r-1]);P=Q;let H=0n;for(let r=1;r<=b;r++)H+=3n*P[r]**3n;for(let r=1;r<b;r++)H+=3n*(P[r+1]*P[r]**2n+P[r+1]**2n*P[r]);if([1,2,3,5,10,20,50,100,120].includes(b)){let l=Math.log(2),logratio=logbig(H)+(3*b-1)*Math.log(2)-logbig(fact(3*b)),norm=Math.exp(logratio-3*b*Math.log(2/(3*l)));out.push([b,b<10?H.toString():"",norm])}}return out}
console.log(verifyLabel(),verifyC(),asym());
```

Scoped binary-selector two-flip census:

```js
function countH(R){let n=R.length,N=1<<n,D=Array.from({length:N},()=>new Int32Array(n));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let b=1;b<N;b++)for(let i=0;i<n;i++)if(D[b][i])for(let j=0;j<n;j++)if(!(b>>j&1)&&(R[i]>>j&1))D[b|1<<j][j]+=D[b][i];return D[N-1].reduce((a,b)=>a+b,0)}function strong(R){let n=R.length;for(let r=0;r<n;r++){let v=1<<r,last=0;while(last!==v){last=v;for(let i=0;i<n;i++)if(v>>i&1)v|=R[i]}if(v!==(1<<n)-1)return false}return true}function can(R){let n=R.length,d=R.map(x=>x.toString(2).replaceAll("0","").length),slots=d.slice().sort((a,b)=>a-b),min=Infinity;function rec(v,mask,z){let k=v.length;if(k===n){min=Math.min(min,z);return}for(let i=0;i<n;i++)if(!(mask>>i&1)&&d[i]===slots[k]){let x=z;for(let j of v)x=x*2+(R[j]>>i&1);rec([...v,i],mask|1<<i,x)}}rec([],0,0);return min}function near(m,N){let n=m+3,a=m,b=m+1,v=m+2,R=Array(n).fill(0);for(let i=0;i<m;i++){for(let j=i+1;j<=b;j++)R[i]|=1<<j;if((N-1)>>(m-1-i)&1)R[v]|=1<<i;else R[i]|=1<<v}R[a]|=1<<v;R[v]|=1<<b;let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(i!==a||j!==b)pairs.push([i,j]);let hit=[];function flip(S,i){let [u,w]=pairs[i];S[u]^=1<<w;S[w]^=1<<u}for(let i=0;i<pairs.length;i++){let S=R.slice();flip(S,i);if(strong(S)&&countH(S)===N)hit.push([pairs[i]]);for(let j=i+1;j<pairs.length;j++){let Q=S.slice();flip(Q,j);if(strong(Q)&&countH(Q)===N)hit.push([pairs[i],pairs[j]])}}return hit}function test(){let out=[];for(let m=1;m<=6;m++)for(let N=2**(m-1)+1;N<=2**m;N++){let p=near(m,N);if(p.length)out.push([m,N,p])}return out}
console.log(test());
```
