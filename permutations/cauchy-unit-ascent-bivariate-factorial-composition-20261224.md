# Unit-ascent distribution without unit descents: exact factorial composition and finite recurrence

2026-12-24 · cross-research from the 104 Farey/NUD echo, during March S2 revisit. Source [March 15 triangle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nnj_triangle_89c.txt), [failed naive cluster weighting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/nud_alekseyev.py). The old table says bivariate recurrence unknown; we do not claim historical priority over unlocated later archive results.

Let D_n(u)=Σ_{π with no unit descent}u^{# unit ascents}, D_0=1. Then
D_n(u)=Σ_{S⊂[n−1]} (n−|S|)! ∏_{R maximal consecutive run in S} [(u−1)^|R| + (−1)^|R|].
Proof: write the weight as a product over actual adjacent value-pair events: 1+(u−1)1_ascending−1_descending. Expanding sums over distinct unoriented value-neighbor edges; assigning both directions to one edge is impossible. On any run of selected neighboring edges the forced orientation must be uniform, because a change yields two arrows into/out of the shared element, impossible in a permutation's directed path. Each selected run contracts into one monotonic block. All remaining blocks permute freely, (n−|S|)! choices. Summing the two uniform signs gives the two run weights, not the naive (1+u)^number-of-runs.

Put φ(z,u)=z(1+(u−1)z²)/[(1−(u−1)z)(1+z)], and U(s)=Σ_{b≥0} b!s^b (formal). Then the complete bivariate ordinary generating function is **D(z,u)=U(φ(z,u))**. Indeed a legal subset of value-neighbor edges corresponds to a composition into connected blocks of sizes l+1>1 or singletons, with singleton weight1, other block weight (u−1)^l+(−1)^l. The block series is z+Σ_{l≥1} z^(l+1)[(u−1)^l+(−1)^l]=φ. For each ordered block composition of length b the physical blocks can permute in b! orders.

From s² U'= (1−s)U−1 follows explicit order-one formal differential equation
φ² D_z=φ'[(1−φ)D−1].
Equivalently if P=z(1+(u−1)z²), Q=(1−(u−1)z)(1+z), define W=P'Q−P Q'; then
P² Q D_z = W[(Q−P)D−Q].
Extracting coefficients is a finite-depth bivariate polynomial recurrence (highest coefficient deg z≤8; leading coefficient for D_n from WQ constant is1). This avoids guessing the old scalar recurrence.

**The numeral 104** has an especially short direct proof: N(n,n−3)=3 binom(n−1,2)−4 for n≥4. Exactly three maximal ascending unit runs partition [n] into three nonempty consecutive intervals, hence binom(n−1,2) length triples. To avoid run merge, the permissible orderings are only 132,213,321. A unit descent can arise only when two consecutive natural blocks are singletons and occur in decreasing order. Each adjacent pair of singleton blocks excludes exactly two orderings, and for n≥4 both events cannot hold simultaneously. Thus N(10,7)=3·36−4=104, recovering the March numerical echo independently. (n=3 is separate, all three singleton.)

Exact coefficient replay of every 120 table entries n1–15 by ordinary polynomial composition agrees. The new formula is a purely combinatorial result, not a Farey or Hamilton path implication.
```javascript
let nmax=15;function bin(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
let Phi=[[],[1n]];for(let j=2;j<=nmax;j++){let k=j-1;Phi[j]=Array.from({length:j},(_,i)=>bin(k,i)*BigInt((k-i)%2?-1:1)+(i===0?BigInt(k%2?-1:1):0n))}
let D=Array.from({length:nmax+1},()=>Array(nmax+1).fill(0n));D[0][0]=1n;let F=D.map(a=>a.slice()),fact=1n;
for(let b=1;b<=nmax;b++){fact*=BigInt(b);let C=Array.from({length:nmax+1},()=>Array(nmax+1).fill(0n));for(let n=0;n<=nmax;n++)for(let k=1;k+n<=nmax;k++)for(let i=0;i<=n;i++)if(D[n][i])for(let j=0;j<Phi[k].length;j++)C[n+k][i+j]+=D[n][i]*Phi[k][j];D=C;for(let n=b;n<=nmax;n++)for(let i=0;i<=n;i++)F[n][i]+=fact*D[n][i]}
console.log(F[10].slice(0,10).map(String))
```
