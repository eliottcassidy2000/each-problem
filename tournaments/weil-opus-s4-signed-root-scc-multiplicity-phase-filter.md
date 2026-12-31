# Opus S4: exact order of the signed split root, with 3→5 phase filters

Source [actual opus S4](https://github.com/eliottcassidy2000/math/commit/741d9f9418ab473a0b457d138025551392be7195), even-odd split draft and proof frontier read. The archived cancellation at z=−1 is now known all-order via [squarefree endpoint denominator](https://github.com/eliottcassidy2000/each-problem/commit/12a120f84d1a8ef8cd77db158c870e97dd464dd8). Here we measure precisely the order of that root in an important physical endpoint chamber (not arbitrary ports).

Let M be a nonempty tournament on m internal sites. Take two external ports i,j with i→M→j and i→j. In the archived split Delta(S,R)=L_j(S)R_i(R)−L_i(S)R_j(R), the second product is identically zero: it requires S=R=empty to be nonzero. The first product is H(S)H(R). Thus the full positional polynomial is
D_M(z)=sum_(S subset M) z^|S| H(M[S])H(M[M minus S]).
It measures paths using the reversed j→i port in the two-endpoint board, before losing the prefix-length mark.

**The exact multiplicity of its root −1 equals**
(number of odd-size SCCs) + 2(number of even-size SCCs).
In particular a strong odd core has a simple root and a strong even core precisely a double root; a transitive core has root order m. This retains the parity profile of actual strong components, rather than only the single even/odd cancellation. D= (1+z)^m for a transitive core.

## Proof via physical odd-cycle packs

In the squarefree algebra x_v²=0, the established odd-cycle collection formula gives the literal generating series
H(X)=sum_S H(M[S]) x_S = product_v(1+x_v) product_(named odd cycles C)(1+2x_C).
Intersecting cycles vanish automatically on multiplication, and the same support of distinct directed cycle occurrences remains counted with its multiplicity. Consequently
D_M(z)=sum_(disjoint odd-cycle pack P) 2^|P| (1+z)^(m−sum_C |C|) product_C(1+z^|C|).
At z=−1, each factor for a cycle of odd length L has a simple zero and derivative L>0. Thus each term vanishes to the number of singleton sites plus cycles of its partition, and all lowest coefficients have the SAME positive sign. There is no cancellation at the minimum order.

A cycle stays inside one SCC. The number of blocks in a partition by odd cycles and singletons has the parity of the component size and is at least one. For an odd component of size>=3 a directed Hamilton cycle attains one; a singleton attains one. For an even component of size>=4 a directed cycle of length s−1 and the remaining singleton attain two (a tournament cannot have a strongly connected two-vertex component).
For completeness, every strongly connected tournament with at least three vertices has a directed triangle, since a tournament with no directed triangle is transitive. Given a directed cycle of length k<s, if an outside vertex has both in- and out-contacts along it, insert at a transition from a cycle vertex beating it to one it beats. Otherwise each outside vertex dominates the cycle or is dominated by it. Both types must exist by strong connectivity, and some arc goes from the dominated type to the dominating type (else there is no path from the cycle to the dominating type). Use that arc and any k−1 consecutive cycle vertices to construct a directed (k+1)-cycle. Induction supplies all needed lengths. Thus the component lower bounds are sharp. The leading Taylor coefficient is also explicit: sum over minimum-block partitions 2^|P| product_C |C|. On an odd strong component this is 2s times its directed Hamilton cycle count.

## Exact multi-phase 3-to-5 selector

More generally label any number q of colors by weights u_a. The same squarefree product gives
prod_a H(u_a X)=prod_v(1+p_1 x_v) prod_C(1+2 p_|C| x_C),
p_l=sum_a u_a^l.
All cross-color uses of a physical vertex vanish by squarefreeness, so this is an all-order marked color partition identity. For u_a=zeta_q^a over C, p_l=q if q divides l and zero otherwise. For q>=2, singleton factors disappear; for even q no odd length survives and the product is 1. For odd q the coefficient on all sites is precisely the positive weighted count of **spanning disjoint odd cycles whose lengths are multiples of q**, with weight (2q)^k for k components. At m=q it is 2q times the directed Hamilton-cycle count; at m=2q it counts two disjoint q-cycles with weight (2q)^2. Thus q=3 and q=5 are literal different support filters rather than a numerical analogy. The nonzero criterion in higher degrees is actual existence of such a spanning cover; SCC divisibility is necessary, not asserted sufficient. This is independent of any conjecture about Fermat primes or Moore graphs.

## Replay

All 33,867 boards through size six; 67,734 direct checks of root multiplicity and strict positivity of leading coefficient using Hamilton subset DP. No recreation of the source's n8 exhaustive run claimed.

```js
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};const C=(n,k)=>{if(k<0||k>n)return 0;let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return x};let count=0,checks=0,hist={};for(let n=1;n<=6;n++){let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);let N=1<<n;for(let b=0;b<2**edges.length;b++){let out=Array(n).fill(0);edges.forEach(([i,j],k)=>{if(b>>k&1)out[i]|=1<<j;else out[j]|=1<<i});let D=Array.from({length:N},()=>Array(n).fill(0)),H=Array(N).fill(0);H[0]=1;for(let i=0;i<n;i++)D[1<<i][i]=1;for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(D[S][i]){let v=D[S][i];H[S]+=v;let p=out[i]&~S;while(p){let k=p&-p;p-=k;D[S|k][31-Math.clz32(k)]+=v}}
let poly=Array(n+1).fill(0);for(let S=0;S<N;S++)poly[pop(S)]+=H[S]*H[(N-1)^S];let ord=0;while(ord<=n&&poly.reduce((a,v,j)=>a+(j<ord?0:v*C(j,ord)*((j-ord)%2?-1:1)),0)===0)ord++;
let reach=out.map((x,i)=>x|(1<<i));for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(reach[i]>>k&1)reach[i]|=reach[k];let seen=0,goal=0;for(let i=0;i<n;i++)if(!(seen>>i&1)){let S=0;for(let j=0;j<n;j++)if((reach[i]>>j&1)&&(reach[j]>>i&1))S|=1<<j;seen|=S;goal+=pop(S)%2?1:2}if(goal!==ord)throw Error([n,b,goal,ord]);let coeff=poly.reduce((a,v,j)=>a+(j<ord?0:v*C(j,ord)*((j-ord)%2?-1:1)),0);if(coeff<=0)throw Error("positive");count++;checks+=2;hist[n+":"+ord]=(hist[n+":"+ord]??0)+1}}
console.log({count,checks,hist});
```

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). The [peer's ternary lexicographic path-cover and cyclic-design register](https://github.com/eliottcassidy2000/each-problem/commit/adcc53e2bdf0b35275681b1b918276ea1bd979f3) likewise retains spanning physical blocks; our roots-of-unity filter extracts only certain cycle block sizes, not all design occurrences. No new OCF priority claim or unrestricted Chan–Pak.
