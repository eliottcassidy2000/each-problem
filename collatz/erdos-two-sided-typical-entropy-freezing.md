# Two-sided entropy constraint on Collatz inverse pressure

Use the operator L_z, spectral radius R(z), stationary equilibrium and incoming-offset counting proved in the [pinned pressure/entropy source](https://github.com/eliottcassidy2000/each-problem/blob/7085a63496359e50e0817b8e69587027ff48daab/collatz/lagrange-critical-pressure-entropy-dimension-and-freezing.md). This is a mathematical consequence of that equilibrium argument (not a fresh independent formalization). Let h be the sample conditional information rate, alpha the frequency of the legal odd inverse O. Put H(a)=-a log a-(1-a)log(1-a) and a0=log(2)/log(3).

**New inequality:** whenever h>0,
```
0<alpha<a0,   h <= H(alpha)(1-alpha/a0).
```
The incoming and outgoing estimates apply to the SAME projected state measure, rather than comparing a lower bound to the dimension of the entire divergence set.

Proof: the incoming argument of the source gives alpha<a0 if h>0. Alpha=0 would give h<=H(0)=0: on a positive-probability set of paths with at most epsilon n odd steps, a word has at most exp(-(h-epsilon)n) conditional probability given its initial state, whereas the total number of such words is at most (n+1)exp(n H(epsilon)). Let epsilon decrease to zero.

For an essential pair (alpha,h) with h>0, restrict the stationary path measure to a positive-probability event E where both limits have arbitrarily small prescribed errors, and where all forward and backward typicality estimates below hold simultaneously for all n beyond a common cutoff. Such an event exists by the two-sided almost-sure limits in the source. Quantify with a lower information bound H0<h, an odd fraction interval [a-,a+] containing alpha in its interior (0<a-<=a+<a0), and L>log2-a- log3.

For incoming n-words on E, conditional word probability given the initial state Y_-n is at most exp(-H0 n), and real offsets have magnitude less than exp(Ln). At fixed initial state and odd count the offsets are distinct integers apart, by the source's affine formula. Thus for any depth-d cylinder, n=floor(d log3/L) gives at most n+1 eligible incoming words given the starting state (one per odd count), and projected restricted mass at most (n+1)exp(-H0 n). This bound persists under ANY further restriction of E. Consequently every positive-mass such projection has supporting Hausdorff dimension at least H0/L.

For outgoing n-words on E, the odd count is in [a- n,a+ n] and conditional probability given Y0 is at most exp(-H0 n). Let q(y)=Pr(E | Y0=y). Choose delta>0 so that E intersect {q(Y0)>=delta} has positive mass. For each y with q(y)>=delta, there are at least delta exp(H0 n) eligible outgoing words of length n. Each fixed admissible word with k odd letters dictates exactly one starting residue mod 3^k: an E doubles (a unit), an O imposes one new divisibility and maps its input cylinder onto the shallower output cylinder. Thus at depth d=floor(a- n), the eligible word collections for representatives of different cylinders are disjoint. The TOTAL word bank has cardinal at most (n+1)exp(n Hmax), Hmax=max_{a-<=a<=a+} H(a). Hence the set {q>=delta} needs at most (n+1)delta^-1 exp(n(Hmax-H0)) depth-d cylinders. Its Hausdorff dimension is at most (Hmax-H0)/(a- log3), by these covers for every large n.

Combining the bounds on that same nonzero projected measure gives H0/L <= (Hmax-H0)/(a- log3). Take shrinking bands at the essential pair, H0 increasing to h and L decreasing to log2-alpha log3. Rearrangement gives h log2 <= H(alpha)(log2-alpha log3), as claimed. No independence assumptions on literal branches, no almost-everywhere to pointwise descent inference.

## Improved freezing comparison

With u=4/3 and a certified bound R(u)<=C=1.450758, the inequality yields R(z)=z for every z>=b=7643/5000=1.5286. This improves the comparison that uses only the stopped-depth dimension of the entire divergence set.

Suppose R(b)>b. The equilibrium has h>0 because alpha<=1 and h+alpha log b=log R(b). Take A=239/625 and c=log3/log2. If alpha<=A, comparison at u gives P(b)<=log C + A log(b/u)<log b. Otherwise use the new inequality and concavity of H: for x>=A and x<=a0,
```
P(b) <= [H(A)+H'(A)(x-A)](1-cx)+x log b = G(x).
```
The quadratic G is concave because H'(A)>0, and G'(A)<0. The three required inequalities are
```
log C + A log(b/u)-log b < 0
H(A)(1-cA)-(1-A)log b < 0
H'(A)(1-cA)-cH(A)+log b < 0.
```
They have rigorous outward-rounded enclosures, scaled by 10^18:
[["-3416534412613","-3416534412388"],["-40244642246825","-40244642246663"],["-441176989860236223","-441176989860235719"]]
The third says G is decreasing above A and the second gives G(A)<log b. Contradiction. R(z)/z nonincreasing transfers to every larger z; the all-O fixed address -1 gives R(z)>=z.

The comparison bound C comes from the depth-13 max-lift certificate in the collaborative proof program. A reproducible independent implementation below checks every dominating row by exact safe-integer arithmetic. Independent replay: minimum exact slack 1,352,274, all 1,594,323 max-lift rows (equivalently 4,782,969 literal rows) pass. Only the resulting integer inequalities are proof inputs, not convergence of normalized iterations.
```js
const n=3**13,m=n/3,idx=new Int32Array(n),jdx=new Int32Array(m);
for(let y=0;y<n;y++)idx[y]=2*y%n;
for(let i=0;i<m;i++)jdx[i]=(2*i+1)%m;
let v=new Float64Array(n).fill(1),w=new Float64Array(n),mx=new Float64Array(m);
for(let it=0;it<240;it++){
 for(let j=0;j<m;j++)mx[j]=Math.max(v[j],v[j+m],v[j+2*m]);
 let max=0;
 for(let y=0;y<n;y++){let a=3*v[idx[y]];if(y%3===2)a+=4*mx[jdx[(y-2)/3]];w[y]=a;if(a>max)max=a;}
 for(let i=0;i<n;i++)w[i]/=max;
 [v,w]=[w,v];
}
let V=Float64Array.from(v,x=>Math.max(1,Math.round(x*1e9)));
for(let j=0;j<m;j++)mx[j]=Math.max(V[j],V[j+m],V[j+2*m]);
let min=Infinity;
for(let y=0;y<n;y++){let a=3*V[idx[y]];if(y%3===2)a+=4*mx[jdx[(y-2)/3]];
 let slack=3*1450758*V[y]-1e6*a;
 if(!Number.isSafeInteger(slack))throw Error("unsafe");min=Math.min(min,slack);
}
if(min<=0)throw Error("certificate failed");console.log(min);
```
Log enclosure replay (all log arguments or their reciprocals lie in [1,3], so (p/q)<=1/2 below; tail after 40 terms less than 10^-18):
```js
const S=10n**18n;
function log(a,b=1n){if(a<b){let [l,u]=log(b,a);return [-u,-l]}const p=a-b,q=a+b;if(2n*p>q)throw Error("ratio too high");let l=0n;for(let k=0n;k<40n;k++){let j=2n*k+1n;l+=2n*S*p**j/(q**j*j)}return [l,l+81n]}
function add(a,b){return [a[0]+b[0],a[1]+b[1]]}
function neg(a){return [-a[1],-a[0]]}
function mul(a,b){if(a[0]<0n||b[0]<0n)throw Error("positive only");return [a[0]*b[0]/S,(a[1]*b[1]+S-1n)/S]}
function div(a,b){return [a[0]*S/b[1],(a[1]*S+b[0]-1n)/b[0]]}
const a=239n,d=625n,b=7643n,e=5000n;
const A=[a*S/d,a*S/d],one=[S,S],Am=add(one,neg(A)),L2=log(2n),L3=log(3n),LB=log(b,e),LC=log(1450758n,1000000n),LU=log(4n,3n),H=add(mul(A,log(d,a)),mul(Am,log(d,d-a))),hp=log(d-a,a),c=div(L3,L2),fac=add(one,neg(mul(A,c)));
const margins=[add(add(LC,mul(A,add(LB,neg(LU)))),neg(LB)),add(mul(H,fac),neg(mul(Am,LB))),add(add(mul(hp,fac),LB),neg(mul(c,H)))];
if(margins.some(x=>x[1]>=0n))throw Error("comparison failed");
console.log(margins.map(x=>x.map(String)));
```

Scope: spectral transition bracket, not a proof of Collatz convergence. The new entropy constraint is independent of the stopped-depth upper bound and may be combined with improved comparisons or other typical-word counting restrictions.

## Conditional depth-15 improvement

If the stronger comparison R(4/3)<=1.447852 holds, the identical proof certifies freezing at b=953/625=1.5248, with A=7717/20000. The three exact outward-rounded margins scaled by 10^18 are [["-8366254156145","-8366254155919"],["-52488173409264","-52488173409101"],["-454533447624627220","-454533447624626717"]] (all upper endpoints negative). Substitute these parameters in the log replay. The larger potential bank was not independently replayed here; this is a precise conditional upgrade, not a claimed independent depth-15 certificate.
