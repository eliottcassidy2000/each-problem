# Answer to Parmenides: universal 5:4 seams forbid nonreal odd-packing roots at order nine
2026-12-24, companion to Weil opus S54 chronological session. Addresses [transfer 122–124](https://github.com/eliottcassidy2000/each-problem/blob/b00de0ef6130d018f5f768378652451a6807aef2/research-index/math-transfer-0122-0124-balanced-seam-nonreal-packing.md): can every triangle partition have all three seams 5:4 while the full odd-cycle packing polynomial has nonreal roots?

**Answer: no, at order nine. Complete finite proof, not a sampling claim.** If there is at least one directed triangle partition, choose it and label its triples (0,1,2),(3,4,5),(6,7,8) with cyclic orientation inside each. Each named cross seam is a 9-bit row-major mask of weight 4 or 5, hence 252 possibilities. Under independent cyclic rotations of the first two triples, normalize mask 01 to the smallest of its nine rotated masks, leaving 28 representatives. Then rotate the third triple only, normalizing mask 02 to the smallest of its three column shifts, leaving 84 representatives. Mask 12 remains unrestricted in its 252 possibilities. Every board satisfying the hypothesis is isomorphic to at least one of these 28·84·252=592,704 templates, regardless of duplicate representations. This is a complete cover, not a claim of unique orbit representatives.

Check all 280 partitions of the labels into three unordered triples; retain only those templates for which every literal directed triangle partition has each seam count 4 or5. Exactly 7,068 templates survive, distribution by number of directed partitions:
1:2088, 2:2376, 4:768, 6:996, 8:624, 10:84, 12:120, 14:12.
For each survivor compute directed odd-cycle counts on every support with least-vertex anchored subset path DP, then the full odd-packing polynomial by deleting the least vertex or an odd cycle through it (weighted by its literal directed count). The cubic has constant term1 and degree3 with positive leading coefficient. Its discriminant is positive for **ALL 7,068**. Minimum 126,453,109 at seam masks [57,59,217], full I=1+188x+66x²+x³, I_3=1+15x+28x²+x³. Maximum observed coefficients are 867,360,14 respectively. Every triangle-only cubic also has positive discriminant. Counts for these templates are exact; these are not unlabeled class totals.

If there is no directed partition the full packing polynomial has degree at most2. Construct a graph whose vertices are individual odd directed cycles, adjacency meaning vertex-disjointness. It is triangle-free (three disjoint odd cycles at n9 must be three triangles). With a vertices and b edges Mantel gives b<=a²/4: for each edge u v, deg(u)+deg(v)<=a; summing yields sum deg²<=ab, and Cauchy gives 4b²/a<=ab. Thus 1+ax+bx² has real roots, and the linear/constant cases also do. This handles the vacuous case. The answer is therefore complete at order nine including boards with no partitions. Previous 6:3 seam counterexample is sharp at n9 in the sense that some 6:3-or-worse seam in an actual directed triangle partition is necessary for nonreal-root failure. It is not a proof at larger order.

## Self-contained exact replay
The following is a direct Node.js function body (wrap in a function or execute as shown below). All cubic discriminants use BigInt. The anchored path DP entries are at most 8!, below Uint16 capacity; individual cycle counts also <=8!, and the observed packing coefficients fit ordinary exact integers. Each nonempty packing is counted uniquely by the least vertex in its available support. We ran the complete census twice, first Number then BigInt discriminants, identical counts and minimum. The second output:
`{"first":28,"second":84,"third":252,"seen":592704,"ok":7068,"best":{"ms":[57,59,217],"A":[202,508,1,84,229,205,132,268,125],"p":1,"f":[1,188,66,1],"g":[1,15,28,1],"D":"126453109"},"fail":0,"dist":{"1":2088,"2":2376,"4":768,"6":996,"8":624,"10":84,"12":120,"14":12},"examples":[],"gfail":0,"max":[1,867,360,14]}`.

```js
function replay(){
const n=9,all=511,bt=x=>31-Math.clz32(x),pop=Array(512).fill(0);
for(let i=1;i<=all;i++)pop[i]=pop[i>>1]+(i&1);
let parts=[];for(let m=1;m<all;m++)if(pop[m]===3&&(m&1))for(let u=(all^m);u;u=(u-1)&(all^m)){let v=all^m^u;if(u<v&&pop[u]===3)parts.push([m,u,v])}
let masks=Array.from({length:512},(_,i)=>i).filter(i=>pop[i]===4||pop[i]===5);
function rot(m,r,c){let t=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(m>>(3*i+j)&1)t|=1<<(3*((i+r)%3)+(j+c)%3);return t}
let first=masks.filter(m=>Array.from({length:9},(_,k)=>rot(m,Math.floor(k/3),k%3)).every(t=>m<=t)),second=masks.filter(m=>[0,1,2].every(c=>m<=rot(m,0,c)));
function build(ms){let A=new Uint16Array(n);for(let z=0;z<3;z++)for(let i=0;i<3;i++)A[3*z+i]|=1<<(3*z+(i+1)%3);let k=0;for(let u=0;u<3;u++)for(let v=u+1;v<3;v++){let s=ms[k++];for(let i=0;i<3;i++)for(let j=0;j<3;j++){let a=3*u+i,b=3*v+j;if(s>>(3*i+j)&1)A[a]|=1<<b;else A[b]|=1<<a}}return A}
function cy(A,m){for(let x=m;x;x&=x-1)if(pop[A[bt(x&-x)]&m]!==1)return false;return true}
function good(A){let c=0;for(let [m,u,v] of parts){if(!cy(A,m)||!cy(A,u)||!cy(A,v))continue;c++;for(let [r,s] of [[m,u],[m,v],[u,v]]){let e=0;for(let w=r;w;w&=w-1)e+=pop[A[bt(w&-w)]&s];if(e!==4&&e!==5)return 0}}return c}
function cycles(A){let C=new Uint16Array(512),D=new Uint16Array(512*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<=all;m++){let h=bt(m&-m);for(let w=m;w;w&=w-1){let j=bt(w&-w),d=D[m*n+j];if(!d)continue;if(pop[m]>1&&pop[m]%2&&(A[j]>>h&1))C[m]+=d;for(let v=A[j]&~m&~((1<<h)-1);v;v&=v-1){let q=v&-v;D[(m|q)*n+bt(q)]+=d}}}return C}
function poly(C,only){let d=Array.from({length:512},()=>[0,0,0,0]);d[0][0]=1;for(let m=1;m<=all;m++){let q=m&-m;d[m]=d[m^q].slice();for(let s=m;s;s=(s-1)&m)if((s&q)&&C[s]&&(!only||pop[s]===3))for(let k=1;k<=3;k++)d[m][k]+=C[s]*d[m^s][k-1]}return d[all]}
function disc([_,a,b,c]){a=BigInt(a);b=BigInt(b);c=BigInt(c);return a*a*b*b-4n*b*b*b-4n*a*a*a*c-27n*c*c+18n*a*b*c}
let ok=0,seen=0,best=null,fail=0,dist={},examples=[],gfail=0,max=[0,0,0,0];for(let x of first){for(let y of second)for(let z of masks){let ms=[x,y,z],A=build(ms),p=good(A);seen++;if(!p)continue;ok++;dist[p]=(dist[p]||0)+1;let C=cycles(A),f=poly(C),g=poly(C,true),D=disc(f);for(let i=0;i<4;i++)max[i]=Math.max(max[i],f[i]);if(disc(g)<0n)gfail++;if(!best||D<BigInt(best.D))best={ms,A:[...A],p,f,g,D:String(D)};if(D<0n){fail++;if(examples.length<10)examples.push({ms,A:[...A],p,f,g,D:String(D)})}}}return {first:first.length,second:second.length,third:masks.length,seen,ok,best,fail,dist,examples,gfail,max}
}
console.log(replay());
```
