# S67i transfer: the apparent six is a genuine near-integer, and the signed K7 balance gap is exact

Source: [S67i archive](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), HYP-728 and the actual 04-computation/odd_even_ratio_limit.py. The script's observation near 6 was right; its correction to ~7.626 was not. The even modes do converge individually to 1/4 for fixed index, but not uniformly across all indices growing with n.

For odd carousel order n=2m+1 set O_n and E_n to the sums of log(1+Q_k) on odd and even k in the standard index k=1,...,m. The eigenvalue formula from S67h gives E_n=Σ_{j=1}^{floor((n-1)/4)} g(j/n) where g(x)=log(1+1/(4cos² πx)). Let L=logφ, r=φ^(-2), Ti₂(r)=Σ_{j>=0}(-1)^j r^(2j+1)/(2j+1)^2, G=Ti₂(1) (Catalan).
Then the exact limiting even mass per vertex is
    J = ∫_0^(1/4) g(x) dx = L/2 + (Ti₂(r)−G)/π.
Indeed 3+2cos θ=φ² |1+r exp(iθ)|² and 2+2cos θ=|1+exp(iθ)|²; integrate their log Fourier expansions on θ∈[0,π/2]. Justify the denominator term by Abel regularization followed by dominated convergence on this compact arc, or the uniformly converging alternating expansion after integration.

Write ε=+1 for n=1 mod4 and −1 for n=3 mod4. Euler–Maclaurin on the smooth quarter-interval gives
    E_n=nJ+b_ε−π/(144n)+O(n^-2),
    b_ε=ε log(3/2)/4−log(5/4)/2.
For N=floor((n−1)/4), δ=N−n/4=−1/4 or −3/4. The boundary term is (δ+1/2)g(1/4)−g(0)/2; the derivative term is (δ²/2+δ/2+1/12)g'(1/4)/n (g'(0)=0 and g'(1/4)=2π/3). Both δ yield −1/96. From the exact previous determinant O_n+E_n=log Fib_n=nL−log√5+O(φ^-2n), obtain
    O_n/E_n = L/J−1 + [−log√5/J−L b_ε/J²]/n + O(n^-2).
In particular the true limit is approximately 5.999035, neither 6 nor 7.626. There is no logarithmic first correction.

### Rigorous near-integer separation
Use decimal endpoints as rational numbers. φ between 1.618033988749894848 and 1.618033988749894849 (square bounds); π between 3.141592653589793238 and 3.141592653589793239 (Machin's formula with 30 alternating arctan terms at 1/5 and 1/239). Use 25 terms of 2 atanh((φ−1)/(φ+1)) with geometric remainder, 30 alternating terms for Ti₂(r), 1000 for G. Rational interval arithmetic with outward rounding at 10^-18 gives:
    .481211825059603432 ≤ L ≤ .481211825059603486
    .376076964634690976 ≤ Ti₂(r) ≤ .376076964634691007
    .915965469177312269 ≤ G ≤ .915965718927500640.
Consequently .068753984598948943 ≤ J ≤ .068754064096903018, and 5.9990309 < L/J−1 < 5.9990392. The strict separation is much larger than the interval error. No numerical equality is claimed.

### The signed balance Fourier register on K7
This complements the archive's Walsh themes and [Hardy's all-order signed balance theorem](https://github.com/eliottcassidy2000/each-problem/commit/55687cf7f85d46004f86e2f94822710852cc1020). Fix ordinary oriented incidence and mark edges on which the relative incidence sign is reversed at exactly one endpoint. Switching all local signs at any vertex changes no balanced-sign equation. Gauge the six edges at vertex 0 to zero; the remaining fifteen edge bits are independent switching coordinates.

For a local degree-six balanced cube the unnormalized Fourier coefficients at sizes 0,2,4,6 are 20,−4,4,−20 (enumerate the twenty sign strings of three plus and three minus). All odd sizes vanish. An even subgraph of K7 is uniquely determined by its restriction to the internal K6: add the root edges at exactly the internal odd-degree vertices. The global signed balance count is 2^-21 times the Walsh transform of the product of the absolute local coefficients on that 15-bit bank. This follows from expanding the indicators (each has denominator 2^6) and summing 21 independent edge signs; oriented incidence signs cancel the local Fourier phases and the marked twists provide the Walsh character.

**Exact result:** maximum 2640; second 1584 attained precisely by the 105 switching classes of two incident twisted edges; third 1432 precisely by the 105 classes of two disjoint twisted edges. All 16384 odd-parity classes give zero. Complete histogram (count: number of switching classes):
    0:16384, 1080:21, 1112:70, 1128:420, 1144:630, 1160:882,
    1168:1260, 1176:1295, 1184:105, 1192:420, 1200:2520, 1208:1575,
    1224:1050, 1232:1260, 1240:1260, 1264:990, 1288:1260,
    1320:420, 1344:735, 1432:105, 1584:105, 2640:1.
Independent combinatorial check of the second value: move both twists to the same common vertex. All other vertices are ordinarily balanced so the ordinary sum at that vertex is automatically zero. Its twisted equation says the two marked signs are opposite. In a uniform regular tournament on odd n, the row is uniformly balanced; opposite probability (n−1)/(2(n−2)). For n=7 this is 3/5, giving 1584. This adjacent-pair ratio holds for all odd n, but maximality among nontrivial twists is here established only at n=7.

Exact reproducible integer check (no floating point round-off; all integers < 2^53):
```js
let n=7, E=[], I=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){E.push([i,j]);if(i)I.push([i,j])}
let W=[],abs=[20,4,4,20];
for(let m=0;m<32768;m++){
 let d=Array(n).fill(0);
 for(let k=0;k<15;k++)if(m>>k&1){let [a,b]=I[k];d[a]++;d[b]++}
 for(let i=1;i<n;i++)if(d[i]%2){d[i]++;d[0]++}
 W.push(d.reduce((a,b)=>a*abs[b/2],1))
}
for(let a=1;a<W.length;a*=2)for(let i=0;i<W.length;i+=2*a)
 for(let j=0;j<a;j++){let x=W[i+j],y=W[i+j+a];W[i+j]=x+y;W[i+j+a]=x-y}
let counts=W.map(x=>{if(x%2**21)throw Error("integral");return x/2**21});
function rep(e){
 if(e[0])return 1<<I.findIndex(x=>x[0]===e[0]&&x[1]===e[1]);
 return I.reduce((m,x,k)=>m|(x.includes(e[1])?1<<k:0),0)
}
let a=new Set(),b=new Set();
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)
 (E[i].some(x=>E[j].includes(x))?a:b).add(rep(E[i])^rep(E[j]));
if(a.size!==105||b.size!==105||counts[0]!==2640)throw Error("bad counts");
for(let m=1;m<counts.length;m++){
 if(counts[m]>1584||(counts[m]===1584)!==a.has(m)||(counts[m]===1432)!==b.has(m))throw Error("bad class");
 if(!a.has(m)&&!b.has(m)&&counts[m]>1344)throw Error("bad gap")
}
```
The zero-half phenomenon also follows directly from global multiplying of all local sign products: balance fixes that product, requiring an even total twist parity. This is a finite signed-flow extremum, not a Hamilton-count or cubic rational-solubility theorem. The archive's HYP-729 claim that regular tournaments have no degree-four Walsh term was previously corrected by the [exact regular degree-four constant](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17); do not conflate that term with this balanced-sign transform.
