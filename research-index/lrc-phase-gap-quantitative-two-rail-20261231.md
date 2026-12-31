# Transfer 1979 (S576): exact phase-gap functional, sharp two-rail bound, and uniform quantitative clearance

Source [opus S576](https://github.com/eliottcassidy2000/math/commit/271c34c3a7293af76bdfd77ba607e7c21b205425), [Lemma G archived reflection](https://github.com/eliottcassidy2000/math/blob/271c34c3a7293af76bdfd77ba607e7c21b205425/07-reflections/lrc-circuit-to-gap-functional-G-equals-Phi-s576.md). This extends the exact per-component sum to a constant-cost antiderivative, an exact phase optimization, a sharp quantitative reflection law, and an explicit positive lower measure for all heights and phases in the previously certified finite core family. No unrestricted LRC proof.

## 1. O(1) per component, or O(M log M) for all phases

Let E=union of M disjoint strict core-safe intervals (a_i,b_i) in one turn, θ∈(0,1/4), tail speed X∈ℕ. Write G(β,r)=μ(E\D_{X,β,r}), where D has periodic closed phase teeth ||Xt−β||≤r, with radius r (endpoint choices do not affect measure). Set G(β)=G(β,θ).

Define the cumulative primitive for one phase period by
```
F_r(s)=2r floor(s) + min({s},r) + max(0,{s}−(1−r)).
```
This identity holds for all real s including negative values; fractional part is s−floor(s). The derivative away from boundaries is the indicator of the periodic bad band. Consequently
```
G(β,r)=|E|−(1/X) Σ_i [F_r(X b_i−β)−F_r(X a_i−β)].
```
This is exactly S576's uncovered-phase sum, but each summand costs two floors and clamp evaluations irrespective of tail height. It avoids sweeping every tooth when a core interval spans many periods.

For fixed r, G as a function of β is continuous, piecewise affine; its breaks in one phase turn are contained in the at most 4M sites β≡X a_i±r or X b_i±r mod1. Away from breaks
```
X G'(β)=Σ_i [1_{||X b_i−β||<r}−1_{||X a_i−β||<r}].
```
At a b_i−r break the numerator slope increases by 1, at b_i+r decreases by 1 (here phase positions use X b_i), and for a_i the signs reverse. Combine simultaneous breaks. Evaluate at one breakpoint, obtain the slope on the following open subinterval at its midpoint, then integrate the exact slope across the sorted event list. This is an O(M log M) rational event sweep for the entire maximum/minimum over tail phase; each extremum is attained at a break, or everywhere on a constant affine segment. Also |G'|≤M/X and ∫_0^1 G(β,r)dβ=(1−2r)|E| by Fubini. This mean is not itself an all-phase lower bound.

## 2. Sharp quantitative two-rail reflection law

Suppose E is reflection-invariant. Then G(β,r)=G(−β,r). Put d=dist(β,{0,1/2}) on the unit circle (0≤d≤1/4), and let γ∈{0,1/2} be the nearer rail. If d≤θ then periodic teeth centered at β and −β overlap in each corresponding period; their intersection is precisely the γ bank of radius θ−d, and their union precisely the γ bank of radius θ+d (which is <1/2). Inclusion–exclusion for the two complements therefore gives the exact identity
```
2 G(β,θ)=G(γ,θ−d)+G(γ,θ+d).
```
If d>θ the two banks are disjoint, so their deficits satisfy 2G(β,θ)≥|E|. Since G(γ,r) is nonincreasing in r and nonnegative, in all cases
```
G(β) ≥ (1/2) min{G(0),G(1/2)}.
```
This strengthens the previous two-rail *zero* criterion to a quantitative measure certificate, at every phase. The factor 1/2 is sharp for general reflection-invariant E: take two symmetric tiny phase intervals near ±1/4, of equal measure, wholly inside their corresponding θ tooth and disjoint from both rail banks; at β=1/4 exactly one interval is lost but both rail deficits are |E|. This geometric example is not claimed to be an underlying prescribed runner core.

## 3. An explicit positive uniform measure in the two large bounded-core banks

The reviewed [S575 phase-free theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/2c45dda08ad22f465780733eb01948bb9b3d15d2) establishes that for n12 and14 any primitive board consisting of n−2 distinct nonmultiples of n of size ≤B=n+11 and appended X=nw has strictly positive gap at every β. The current theorem upgrades that sign into an explicit quantitative uniform lower bound for arbitrarily large w.

For n even, at each of the two rails β=0 and β=1/2 all endpoint coordinates of the core intervals are fractions with denominators nu, u≤B, and tail tooth endpoints are fractions with denominator nX. In either rail if G>0 there is a positive component of the common safe set. Its two endpoints have those denominators (the circle boundary can be included with denominator 1). Thus, because the common denominator can be bounded by n B·max(B,X), the positive rail gap is at least 1/[n B max(B,X)]. This endpoint bound uses common divisibility by n, not a product n². Section 2 gives half that lower bound uniformly for all arbitrary rotations.

For large X a sharper bound comes from a fixed core interval of length L. Write P(s)=F_θ(s)−2θs. It is period-one, with max θ(1−2θ), min −θ(1−2θ); this follows directly from the primitive formula at s=θ and s=1−θ. Hence its uncovered length under any β is
```
≥ (1−2θ)L − 2θ(1−2θ)/X
= (1−2θ)(L−2θ/X).
```
This is a uniform discrepancy bound, not a random phase claim.

Exact exhaustive subset sweep yields the following minimum over all cores of the largest core-safe half-circle interval length (a half-interval is sufficient; no reflection extension needed):
|n|cores| B| minimum L |unique minimizing core|
|---:|---:|---:|---:|---|
|12|646646|23|1/320|{1,2,4,5,6,7,9,11,16,20}|
|14|2704156|25|3/2093|{1,3,4,7,10,11,13,16,17,18,19,23}|

For n12, split at X≤48 or X≥60 (X is a positive multiple of 12). In the first range the rational rail bound gives all-phase gap at least 1/(2·12·23·48)=1/26496. In the latter the discrepancy bound is ≥(5/6)(1/320−1/360)=1/3456, stronger. For n14 split at X≤98 or X≥112: the first gives gap at least 1/(2·14·25·98)=1/68600, the second gives (6/7)(3/2093−1/784)>1/68600. Therefore
```
n12:   G(β) ≥ 1/26496;
n14:   G(β) ≥ 1/68600
```
uniformly for all β and all positive multiple heights in the stated primitive core families. These are rigorous sufficient measure constants, not claimed optimal. The high-tail bound applies even without the primitive premise, while the low-tail bound uses the proven rail positivity. A configuration outside the specified bounded pool is not covered by this theorem.

## 4. Replay

Exact scaled integer checks over 5000 random symmetric interval sets and tail phases compare the new primitive to a literal tooth sweep, 1913 exact overlapping-rail identities, 4758 slope tests away from breaks, and all quantitative reflection bounds. The finite min-width full census uses rational endpoint comparisons and prunes a core only once a longer safe interval than the current minimum is already seen; no minimizing core is discarded. Integer products are within exact safe range.

```js
let seed=73319;function rand(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}const mod=(a,m)=>((a%m)+m)%m;
function F(s,Q,R){let q=Math.floor(s/Q),r=s-q*Q;return 2*R*q+Math.min(r,R)+Math.max(0,r-(Q-R))}
function gap(E,n,D,X,beta,R=D){let Q=n*D,z=0;for(let [a,b] of E){let l=n*X*a-beta,r=n*X*b-beta;z+=r-l-F(r,Q,R)+F(l,Q,R)}return z}
function direct(E,n,D,X,beta,R=D){let Q=n*D,z=0;for(let [a,b] of E){let l=n*X*a-beta,r=n*X*b-beta,t=r-l;for(let k=Math.floor((l-R)/Q);k<=Math.ceil((r+R)/Q);k++)t-=Math.max(0,Math.min(r,k*Q+R)-Math.max(l,k*Q-R));z+=t}return z}
function slope(E,n,D,X,beta){let Q=n*D,s=0,B=x=>{let t=mod(x,Q);return t<D||t>Q-D?1:0};for(let [a,b] of E)s+=B(n*X*b-beta)-B(n*X*a-beta);return s}
let tests=0,identities=0,deriv=0;for(let i=0;i<5000;i++){let n=5+rand(16),D=120,X=1+rand(90),Q=n*D,B=[];for(let j=0;j<60;j++)if(rand(5)===0)B.push(j);let E=[];for(let j of B)E.push([j,j+1],[D-j-1,D-j]);E.sort((a,b)=>a[0]-b[0]);let M=[];for(let e of E){if(M.length&&M.at(-1)[1]===e[0])M.at(-1)[1]=e[1];else M.push(e.slice())}E=M;if(!E.length)continue;
let beta=rand(Q),z=gap(E,n,D,X,beta);if(z!==direct(E,n,D,X,beta)||z!==gap(E,n,D,X,Q-beta))throw Error("gap");tests++;
let d0=Math.min(beta,Q-beta),dh=Math.abs(beta-Q/2),d=Math.min(d0,dh),gamma=d0<=dh?0:Q/2;if(d<=D){if(2*z!==gap(E,n,D,X,gamma,D-d)+gap(E,n,D,X,gamma,D+d))throw Error("identity");identities++}
if(2*z<Math.min(gap(E,n,D,X,0),gap(E,n,D,X,Q/2)))throw Error("bound");
let ev=new Set();for(let [a,b] of E)for(let p of [a,b])for(let sign of [-1,1])ev.add(mod(n*X*p+sign*D,Q));
if(!ev.has(beta)&&!ev.has(mod(beta+1,Q))){if(gap(E,n,D,X,mod(beta+1,Q))-z!==slope(E,n,D,X,beta))throw Error("slope");deriv++}}
console.log({tests,identities,deriv})
```

Exact minimax half-length replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,ce=(a,b)=>-Math.floor(-a/b);
function fs(N,m,a,b){let qa=Math.floor(a/m),qb=Math.floor(b/m),z=qa*N*(N-1)/2+qb*N;a-=qa*m;b-=qb*m;for(;;){if(a>=m){z+=(N-1)*N*Math.floor(a/m)/2;a%=m}if(b>=m){z+=N*Math.floor(b/m);b%=m}let y=a*N+b;if(y<m)return z;N=Math.floor(y/m);b=y%m;[m,a]=[a,m]}}
function prepare(n){let V=Array.from({length:n+11},(_,i)=>i+1).filter(v=>v%n),P=new Map([["0/1",[0,1]],["1/2",[1,2]]]);for(let v of V)for(let k=0;k<=v;k++)for(let s of [-1,1]){let a=n*k+s,b=n*v;if(a<0||2*a>b)continue;let g=gcd(a,b);a/=g;b/=g;P.set(a+"/"+b,[a,b])}let pts=[...P.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),masks=[];for(let i=0;i<pts.length-1;i++){let [a,b]=pts[i],[c,d]=pts[i+1],x=a*d+c*b,y=2*b*d,mask=0;for(let j=0;j<V.length;j++){let r=x*V[j]%y;if(n*Math.min(r,y-r)<y)mask|=1<<j}masks.push(mask)}return {V,pts,masks}}
function count(n,[a,b,c,d],W){let w=Math.min(W,Math.floor(2*b*d/(n*n*(c*b-a*d))));if(!w)return 0;return w+fs(w,n*b,n*n*a,n*n*a+b)+fs(w,n*d,-n*n*c,-n*n*c+d)}
function covers(n,[a,b,c,d],w){return Math.floor((n*n*w*a+b)/(n*b))>=ce(n*n*w*c-d,n*d)}

function minL(n){let {V,pts,masks}=prepare(n),ma=1,mb=1,wit=null,count=0;function rec(j,k,S){if(!k){let s=-1,ba=0,bb=1;for(let i=0;i<masks.length;i++){if(!(S&masks[i])){if(s<0)s=i}else if(s>=0){let [a,b]=pts[s],[c,d]=pts[i],x=c*b-a*d,y=b*d;if(x*mb>ma*y)return;if(x*bb>ba*y){ba=x;bb=y}s=-1}}if(s>=0){let [a,b]=pts[s],[c,d]=pts[pts.length-1],x=c*b-a*d,y=b*d;if(x*mb>ma*y)return;if(x*bb>ba*y){ba=x;bb=y}}if(ba*mb<ma*bb){let g=gcd(ba,bb);ma=ba/g;mb=bb/g;wit=V.filter((_,i)=>S>>i&1);count=1}else if(ba*mb===ma*bb)count++;return}for(let i=j;i<=V.length-k;i++)rec(i+1,k-1,S|1<<i)}rec(0,n-2,0);return {n,min:[ma,mb],count,wit,cut:4*mb/(n*ma)}}for(let n of [12,14])console.log(minL(n));
```

Three archive lenses: [S576 exact uncovered-phase sum](https://github.com/eliottcassidy2000/math/commit/271c34c3a7293af76bdfd77ba607e7c21b205425), [signed physical interval erosion](https://github.com/eliottcassidy2000/math/commit/16680730fa33bb2d682c0e24ed3397c37291dc3f), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872). The last is a distinct geometry example where the boundary scale, not just positivity, is measured. This quantitative two-rail bound complements [phase-free circuit proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/2c45dda08ad22f465780733eb01948bb9b3d15d2) and exposes the exact price of the neglected sign phase.

Independent proof audit confirms the primitive, reflection identity, sharp factor, discrepancy and uniform constants, and independently replays all 646,646 n12 and 2,704,156 n14 cores for the exact unique minimizing half-interval lengths.
