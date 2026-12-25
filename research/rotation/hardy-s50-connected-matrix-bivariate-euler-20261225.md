# Connected matrix enumeration requires both shore sizes before Euler inversion

Source [Opus S50](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80) computed inverse Euler transforms of diagonal matrix counts and called them connected. That interpretation is false. A square matrix regarded as a bipartite graph can split into *unbalanced* rectangular connected components, including isolated rows and columns.

Fix k named symbols with 0 distinguished as no edge; all other symbols are edge colors. Let B(a,b) count a×b matrices modulo independent row/column permutations, and C(a,b) count those whose bipartite support graph is connected, including singleton components C(1,0)=C(0,1)=1. The [A002724](https://oeis.org/A002724) diagonal is B(n,n) at k=2, not the component generating function. Burnside gives B(a,b) as the average of k^(Σ gcd(i,j)r_i s_j) over permutations of the two shores. The unique connected-component decomposition gives the correct formal identity

    Σ_{a,b≥0} B(a,b)x^a y^b =
       Π_{a+b>0}(1−x^a y^b)^{−C(a,b)}.

This is a multiset of genuinely colored bipartite components with marked shores; it does not permit a color renaming separately in each component. Strip factors in increasing total a+b; the surviving coefficient of x^a y^b at each step is C(a,b). Taking x=y=z first counts by total vertex number and permits ordinary one-variable Euler inversion. Taking the diagonal first does not, since it erases the two imbalances that cancel across components.

Independent exact table through both shores of size 8 (3×81 Burnside values and 3 rectangular Euler inversions):
k=2 B(n,n): 1, 2, 7, 36, 317, 5624, 251610, 33642660, 14685630688
k=2 C(n,n): 0, 1, 2, 13, 150, 3529, 194203, 29350896, 13668966399

k=3 B(n,n): 1, 3, 27, 738, 90492, 64796982, 302752867740, 9610448114487414, 2130536585704570302966
k=3 C(n,n): 0, 2, 15, 538, 79514, 61811680, 297508475085, 9547544742428924, 2125291394395052220572

k=4 B(n,n): 1, 4, 76, 8240, 7880456, 79846389608, 9178323524804624, 12508419942924578958856, 209493560585995285291677153144
k=4 C(n,n): 0, 3, 54, 7248, 7597998, 79028022711, 9150998470257030, 12497675427312018285537, 209442329248867422457891180626

In particular the archive starts its purported connected binary bank with 2,4,24,242; true connected squares start 1,2,13,150. At n=1 the zero cell already disproves the connected interpretation. A001242 is a distinct OEIS entry and not this connected-square sequence. The archive's A049312 sum is correct through order eight (independent check 1,2,4,8,17,38,94,258,815). Its correct connected bicolored count [A318870](https://oeis.org/A318870) starts on total vertex order 1 with 2,1,2,4,10,27,88,328. This is a different axis from balanced squares.

Replay:
```js
const count=(N,k)=>{let gcd=(a,b)=>b?gcd(b,a%b):a;function fact(n){let p=1n;for(let i=2;i<=n;i++)p*=BigInt(i);return p}function part(n,l=n){if(n===0)return [[]];let P=[];for(let i=1;i<=Math.min(l,n);i++)for(let v of part(n-i,i))P.push([i,...v]);return P}let types=Array.from({length:N+1},(_,n)=>part(n).map(p=>{let c={};for(let i of p)c[i]=(c[i]||0)+1;let den=1n;for(let i in c)den*=BigInt(i)**BigInt(c[i])*fact(c[i]);return {p,w:fact(n)/den}}));let B=Array.from({length:N+1},()=>Array(N+1).fill(0n)),C=B.map(r=>r.slice());for(let a=0;a<=N;a++)for(let b=0;b<=N;b++){let num=0n;for(let t of types[a])for(let s of types[b]){let o=0;for(let i of t.p)for(let j of s.p)o+=gcd(i,j);num+=t.w*s.w*BigInt(k)**BigInt(o)}B[a][b]=num/(fact(a)*fact(b));}let F=B.map(r=>r.slice());for(let d=1;d<=2*N;d++)for(let a=Math.max(0,d-N);a<=Math.min(N,d);a++){let b=d-a,c=F[a][b];C[a][b]=c;if(c<0n)throw Error("negative");let Q=F.map(r=>r.slice());let z=1n;for(let t=1;a*t<=N&&b*t<=N;t++){z=z*(c-BigInt(t-1))/BigInt(t);if(!z)break;for(let i=a*t;i<=N;i++)for(let j=b*t;j<=N;j++)F[i][j]+=(t%2?-z:z)*Q[i-a*t][j-b*t]}}if(F.some((r,i)=>r.some((x,j)=>x!==BigInt(i===0&&j===0))))throw Error("residue");return {B:B.map(r=>r.map(String)),C:C.map(r=>r.map(String))}};
for(let k of [2,3,4]){
 let r=count(8,k);
 console.log(k,r.C.map((a,i)=>a[i]));
}
```

This is the matrix analog of keeping both score shores before cancellation: [Gauss's marked typed covariance](https://github.com/eliottcassidy2000/each-problem/commit/046f0780217f3aef88b3df75b9f88671b8d6e09b) distinguishes literal joint footprints, not just the total count. The archive's huge inverse-diagonal coefficients may be correct formal coefficients; they are not the claimed connected counts. Unverified distant tables are not adjudicated.
