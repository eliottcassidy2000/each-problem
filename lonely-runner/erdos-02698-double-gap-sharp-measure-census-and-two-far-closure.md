# KPS July 1 S6: sharp double-gap measure on a bounded and infinite-height family

[Archived source](https://github.com/eliottcassidy2000/math/commit/05d2defbbf5686db531e691257cecbe2764bc06f). The source sampled 9,974 cores (its prose says 11,989) and found C*={1,...,13} minus {6,10}, with safe measure 313/9702 at h=1/14. Its claim of the general infimum is not proved by a sample. The source's Cauchy–Schwarz reduction was corrected in transfers 414–415; exact core-dependent tails are the useful substitute. Here we certify the sharp minimum on two much larger, explicitly scoped families.

## Theorems

1. Among ALL 4,457,400 eleven-element subsets of [1,25], the minimum safe measure is exactly 313/9702, attained uniquely at C*. Every such core survives two arbitrary distinct far speeds >=183, at strict clearance >1/14.
2. Among ALL eleven-element subsets of the positive integers with at least nine elements in [1,13], the minimum safe measure is also 313/9702, uniquely at C*. The two other speeds have NO upper bound. By dilation invariance, the same holds on the union of common dilates of this family, with equality exactly on dilates of C*. This is not an unrestricted classification of measure-minimizers.

## I. Exact finite Boolean zeta transform

Let L=lcm(14,28,...,350)=374796021600. Sweep all scaled endpoints (14j+1)L/(14v),(14j+13)L/(14v) for 1<=v<=25 and 0<=j<v; between consecutive distinct endpoints the safe-speed mask is constant. Let f(M) count scaled length with exact mask M. Then F(C)=Σ_{M⊇C} f(M) is exactly L times its safe measure. A single Boolean superset zeta transform computes every F(C), without pair/triple independence.

To get component count simultaneously, whenever a boundary group takes old mask U to new mask V, increment count at V and decrement it at U∩V. The superset sum on C is 1 if C becomes safe at that boundary and zero otherwise. Thus its zeta transform K(C) counts starts of positive-length safe components. Endpoint-only contacts have measure zero and are deliberately not counted. The first and last cells are unsafe for every nonempty C.

Every count in the transform is a small integer, and every mass entry and comparison below is within 2^53, so binary64 integer storage is exact. Independent runs at max=23 and max=25 cover 1,352,078 and 4,457,400 cores, respectively. Per maximum speed exact minima:
- max 11: 1 cores; 10931/194040 at [1,2,3,4,5,6,7,8,9,10,11], unique.
- max 12: 11 cores; 907/17640 at [1,2,3,4,5,7,8,9,10,11,12], unique.
- max 13: 66 cores; 313/9702 at [1,2,3,4,5,7,8,9,11,12,13], unique.
- max 14: 286 cores; 138881/2522520 at [1,2,3,5,8,9,10,11,12,13,14], unique.
- max 15: 1001 cores; 12065/252252 at [1,2,3,5,7,8,9,11,12,13,15], unique.
- max 16: 3003 cores; 3293/77616 at [1,2,3,4,5,7,9,11,12,13,16], unique.
- max 17: 8008 cores; 433/11781 at [1,3,4,5,7,8,9,11,12,13,17], unique.
- max 18: 19448 cores; 11653/280280 at [1,2,3,4,5,7,8,10,11,13,18], unique.
- max 19: 43758 cores; 14669/399399 at [1,2,3,5,7,8,9,11,12,13,19], unique.
- max 20: 92378 cores; 3511/105105 at [1,2,3,5,7,8,9,11,12,13,20], unique.
- max 21: 184756 cores; 198659/4764760 at [1,6,7,8,9,10,11,13,17,19,21], unique.
- max 22: 352716 cores; 4765697/101846745 at [1,3,4,10,13,14,16,17,18,19,22], unique.
- max 23: 646646 cores; 17130233/493152660 at [1,3,4,7,10,11,13,16,17,18,23], unique.
- max 24: 1144066 cores; 3457639/98630532 at [1,3,4,7,10,11,13,17,18,23,24], unique.
- max 25: 1961256 cores; 205739/5325320 at [1,5,6,7,8,9,11,13,19,20,25], unique.

For two additional speeds W>=183, the sharp comb-discrepancy estimate from [S3](https://github.com/eliottcassidy2000/each-problem/commit/234f43f7470c91c0f54c39dad8b49fd9a4b2ea52) gives joint safe mass >=5μ/7−12K/(49W). Of the 4,457,400 cores, only 26 fail this sufficient inequality at W=183. Their literal maximum-width intervals each have individual cutoff <=100 (use K=1 and that component's length), so all 26 also survive at >=183. Thus the entire scoped family is closed, not merely the minimum-measure core. Endpoint count is not interchangeable with measure; the worst whole-set cutoff was 226 at {2,9,10,12,13,14,16,19,22,23,25}, K=30, μ=50345797/1102341240. The single-window bound is not uniformly strongest, and neither is the whole-set bound; the disjunction certifies all.

## II. Infinite extension by a rigorous cutoff recursion

For target τ=313/9702, let a core's current safe set have length μ=M/L and K components. For r further distinct speeds all >=W, union of their danger patterns has mass at most rμ/7+6rK/(49W). If δ=(1−r/7)μ−τ>0, then define
W_*=floor(6rK/(49δ))+1.
For W>=W_* the full tuple has measure strictly greater than τ. Otherwise the smallest additional speed is one of finitely many integers. Freeze it, intersect with its literal safe arcs, and recur with r−1 and strictly increasing next speed. The guard is checked positive at every nonterminal call; no assumed minimum on unseen cores.

For exactly 9 from [13], take each of its 715 nine-element cores and r=2, next speed >=14. Largest initial cutoff 102. The guard checks 20,476 first additions and 53,911 terminal second additions; largest child cutoff 114. No sample or finite-height extrapolation: all other branches were eliminated by the strict inequality. The finite leaf minimum is 733/21021 at {1,2,5,6,7,8,9,11,13,19,20}, greater than τ.
For exactly 10 from [13], all 286 cores have a positive guard (largest cutoff 91); check 2,811 terminal extensions. Minimum 40753/1261260 at {1,2,3,5,7,8,9,11,12,13,50}, also strictly greater than τ.
Exactly 11 from [13]: 78 cores, unique minimum C*. Strict cutoff on every omitted branch proves uniqueness in the infinite family. The dilation statement uses invariance of Haar measure under multiplication by a positive integer.

## III. Exact collar audit of the extremizer

Enumerate breakpoints a/q, 0<=a<=q, q∈{2v,v+w,|v−w|>0}; these contain every corner or crossing of the individual triangular waves. In the open gaps their lower envelope is affine. The C* chart has 213 candidate points, exact integral of min ||vt|| equal to 13721531/411863760 (about 0.0333157), and maximum 1/10 at 1/10,3/10,7/10,9/10; the archived right-Riemann approximation 0.03124 and sampled maximum 0.09983 were not exact. There are eight positive-width peaks above 1/14 (the four 1/10 peaks, paired 2/25 and 2/23 peaks), and six additional exact-threshold isolated peaks. The reverse-Markov bound remains vacuous. This gives the named collar coordinates needed for the [peer's Toeplitz energy](https://github.com/eliottcassidy2000/each-problem/commit/e0fbf8bc2ef2d2b2196be7d8b242a66b88409c35).

## Replay A (JavaScript, integer arrays)

```javascript
const m=25, N=1<<m,L=374796021600;
const ev=[];
for(let v=1;v<=m;v++)for(let j=0;j<v;j++){
 ev.push([(14*j+1)*(L/(14*v)),1<<(v-1)]);
 ev.push([(14*j+13)*(L/(14*v)),1<<(v-1)]);
}
ev.sort((a,b)=>a[0]-b[0]);
let f=new Float64Array(N),K=new Int16Array(N),mask=0,last=0;
for(let i=0;i<ev.length;){
 let x=ev[i][0],old=mask;
 f[mask]+=x-last;
 while(i<ev.length&&ev[i][0]===x)mask^=ev[i++][1];
 K[mask]++;K[mask&old]--;last=x;
}
f[mask]+=L-last;
for(let b=1;b<N;b*=2)for(let x=0;x<N;x+=2*b)for(let j=0;j<b;j++){
 f[x+j]+=f[x+j+b];K[x+j]+=K[x+j+b];
}
function pc(x){x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return (((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24);}
let count=0,min=L,ties=0,res=[];
for(let x=0;x<N;x++)if(pc(x)===11){
 count++;if(f[x]<min){min=f[x];ties=1}else if(f[x]===min)ties++;
 if(12*K[x]*L>=35*183*f[x])res.push(Array.from({length:m},(_,i)=>i+1).filter(v=>x&(1<<(v-1))));
}
if(count!==4457400||min*9702!==313*L||ties!==1||res.length!==26)throw Error("census");
function widest(C){
 let A=[[0,L]];
 for(let v of C){
  let B=Array.from({length:v},(_,j)=>[(14*j+1)*(L/(14*v)),(14*j+13)*(L/(14*v))]),R=[],i=0,j=0;
  while(i<A.length&&j<B.length){
   let a=Math.max(A[i][0],B[j][0]),b=Math.min(A[i][1],B[j][1]);if(a<b)R.push([a,b]);
   if(A[i][1]<B[j][1])i++;else j++;
  }A=R;
 }
 return Math.max(...A.map(([a,b])=>b-a));
}
if(Math.max(...res.map(C=>Math.floor(12*L/(35*widest(C)))+1))!==100)throw Error("tail");
```

## Replay B (Python with exact fractions)

```python
from itertools import combinations
from fractions import Fraction as F
def add(A,v):
    B=[(F(14*j+1,14*v),F(14*j+13,14*v)) for j in range(v)]
    R=[];i=j=0
    while i<len(A) and j<len(B):
        a=max(A[i][0],B[j][0]);b=min(A[i][1],B[j][1])
        if a<b:R.append((a,b))
        if A[i][1]<B[j][1]:i+=1
        else:j+=1
    return R
def core(C):
    A=[(F(0),F(1))]
    for v in C:A=add(A,v)
    return A
def mu(A):return sum(b-a for a,b in A)
T=F(313,9702)
def cut(A,r):
    delta=(1-F(r,7))*mu(A)-T
    assert delta>0
    return (F(6*r*len(A),49)/delta).__floor__()+1
counts=[0,0,0]
for C in combinations(range(1,14),9):
    A=core(C)
    for w in range(14,cut(A,2)):
        counts[0]+=1;B=add(A,w)
        for v in range(w+1,cut(B,1)):
            counts[1]+=1
            assert mu(add(B,v))>T
for C in combinations(range(1,14),10):
    A=core(C)
    for w in range(14,cut(A,1)):
        counts[2]+=1
        assert mu(add(A,w))>T
assert counts==[20476,53911,2811]
vals=[(mu(core(C)),C) for C in combinations(range(1,14),11)]
assert [C for m,C in vals if m<=T]==[(1,2,3,4,5,7,8,9,11,12,13)]
C=(1,2,3,4,5,7,8,9,11,12,13)
Q={2*v for v in C}|{v+w for v in C for w in C if v!=w}|{abs(v-w) for v in C for w in C if v!=w}
ts=sorted({F(a,q) for q in Q for a in range(q+1)})
def g(t):return min(min((v*t)%1,1-(v*t)%1) for v in C)
assert len(ts)==213 and max(map(g,ts))==F(1,10)
assert sum((b-a)*(g(a)+g(b))/2 for a,b in zip(ts,ts[1:]))==F(13721531,411863760)
```

Archive lenses: [weighted Boolean zeta and Nim mask](https://github.com/eliottcassidy2000/math/commit/59d8fc42c44347ac39d0a301d898ba6893970fef), [literal per-subset Möbius certificate](https://github.com/eliottcassidy2000/math/commit/3f2bf0c5df805cfb30c3b68e02b8bc10e567b78b), [bounded-diameter two-interval certificate](https://github.com/eliottcassidy2000/math/commit/7ac4bbaf22aaf2ea11189d42684f825d16c38278) (a different empty-arc observable, not the present clearance theorem). The concurrent [seven-core disconnected ratio cut](https://github.com/eliottcassidy2000/each-problem/blob/c850ce7cad26077483cdab050f922e89d2311783/research/lonely-seven-core-disconnected-ratio-cut-certificate.md) gives a different route to uniform core mass for seven speeds; here exact cell masks and cutoff recursion give sharp eleven-core mass on a larger but structured family.

Scope: no claim for eleven-core configurations with maximum >25 after primitive normalization and fewer than nine speeds in [13]; no unrestricted measure lower bound or LRC solution.
