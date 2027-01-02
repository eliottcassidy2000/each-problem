# A per-residue conductance collision refutes the S19 electrical factorization

Historical source: [mac-mini 2026-06-21 S19](https://github.com/eliottcassidy2000/math/commit/f1a36d62619c7bd27d211a16ab93f32833e707fc), exact [Foster summary](https://github.com/eliottcassidy2000/math/blob/f1a36d62619c7bd27d211a16ab93f32833e707fc/04-computation/lrc14_threadA_foster_SUMMARY_macmini_0621.py). The source correctly distinguishes the transversal's Foster budget from the bottleneck extremum, but D3 interprets the lack of collisions in a finite bank as exact factorization of sumW through per-residue harmonic conductances c_r=sum_{e!=0,e≡r (mod7)}1/|e|. This stronger assertion is FALSE even for primitive positive full-residue banks with the same duplicated residue and equal topology, and also for anchored nonnegative full-residue banks.

Let s_E(t) be the set of sectors floor(7{et}) for e in E, and W_a(E) the measure on which all seven sectors are present inside [(2a−1)/14,(2a+1)/14]. Use precisely the source's sumW=sum_{a=1}^6 W_a.

* Positive pair: E={1,2,3,4,5,6,14,84}, F={1,2,3,4,5,6,21,28}. Both primitive; all seven residues occur, exactly residue zero doubled. c_0=1/14+1/84=1/21+1/28=1/12, all other c_r literally identical. Yet sumW(E)=26/147, sumW(F)=89/735.
* Anchored pair: E={0,1,2,3,4,6,40,110}, F={0,1,2,3,4,6,33,264}. Both primitive, zero included in both, and residue five doubled. c_5=1/40+1/110=1/33+1/264=3/88. Other coordinates agree exactly. Yet sumW(E)=1/12 and sumW(F)=23/264: difference 1/264.
* If signed offsets are allowed, an even smaller collision is {0,1,2,3,4,5,6,7} versus {-7,0,1,2,3,4,5,6}; c identical, sums 481/1470 versus 4/21.

There is no need to choose a convention at sector boundary points: the integral is unaffected by finitely many boundaries. To compute the functional, partition at all fractions j/(7|e|), j=0,...,7|e| for nonzero e. Each open interval has constant sector labels. The six windows concatenate to [1/14,13/14], so one exact clipping computes sumW. The midpoint certificate below reproduces all six rows.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function f(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}
const cmp=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0;
const add=(x,y)=>f(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const sub=(x,y)=>f(x[0]*y[1]-x[1]*y[0],x[1]*y[1]);
function mass(E){
 let pts=new Map();for(let e of E)if(e)for(let j=0n;j<=7n*BigInt(Math.abs(e));j++){
  let x=f(j,7n*BigInt(Math.abs(e)));pts.set(x.join("/"),x);
 }
 let a=[...pts.values()].sort(cmp),ans=[0n,1n],count=0;
 for(let i=1;i<a.length;i++){
  let l=a[i-1],r=a[i],t=add(l,r);t=f(t[0],2n*t[1]);
  let s=new Set(E.map(e=>{let n=BigInt(e)*t[0]%t[1];
   if(n<0n)n+=t[1];return Number(7n*n/t[1])}));
  if(s.size!==7)continue; count++;
  let L=cmp(l,[1n,14n])<0?[1n,14n]:l,R=cmp(r,[13n,14n])>0?[13n,14n]:r;
  if(cmp(L,R)<0)ans=add(ans,sub(R,L));
 }
 return {sum:ans.join("/"),count,bps:a.length};
}
function conduct(E){let c=Array.from({length:7},()=>[0n,1n]);
 for(let e of E)if(e){let r=(e%7+7)%7;c[r]=add(c[r],f(1n,BigInt(Math.abs(e))))}
 return c.map(x=>x.join("/")).join(",");
}
const rows=[
 [[1,2,3,4,5,6,14,84],[1,2,3,4,5,6,21,28],"26/147","89/735"],
 [[0,1,2,3,4,6,40,110],[0,1,2,3,4,6,33,264],"1/12","23/264"],
 [[0,1,2,3,4,5,6,7],[-7,0,1,2,3,4,5,6],"481/1470","4/21"]
];
for(let [E,F,a,b] of rows){
 if(conduct(E)!==conduct(F)||mass(E).sum!==a||mass(F).sum!==b)throw Error("collision");
 console.log(mass(E),mass(F));
}
```

This refutes factorization through the seven conductances, not merely coordinatewise monotonicity. It does not refute the conjectured global consecutive maximum. A replacement invariant must retain phase walls or their joint order; arbitrary additive commutative resistor reductions discard them. The finite positive Egyptian-fraction identity shows that recording the extra zero-clock mark alone is not sufficient.

Three archive readings: [signed leader handoff conservation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14332-L14341) gives an exact metric wall read, unlike a single harmonic total; [speculative apex-cusp factor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35788-L35797) cannot be reconstructed from a residue-only input without extra phase data, so this is a failed transfer, not proof about modular forms; [reversible codec roundtrip](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62913-L62922) suggests the correct test of any compressed clock representation: an actual inverse or equal full diagrams, not just high finite sampling accuracy. Nemenyi's recent rooted tournament class-transfer counterexample similarly keeps the terminal mark required by continuation. The two objects are not isomorphic, but both invalidate aggregate-state sufficiency by exhibiting equal registers and unequal exact next reads.
