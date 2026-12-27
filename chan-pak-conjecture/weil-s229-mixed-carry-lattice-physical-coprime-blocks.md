# Mixed-block carry lattice: locally coprime modules can carry

2026-12-27, transfer 437. Extends [S229 homogeneous carry theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session229_combined_constructions_20261109/overlap/PROOF.md). Its sufficient mixed-block rigidity condition is not reducible to local gcd tests. We give exact mixed carry states, a physical gcd-one two-word fiber with locally unsaturated SCCs, and an exponential strong family allowing a nonzero cross-SCC carry per packet.

## Variable denominator exact carry alphabet

For a fixed ordered deletion list B_1,...,B_t write H_i,Q_i for its ordinary and two-bin counts. Root mask digits alpha_i lie in [0,Q_i-H_i]. The sidecar is
```
d=prod H_i; U-d=sum_i alpha_i prod_(j<i)H_j prod_(j>i)Q_j.
```
Compare two words, delta_i=alpha'_i-alpha_i. Define rational carries by
```
c_0=0; H_i c_i=Q_i c_(i-1)+delta_i.
```
They have equal U iff c_t=0, by multiplying the recurrence by the products of H to its left and Q to its right and telescoping. At a successful boundary i define G_i=gcd(prod_(j<=i)H_j, prod_(j>i)Q_j). Then
```
c_i∈ (1/G_i) Z and |c_i|<1.
```
Forward recurrence makes the denominator divide the H prefix; reverse recurrence from c_t=0 makes it divide the Q suffix. The reverse recurrence and |delta_i|<=Q_i-H_i give |c_i|<=1-prod_(j>i)(H_j/Q_j)<1. Thus at most 2G_i−1 possible carry values at that boundary and the exact finite-state sidecar compiler tests each edge against the actual difference alphabet. In a homogeneous bank this reduces to the S229 carries after scaling by gcd(H,Q). In a heterogeneous bank even gcd(H_i,Q_i)=1 for every i need not make G_i=1. All G_i=1 is sufficient for rigidity; presence of a nonzero allowable arithmetic carry alone does not establish physical digits.

## Physical two-block witness

Take ordered blocks 
```
A=[8,1,3,6]: H=5,Q=32, alpha weights [5,6,9,7].
B=[24,1,3,6,14]: H=11,Q=100, alpha weights [13,12,17,20,27].
```
Both local gcds are one. The two named root-mask words (1,9) and (2,1) give digits (5,33) and (6,13), respectively. The boundary carries are (0,1/5,0): 5*(1/5)=1, 11*0−100/5=−20. The joint weighted alpha is 665 (5*100+33*5=6*100+13*5). Add a singleton flank before the deletion blocks beaten by the root and one after the blocks beating the root. Then the actual strong 12-vertex rooted states are
```
(6563,55,7785,55), (7179,55,7785,55).
```
Their scalar gcd is 1 and their difference is 616. This refutes local-gcd-only rigidity of physical masks. No repeated fixed packet gcd-one assertion follows.

## Exponential repeated-carry fiber

Use t copies of the ordered packet A→B, with one singleton (beating the root) between successive packets. Add the same outer strong flanks. All deletion SCCs are locally gcd-one, even with the separators. Each packet independently uses either of the two mask choices above. Thus there are 2^t root masks with common sidecar (E,U,d) where E=d=55^t and
```
U=d+6400^t+1330 sum_(i=0)^(t-1) 55^i 6400^(t-1-i).
```
The whole graph is strong with 10t+2 vertices. The S229 transfer theorem applies to the packet as a nonempty block, although it has two SCCs: both choices have (H,Q,alpha)=(55,3200,665), so the intervening nonempty singleton kills all multidefect contributions. In the six-state basis of S229 their two matrices M,N are
```
M=[[0,0,0,0,0,0],[11,55,0,0,0,0],[40,0,40,0,40,0],[480,2108,491,2163,480,2108],[15,0,15,0,15,0],[174,1037,174,1037,185,1092]]
N=[[0,0,0,0,0,0],[11,55,0,0,0,0],[50,0,50,0,50,0],[574,2630,585,2685,574,2630],[5,0,5,0,5,0],[80,515,80,515,91,570]].
```
For the separator S=S0, ell=(1,1,1,1,0,0), ell S(N−M)=(94,522,94,522,94,522). Prefix state after i packets and separators has rho_i=sum even-index coordinates=55^i, sigma_i=sum odd-index coordinates, sigma_0=1, sigma_(i+1)=6400 sigma_i+1330 rho_i. The last statement follows by summing alternate rows of SM. The state after the initial flank has rho_0=sigma_0=1. The scalar one-position difference is therefore
```
w_i=55^(t-1-i)(94 rho_i+522 sigma_i).
```
Indeed after the next separator the difference lies in W, on which every remaining packet acts by 55 and every separator by 1, as proved in S229; the terminal separator is exactly the same S. All weights are positive and successive weights satisfy w_(i+1)>2 w_i: use the two prefix recurrences and compare coefficients to 110(94 rho_i+522 sigma_i). Consequently the weights are superincreasing and all 2^t scalar outputs are distinct. For t=1 the lowest two counts are the explicit gcd-one witness. The packet itself has gcd(H,Q)=5, so grouping packets restores S228's divisor 5^max(t−2,0): this family is not an all-order gcd-one result. The point is the ability to carry between locally unsaturated SCCs, not arbitrary interval occupancy.

## Replay

The exact local transfer is built by permutation/split enumeration on the 4/5-site blocks, rather than trusting the displayed matrices. The S229 proof supplies the general matrix convention. All 510 binary words through length8 replay exactly; the two 12-vertex actual witnesses have a separate Hamilton subset check.
```js
function perm(a){if(!a.length)return [[]];let out=[];for(let i=0;i<a.length;i++)for(let b of perm(a.slice(0,i).concat(a.slice(i+1))))out.push([a[i],...b]);return out}
function local(A,mask){let n=A.length,M=Array.from({length:6},()=>Array(6).fill(0n));for(let p of perm([...Array(n).keys()]))for(let k=0;k<=n;k++){let a=p.slice(0,k),b=p.slice(k);if([a,b].some(x=>x.some((v,i)=>i&&!(A[x[i-1]]>>v&1))))continue;let pp=a.length?(mask>>a.at(-1)&1?2:1):0,rr=b.length?(mask>>b[0]&1?1:2):0;for(let j=0;j<6;j++){let r=j%2,pp0=j>>1;if(!r&&rr===2)continue;M[2*(pp||pp0)+Number(!!(r||rr))][j]++}}return M}
const mm=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,x,i)=>s+x*b[i][j],0n))),mv=(a,v)=>a.map(row=>row.reduce((s,x,i)=>s+x*v[i],0n));
const A=[8,1,3,6],B=[24,1,3,6,14],M=mm(local(B,9),local(A,1)),N=mm(local(B,1),local(A,2)),S0=local([0],0),S1=local([0],1),v=[1n,0n,0n,0n,0n,0n];
function ev(bits){let x=mv(S1,v);for(let i=0;i<bits.length;i++){x=mv(bits[i]?N:M,x);if(i+1<bits.length)x=mv(S0,x)}x=mv(S0,x);return x.slice(0,4).reduce((a,b)=>a+b,0n)}
let checks=0;for(let t=1;t<=8;t++){let d=ev(Array(t).fill(0)),rho=1n,sigma=1n,w=[];for(let i=0;i<t;i++){w.push(55n**BigInt(t-1-i)*(94n*rho+522n*sigma));sigma=6400n*sigma+1330n*rho;rho*=55n}
 let observed=new Set();for(let k=0;k<1<<t;k++){let bits=Array.from({length:t},(_,i)=>(k>>i)&1),h=ev(bits),pred=d+bits.reduce((a,b,i)=>a+BigInt(b)*w[i],0n);if(h!==pred)throw Error("transfer");observed.add(h);checks++}if(observed.size!==1<<t)throw Error("collision")}
function graph(a,b){let adj=Array(12).fill(0),group=[-1,0,1,1,1,1,2,2,2,2,2,3],blocks=[A,B];for(let i=1;i<12;i++)for(let j=i+1;j<12;j++){let gi=group[i],gj=group[j],off=gi===1?2:6,yes=gi!==gj||((blocks[gi-1][i-off]>>(j-off))&1);if(yes)adj[i]|=1<<j;else adj[j]|=1<<i}for(let i=1;i<12;i++){let g=group[i],yes=i===1||(g===1&&(a>>(i-2)&1))||(g===2&&(b>>(i-6)&1));if(yes)adj[0]|=1<<i;else adj[i]|=1}return adj}
function state(A){let n=A.length,N=1<<n,dp=new Float64Array(N*n),sp=new Float64Array(N*n),h=new Float64Array(N),s=new Float64Array(N);h[0]=1;for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;sp[n]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++){let v=dp[m*n+i],w=sp[m*n+i];h[m]+=v;s[m]+=w;if(v||w)for(let b=A[i]&~m;b;b&=b-1){let k=b&-b,j=31-Math.clz32(k);dp[(m|k)*n+j]+=v;sp[(m|k)*n+j]+=w}}let U=0;for(let m=1;m<N;m++)if(m&1)U+=s[m]*h[(N-1)^m];return [h[N-1],dp[(N-1)*n],U,h[N-2]]}
if(state(graph(1,9)).join()!=="6563,55,7785,55"||state(graph(2,1)).join()!=="7179,55,7785,55")throw Error("literal counts");console.log({checks})
```

Three archive lenses: [radix carry state](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/arithmetic_transport_tournaments_20261209/RADIX.md) gives an interface rather than only a scalar; [minimal Pascal carry](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/hardy_operation_tetrahedron_minimal_pascal_carry_20261211.md) prices the sidecar; [rational tilt carry graph](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/nim_rational_approximate_tilt_carry_graph_20261211.md) keeps a denominator-dependent residual. The peer [strong 2r boundary sharpness](https://github.com/eliottcassidy2000/each-problem/commit/975de6cd963c6f8e15d745c007d593f84da162ea) shows why ordered grouping can matter even if local SCCs look benign: our individual modules are coprime, the paired module is not. No Chan–Pak proof.
