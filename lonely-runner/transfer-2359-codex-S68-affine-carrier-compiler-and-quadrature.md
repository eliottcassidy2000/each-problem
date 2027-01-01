# Transfer 2359 — exact affine-carrier compiler and correction to shared-slow product
Source: [Codex S68](https://github.com/eliottcassidy2000/math/commit/00aa8431aad7daa3ae1047d6bbc2d1972b2f4e33), specifically HYP-2717, the top-character relation-height scout and its imported [miss-zeta engine](https://github.com/eliottcassidy2000/math/blob/00aa8431aad7daa3ae1047d6bbc2d1972b2f4e33/04-computation/lrc14_multiblock_miss_zeta_layers_codex_20260621.py). Independent arithmetic/argument audit by integration_audit. This is a scoped sector-cover result, not the unrestricted LRC.

## 1. Correct the product before measuring a residual
Let p=7 (the argument works for any integer p≥2), include the anchor 0, and put a finite block C_i on independent uniform fast phases θ_i∈[0,1). For fixed slow x, z_i(R,x)=Pr(no label in block i hits prescribed inner-sector set R) is continuous piecewise affine: its vertical cell widths are differences of moving walls θ=k/p−c x mod1. All changes in their order occur at x=k/[p|c−d|] or at boundary crossings x=k/[p|c|]. On the common slabs, product_i z_i is a polynomial of degree at most g (number of blocks). Thus the shared-slow independent product miss-zeta is the integral of this polynomial, not generally its value at the midpoint times slab width. Exact Lagrange quadrature through g+1 distinct rational nodes, or symbolic coefficient integration, corrects **all** mask coordinates. For two blocks Simpson is exact, and the endpoints can be evaluated by continuity of vertical cell area. The source's actual_hit_profile is not affected; its product_miss_zeta_shared_x uses only the midpoint, which is not exact for products. Inclusion-exclusion remains valid once these coordinates are integrated correctly.

The six literal source test cases, recomputed by independent exact OR-convolution of mask histograms and polynomial quadrature:

| block sizes | actual cover | old midpoint | corrected product |
|---|---:|---:|---:|
| 4+4 | 11331437/68172720 | 109/686 | 1511/9261 |
| 4+4 | 4260467/25154976 | 109/686 | 1511/9261 |
| 5+3 | 444113/2826516 | 2537/16464 | 3833/24696 |
| 3+3+2 | 60480806/588750435 | 489/4802 | 1531/14406 |
| 2+2+2+2+2 | 8224920829/38778393024 | 174885/941192 | 23298/117649 |
| 1+1+1+1+1+1+1 | 1459280915/41171820347 | 2880/117649 | 2880/117649 |

The ten S68 two-four-block scouts, using corrected baseline 1511/9261 and cap 1979/4004, have the following **signed** (actual−product)/(cap−product) (decimal display only):
- (14,28): actual 7730509/44932020, ratio 0.026855070
- (14,30): actual 11331437/68172720, ratio 0.009239739
- (30,60): actual 240217181/1467718560, ratio 0.001539522
- (30,80): actual 4260467/25154976, ratio 0.018760071
- (15,31): actual 2538707/14608440, ratio 0.032093942
- (20,43): actual 434037/2665355, ratio -0.000946403
- (30,47): actual 183642839/1099452200, ratio 0.011700118
- (40,61): actual 72606256057/470470512960, ratio -0.026670094
- (60,89): actual 72903842213/443834756820, ratio 0.003327254
- (80,121): actual 65898274369/425533545360, ratio -0.025058939
The symmetric budget still holds on these ten rows; the largest absolute ratio is about .032094, not an unrestricted estimate.

## 2. All-height affine chart theorem
Fix positive integers a_i and finite nonnegative integer offsets C_i, and let E_N={0}∪⋃(a_iN+C_i). Write u=px, v=Nu mod p, in the rectangle 0≤u,v≤p. Labels become floor(a_i v+c u) mod p. All walls are lines v=(k−c u)/a_i plus v=0,p. Partition u at crossings of two walls and at boundary contacts. These cut coordinates have denominators dividing a common integer D=lcm of the nonzero |a_i c_j−a_j c_i| and nonzero c's (empty lcm=1); coincidences can be merged. On each open slab the good strips [L(u),R(u)) are fixed affine boundary pairs. Boundary sets have zero measure for N>0, since a_iN+c>0.

For a strip with L≤v<R, its trace indicator equals floor((Nu−L)/p)−floor((Nu−R)/p). The primitive of floor(t) is (t²−t+φ({t}))/2 with φ(f)=f(1−f). Integrate the indicator over u and divide by p. The quadratic and linear contributions combine into the area (integral of R−L)/p²; the periodic terms of a side v=(k−cu)/a are exactly
```
 a/[2(aN+c)] * [ φ({((aN+c)u−k)/(pa)}) ]_(u0 to u1)
```
with sign + at L and − at R. This is also true of rectangle edges, represented by a=1,c=0,k=0 or p. Therefore for each residue N mod pD,
```
 cover(E_N)=Λ + Σ_(a,c) α_(a,c)/(aN+c),
```
where Λ is the normalized area of the good strips (shared slow and **one common** fast phase), and each α is rational and fixed on the residue. The integer N change pD leaves all fractional parts unchanged because u denominators divide D. Each side correction is at most 1/(8N), hence |cover−Λ|≤J/(4N) for J good strips. Coincident signed endpoints may be cancelled before charging the bound. Since each denominator is positive, any proposed rational bound reduces, residue by residue, to a polynomial sign comparison times a positive common denominator. This is the multi-carrier extension of the earlier [translated block compiler](https://github.com/eliottcassidy2000/each-problem/commit/61f1b57c60fc396d18b5ee6b52d6a05ac0ed45aa).

## 3. Exact high-relation-height near-resonance witness
Take C={0,1,2,3} and carriers N,2N+1. Primitive exact carrier relation (2N+1,−N) has height 3N+1 (gcd=1), the raw gap is N−2, but the nonrelation (2,−1) has dot product −1 for every N. The coupled chart gives Λ=709/3920, while corrected independent baseline=1511/9261. Hence their gap tends to the nonzero 13121/740880. This is precisely why the source's *separate* nonrelation denominator is necessary: neither high exact relation height nor raw separation alone establishes decorrelation. For N,2N the coupled limit is 1931/11760, gap 773/740880. It is not correct to model either coupled limit by independent phases.

For a pure coprime ratio (a,b), a≥b>0, conditional on θ₁=a y mod1, the second phase is a uniformly shifted a-grid: y=(θ₁+j)/a, and b permutes the residues j mod a. At each fixed slow x and θ₁, the successful second phases form a union of at most p|C₂|+1 intervals cut out by the block walls. Each interval's grid discrepancy is at most 1/a. Averaging gives an error bound (p|C₂|+1)/a from the independent product; exchange carriers when b>a. This is a direct exact-ratio bound (it also permits fixed slow shifts of the phases), separate from the physical trace error at finite N. It does not imply effective decorrelation for fixed small coefficients with large N.

## 4. Replay
32 direct all-wall finite-cover comparisons across eight affine families and N=7,12,30,61 agree exactly. Table at N=30, second block shifted by d:
| a | b | d | Λ | cover |
|---:|---:|---:|---:|---:|
| 1 | 2 | 0 | 1931/11760 | 240217181/1467718560 |
| 1 | 2 | 1 | 709/3920 | 531717449/2935437120 |
| 1 | 2 | 2 | 709/3920 | 11414785/62558496 |
| 1 | 3 | 1 | 5591/35280 | 5834925297/37569852320 |
| 2 | 3 | 0 | 1471/8820 | 55021417/332460492 |
| 2 | 3 | 1 | 76439/493920 | 9101337758/58596161715 |
| 1 | 1 | 4 | 629/2058 | 466227893/1513434384 |
| 1 | 1 | 5 | 6329/41160 | 46906543/307542816 |
The independent audit reproduced both key coupled limits by exact strip integration and the independent baseline by Simpson. The following bounded replay uses Number for small grid indices and BigInt fractions for integrations; it is not an arbitrary-size integer implementation.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function* comb(n,k,base=[],j=1){if(!k){yield [0,...base];return}for(let i=j;i<=n-k+1;i++)yield*comb(n,k-1,[...base,i],i+1)}
function limit(B,C,p=7){let all=[...B,...C];for(let a of C)for(let b of C)if(a>b)all.push(a-b);let D=1;for(let a of all)if(a)D=D/gcd(D,a)*a;let cuts=new Set([0,p*D]);for(let a of all)if(a)for(let j=0;j<=p*a;j++)cuts.add(j*D/a);let U=[...cuts].sort((a,b)=>a-b),num=0,M=2*D,full=(1<<p)-1;for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],u=a+b;let mask=0;for(let v of B)mask|=1<<(Math.floor(v*u/M)%p);let bounds=new Set([0,M]),P=C.map(v=>v*u);for(let v of P)if(v%M)bounds.add(M-v%M);let F=[...bounds].sort((a,b)=>a-b);for(let j=1;j<F.length;j++){let f=F[j-1]+F[j],cm=0;for(let v of P)cm|=1<<(Math.floor((2*v+f)/(2*M))%p);for(let s=0;s<p;s++){if((mask|(((cm<<s)|(cm>>(p-s)))&full))===full)num+=(b-a)*(F[j]-F[j-1])}}}let den=p*p*D*M,g=gcd(num,den);return [num/g,den/g]}
function G(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=G(a,b);return[a/g,b/g]}
function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}function floor(a){let q=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?q-1n:q}function phi(t){let f=sub(t,Q(floor(t)));return mul(f,sub(Q(1),f))}
function affine(blocks,N,p=7){let clocks=[];for(let[a,C]of blocks)for(let c of C)clocks.push([a,c]);let det=[...clocks.map(x=>x[1])];for(let[a,c]of clocks)for(let[b,d]of clocks)if(a*d-b*c)det.push(Math.abs(a*d-b*c));let D=1,L=1;for(let d of det)if(d)D=D/gcd(D,d)*d;for(let[a,c]of clocks)L=L/gcd(L,a)*a;let cut=new Set([0,p*D]);for(let d of det)if(d)for(let j=0;j<=p*d;j++)cut.add(j*D/d);let U=[...cut].sort((a,b)=>a-b),den=2*D*L,full=(1<<p)-1,lim=Q(0),err=Q(0),terms=new Map,strips=0;for(let i=1;i<U.length;i++){let A=U[i-1],B=U[i],u=A+B,V=new Map([[0,[1,0,0]],[p*den,[1,0,p]]]);for(let[a,c]of clocks)for(let k=Math.ceil(c*u/(2*D));k<=Math.floor(p*a+c*u/(2*D));k++){let x=(2*D*k-c*u)*(L/a);V.set(x,[a,c,k])}let W=[...V.keys()].sort((a,b)=>a-b);for(let j=1;j<W.length;j++){let v=W[j-1]+W[j],mask=1;for(let[a,c]of clocks)mask|=1<<(Math.floor((a*v+c*u*2*L)/(2*den))%p);if(mask!==full)continue;strips++;lim=add(lim,Q((B-A)*(W[j]-W[j-1]),D*den*p*p));for(let z=0;z<2;z++){let[a,c,k]=V.get(W[j-1+z]),S=z?-1:1;for(let [U0,sg]of [[A,-S],[B,S]]){let key=[a,c,k,U0].join(",");terms.set(key,(terms.get(key)||0)+sg)}if(N!==null){let F=t=>phi(Q((a*N+c)*t-k*D,p*a*D));let v=mul(Q(a,2*(a*N+c)),sub(F(B),F(A)));err=add(err,z?neg(v):v)}}}}return{D,L,strips,lim,err,total:add(lim,err),terms:[...terms].filter(([k,v])=>v)}}
function direct(E,p=7){let pts=new Map([["0/1",Q(0)],["1/1",Q(1)]]);for(let e of E)if(e)for(let j=1;j<p*e;j++){let x=Q(j,p*e);pts.set(x.join("/"),x)}let P=[...pts.values()].sort((a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z>0n?1:0});let sum=Q(0);for(let i=1;i<P.length;i++){let t=div(add(P[i-1],P[i]),Q(2)),mask=0;for(let e of E)mask|=1<<Number(floor(mul(t,Q(p*e)))%BigInt(p));if(mask===(1<<p)-1)sum=add(sum,sub(P[i],P[i-1]))}return sum}

function productAll(blocks,p=7){let det=[];for(let B of blocks)for(let a of B)for(let b of B)if(a!==b)det.push(Math.abs(a-b));for(let B of blocks)det.push(...B.filter(x=>x));let D=1;for(let n of det)D=D/gcd(D,n)*n;let cuts=new Set([0,p*D]);for(let n of det)for(let j=0;j<=p*n;j++)cuts.add(j*D/n);let U=[...cuts].sort((a,b)=>a-b),g=blocks.length,full=(1<<p)-1,weights=[];for(let i=0;i<=g;i++){let poly=[Q(1)];for(let j=0;j<=g;j++)if(i!==j){let q=Array.from({length:poly.length+1},()=>Q(0));for(let k=0;k<poly.length;k++){q[k]=add(q[k],mul(poly[k],Q(-j,i-j)));q[k+1]=add(q[k+1],mul(poly[k],Q(g,i-j)))}poly=q}weights.push(poly.reduce((s,x,k)=>add(s,div(x,Q(k+1))),Q(0)))}function evalAt(u){let hist=Array.from({length:1<<p},()=>0n);hist[1]=1n;let m=D*g*2;for(let B of blocks){let walls=new Set([0,p*m]);for(let c of B)for(let k=Math.ceil(c*u/m);k<=Math.floor(p+c*u/m);k++)walls.add(k*m-c*u);let V=[...walls].sort((a,b)=>a-b),h=Array.from({length:1<<p},()=>0n);for(let j=1;j<V.length;j++){let v=V[j-1]+V[j],mask=0;for(let c of B)mask|=1<<(Math.floor((2*c*u+v)/(2*m))%p);h[mask]+=BigInt(V[j]-V[j-1])}let out=h.map(()=>0n);for(let i=0;i<hist.length;i++)if(hist[i])for(let j=0;j<h.length;j++)if(h[j])out[i|j]+=hist[i]*h[j];hist=out}return Q(hist[full],BigInt(p*m)**BigInt(g))}let z=Q(0),old=Q(0);for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],w=Q(b-a,p*D);for(let j=0;j<=g;j++)z=add(z,mul(w,mul(weights[j],evalAt(2*(g*a+j*(b-a))))));old=add(old,mul(w,evalAt(g*(a+b))))}return {exact:z,midpoint:old}}
const C=[0,1,2,3];
for(const [a,b,d] of [[1,2,0],[1,2,1],[1,2,2],[1,3,1],[2,3,0],[2,3,1],[1,1,4],[1,1,5]]) for(const N of [7,12,30,61]) {
 const B=[[a,C],[b,C.map(c=>c+d)]], E=[0,...B.flatMap(([a,C])=>C.map(c=>a*N+c))];
 if(affine(B,N).total.join()!=direct(E).join()) throw Error("trace mismatch");
}
if(productAll([C,C]).exact.join()!=="1511,9261")throw Error("quadrature mismatch");
```
