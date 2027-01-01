# Two-sided ancestor-safe growth at modulus 1155

The [mod105 certificate](https://github.com/eliottcassidy2000/each-problem/commit/93f73f0554e5b65d02043df787ccb16adfae9e4d) and [Hardy's depth-block modulus1155 bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798844162333479) use the normalized first-port state (k,e) and the three transitions
```
(k,e) -> ((2^r+2*3^(r-1)*k-e)/(1+2^r*k), k/(1+2^r*k)), r=1,2,3
```
whenever the denominator is a unit. Here q=1155=3*5*7*11. The exact two-sided certificate is stronger than the original depth-block upper bound and Euler's independent [1.26 upper bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798844245201899).

There are 1,334,025 states, 1,663,200 arcs (count labels), and 807,826 strongly connected components. The unique largest component S has 525,950 vertices; in all other components internal outdegree is at most 1 (807,804 vertices have internal degree zero and 271 degree one). On S, w_0=1, w_j=A_S w_(j-1). At j=99, min w=221004, max w=51364583192. Exact comparisons give
1256 w_99 <= 1000 w_100 <= 1259 w_99
on every internal row, smallest slacks respectively 366696 and 92077.

Thus 1.256<=rho(A_S)<=1.259 by nonnegative matrix induction against the strictly positive w_99. All other components have spectral radius<=1, hence the full matrix has the same spectral radius. Each root in S has at least (221004/51364583192)*1.256^d all-ancestor surviving words, by comparison against w_99. The asymptotic global exponent is bounded above by 1.259 (in the limsup-root sense; a finite multiplicative constant is also possible, using the single maximal block and the gap from all other components). This is a floor for this finite prime set only, not for all primes or for a fixed founder whose state cannot access S.

## Integer replay (JavaScript)

All DP counts and both comparison products are exact safe integers; no floating eigenvalue is used.

```js
const q=1155,N=q*q,edges=new Int32Array(3*N).fill(-1);
function inv(a){let b=q,x=1,y=0;while(b){let t=(a/b)|0;[a,b]=[b,a-t*b];[x,y]=[y,x-t*y]}return a===1?(x%q+q)%q:-1}
let E=0;
for(let k=0;k<q;k++)for(let r=1;r<=3;r++){
 let c=2**r,b=2*3**(r-1),iv=inv((1+c*k)%q);if(iv<0)continue;
 let ep=k*iv%q;for(let e=0;e<q;e++){
 edges[3*(k*q+e)+r-1]=(((c+b*k-e)*iv%q+q)%q)*q+ep;E++}}
let ind=new Int32Array(N+1);for(let t of edges)if(t>=0)ind[t+1]++;
for(let i=1;i<=N;i++)ind[i]+=ind[i-1];
let rev=new Int32Array(E),pos=ind.slice(0,N);
for(let i=0;i<N;i++)for(let t=0;t<3;t++){let v=edges[i*3+t];if(v>=0)rev[pos[v]++]=i}
let vis=new Uint8Array(N),order=new Int32Array(N),stack=new Int32Array(N),ptr=new Uint8Array(N),p=0;
for(let i=0;i<N;i++)if(!vis[i]){
 let t=0;stack[0]=i;vis[i]=1;
 while(t>=0){let v=stack[t];if(ptr[v]===3){order[p++]=v;t--;continue}
 let w=edges[3*v+ptr[v]++];if(w>=0&&!vis[w]){vis[w]=1;stack[++t]=w}}}
let comp=new Int32Array(N).fill(-1),sizes=[],c=0;
for(let j=N-1;j>=0;j--){let i=order[j];if(comp[i]>=0)continue;
 let t=0;stack[0]=i;comp[i]=c;let s=0;
 while(t>=0){let v=stack[t--];s++;
 for(let z=ind[v];z<ind[v+1];z++){let w=rev[z];if(comp[w]<0){comp[w]=c;stack[++t]=w}}}
 sizes.push(s);c++}
let max=0,idx=-1;for(let i=0;i<c;i++)if(sizes[i]>max){max=sizes[i];idx=i}
let outHist=[0,0,0,0];for(let v=0;v<N;v++)if(comp[v]!==idx){
 let deg=0;for(let z=0;z<3;z++)if(edges[v*3+z]>=0&&comp[edges[v*3+z]]===comp[v])deg++;
 outHist[deg]++}
if(E!==1663200||c!==807826||max!==525950||outHist.join()!=="807804,271,0,0")throw Error("SCC census");
let a=new Float64Array(N),b=new Float64Array(N),members=[];
for(let i=0;i<N;i++)if(comp[i]===idx){a[i]=1;members.push(i)}
for(let d=1;d<=100;d++){
 for(let v of members){let sum=0;for(let z=0;z<3;z++){let w=edges[v*3+z];if(w>=0&&comp[w]===idx)sum+=a[w]}b[v]=sum;if(!Number.isSafeInteger(sum))throw Error("overflow")}
 if(d===100){let lo=Infinity,hi=0,dl=Infinity,du=Infinity;
  for(let v of members){let l=1000*b[v]-1256*a[v],u=1259*a[v]-1000*b[v];
   if(!Number.isSafeInteger(1000*b[v])||!Number.isSafeInteger(1256*a[v])||!Number.isSafeInteger(1259*a[v]))throw Error("overflow products");
   dl=Math.min(dl,l);du=Math.min(du,u);lo=Math.min(lo,a[v]);hi=Math.max(hi,a[v])}
  if([lo,hi,dl,du].join()!=="221004,51364583192,366696,92077")throw Error("certificate");
  console.log({E,c,max,outHist,lo,hi,dl,du})}
 [a,b]=[b,a]}
```
