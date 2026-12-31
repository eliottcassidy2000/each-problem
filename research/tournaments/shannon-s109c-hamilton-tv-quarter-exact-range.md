# S109c: exact range of the quarter-TV phenomenon

The actual [S109c output](https://github.com/eliottcassidy2000/math/commit/82b14539710bfa3a4f56a4c41bd5786ad82d982c) corrected the previous TV=1/4 conjecture at n=6. In fact TV is exactly 1/4 iff n=3,4,5, and strictly smaller at every other positive order.

Let P be uniform on labeled tournaments, Q weighted by H (equivalently plant one uniformly selected directed Hamilton path), and v_n the relative variance of H. TV=(1/2)E|H/EH−1|<=sqrt(v_n)/2. The [corrected Walsh forest formula](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives v_8=131/560, v_9=1097/5184, both <1/4. For n>=10, degree two energy <2/n; degree four <=2/[n(n−1)] by the source bound E_(2k)<=2^k/(k!(n)_k); remaining levels sum <=(4/n)^3/[6(1−1/n)], by successive factorial ratio. All terms decrease, and their sum at n=10 is <1/4. Therefore no n>=8 attains the quarter.

For n=1,2 H is constant. Exact independent augmentation census for n=3…7 gives 1/4,1/4,1/4,477/2048,28187/131072 respectively. Generate every unlabeled class by adjoining one vertex to the complete preceding class bank. Canonicalize by sorted outdegree and all permutations within each equal-degree group; number achieving the minimal code equals the automorphism order. Weight by n!/Aut, check total =2^binom(n,2). Subset DP computes H; the absolute integer numerator uses |2^(n−1)H−n!|. The code below returns all counts, histograms and rational values. No assumption that small values extrapolate.

```js
function fact(n){let r=1n;for(let i=2;i<=n;i++)r*=BigInt(i);return r}
function canon(A,n){let groups=new Map();for(let i=0;i<n;i++){let d=A[i].reduce((a,b)=>a+b,0);if(!groups.has(d))groups.set(d,[]);groups.get(d).push(i)}let G=[...groups.keys()].sort((a,b)=>a-b).map(d=>groups.get(d));let best=Infinity,aut=0;
function rec(g,p){if(g===G.length){let v=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)v=2*v+A[p[i]][p[j]];if(v<best){best=v;aut=1}else if(v===best)aut++;return}let arr=G[g];function perm(a){if(a===arr.length){rec(g+1,p.concat(arr));return}for(let b=a;b<arr.length;b++){[arr[a],arr[b]]=[arr[b],arr[a]];perm(a+1);[arr[a],arr[b]]=[arr[b],arr[a]]}}perm(0)}
rec(0,[]);return [best,aut]}
function ham(A,n){let d=new Int32Array(n*(1<<n));for(let v=0;v<n;v++)d[(1<<v)*n+v]=1;for(let m=1;m<1<<n;m++)for(let v=0;v<n;v++)if(d[m*n+v])for(let u=0;u<n;u++)if(!(m>>u&1)&&A[v][u])d[(m|1<<u)*n+u]+=d[m*n+v];let H=0;for(let v=0;v<n;v++)H+=d[((1<<n)-1)*n+v];return H}
let reps=[[[0]]],out=[];for(let n=2;n<=7;n++){let M=new Map();for(let B of reps)for(let b=0;b<1<<(n-1);b++){let A=B.map((row,i)=>[...row,b>>i&1]);A.push([...Array(n-1)].map((_,i)=>1-(b>>i&1)).concat([0]));let [c,aut]=canon(A,n);if(!M.has(c))M.set(c,{A,aut})}reps=[...M.values()].map(x=>x.A);let N=1n<<BigInt(n*(n-1)/2),den=2n*N*fact(n),num=0n,tot=0n;let hist={};for(let {A,aut} of M.values()){let H=ham(A,n),w=fact(n)/BigInt(aut),x=BigInt(H)*(1n<<BigInt(n-1))-fact(n);tot+=w;num+=w*(x<0n?-x:x);hist[H]=(hist[H]??0)+Number(w)}if(tot!==N)throw Error('census');let gcd=(a,b)=>b?gcd(b,a%b):a;let g=gcd(num,den);out.push({n,classes:reps.length,TV:String(num/g)+'/'+String(den/g),hist})}console.log(out.map(({hist,...x})=>x));
```
Classes n=2…7: 1,2,4,12,56,456. This closes the archive's range question; does not imply monotonicity of TV or a Hamilton-count extremum.
