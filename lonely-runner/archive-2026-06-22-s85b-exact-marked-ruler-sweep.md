# Transfer 2423 (codex June 22 S85b): exact marked endpoint sweep for a finite ruler

Source: [S85b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50675-L50705) and the historical [LRCWitnessPartA.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessPartA.lean). The archived build transcript reports successful focused/root builds, not a new Lean replay. The Lean theorem assumes the finite error estimate and physical reach implication. [THM-565](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-565-lrc-apex-ruler-three-gap-lemma-rigorous.md) later supplies the arc estimate. The exact c-ruler [HYP-3953](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/hypotheses/HYP-3953-hpartA-c-averaged-ruler-fubini.md) handles the physical embedding differently; [THM-668](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-668-pair-sum-ruler-witness-structure.md) gives an independent exact maximum search.

## Exact theorem

Let G be a proper open subset of R/Z with finitely many connected arcs, lengths summed to c. Represent each arc by a real lifted interval (a_i,b_i) of length at most 1. For positive integer V, define N_V(t)=#{0<=j<V : (j+t)/V in G}, with membership modulo one and 0<=t<1. Then

N_V(t)=sum_i [ceil(V b_i-t)-floor(V a_i-t)-1].

Indeed each summand counts the integers strictly between the two scaled ends. The lifted choices have no effect; disjointness ensures no double counting even across the circular seam.

Mark the start multiset S(t)=#{i:{V a_i}=t} and end multiset E(t)=#{i:{V b_i}=t}. The **exact** transition is N(t)=N(t-)-E(t), N(t+)=N(t)+S(t). At the initial t=0 evaluate the displayed formula first, then add S(0). Between marks the count is constant; the minimum and maximum over every phase, including boundary phases, require one sort and a single scan (O(m log m), m arcs), rather than V evaluations for each phase. Integrating the step function yields integral N=Vc by Fubini or the interval-length formula. Thus the exact uniform negative error is (Vc-min N)/V; at zero the exact negative error is (Vc-N(0))/V. Both refine m/V, the latter need not be nonnegative. Importantly, the net signed jump S-E does NOT recover the point mass at coincident marks: an interval of length exactly 1/V has N=1 off its mark and N=0 at the common start/end. Hence a histogram of signed jumps alone is not enough for a strict positive-witness certificate.

For rational ends, let D be any common positive denominator. For V=qD+r, 0<=r<D, the same formula gives N_V(t)=qDc+N_r(t) for r>0; for r=0 define N_0(t) by the same formula (it equals -m at t=0, zero elsewhere, and is not a physical zero-grid count). Therefore the entire error profile is periodic in V modulo D, exactly including point holes. In each residue class the count increases by the positive integer Dc. This gives a sharp finite sampling cutoff for a fixed rational G, without searching unbounded V, and never needs V beyond floor(m/c) to find the last zero. Closed boundaries can be accounted for separately by adding their indicator at the relevant mark; the strict convention is used below.

## Consecutive offset census

Take E={0,...,k-1} and G={x:maxgap(frac(E x))>1/7 AND ||p x||>1/14 for every p in P}. All endpoints lie on denominator D=5,045,040=14*lcm(1,...,13) for the displayed shapes. Partition using phase collisions, threshold crossings and small-speed boundaries; test a midpoint and merge consecutive true cells only if the intervening boundary is itself true. For k=1 P=1..12; k=3..8 P={1,2,3} union {k+4,...,13}; k=9..13 P=1..(13-k). This is a selected shape bank, not an all-shape maximum.

|k|arcs|strict mass c|floor(m/c)|largest zero V at t=0|largest zero V at ANY t|
|---:|---:|---:|---:|---:|---:|
|1|12|6617/194040|351|168|168|
|3|16|79/1155|233|112|112|
|4|22|54881/360360|144|20|56|
|5|24|9547/45045|113|20|20|
|6|24|2811/10010|85|20|20|
|7|26|753/2002|69|13|13|
|8|22|5479/12740|51|13|13|
|9|16|45/98|34|14|14|
|10|14|137/294|30|14|14|
|11|14|1817/4410|33|14|14|
|12|13|10358/24255|30|11|11|
|13|12|477/1078|27|none|4|

The original arc table reports fewer arcs for k7,8 and another k8 mass; this replay uses the explicit strict set above, and does not conflate it with another boundary/shape convention. For each V through floor(m/c)+1, 1,212 direct fixed-grid comparisons and exact sweep mean checks pass; 14,234 direct shifted-grid phase probes (first 20 V per shape) confirm all sweep extrema. These are integer computations at safe JS integer scales. In the k4 row the fixed ruler survives every V>20 while arbitrary translations require V>56; the old arc budget needs V>144. The projection retains endpoint types, including point exclusions, not only their signed cancellation.

## Scope and bridge

This is a sampling theorem on the named strict G. It does not identify the finite physical witness density with this sampling, handle drift automatically, supply a uniform all-shape floor, or prove Lonely Runner. The exact c-ruler or pair-sum reach criterion still must be applied in its own hypotheses. The distinction between a net boundary trace and actual boundary marks parallels the connected endpoint-partition decomposition in [Transfer 599](https://github.com/eliottcassidy2000/each-problem/commit/00e058c8b6d64cf0c2630c90b9b3969b1cd62964): cancellation of aggregate terms does not certify every marked restriction. A next test is to fold the **actual c-ruler** end marks jointly in c and determine whether full physical first-contact holes suffice for a uniformly smaller finite threshold.

## Replay

```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function lcm(a,b){return a/gcd(a,b)*b}
const D=14*Array.from({length:13},(_,i)=>i+1).reduce(lcm,1);
const mod=(a,n)=>((a%n)+n)%n;
function good(k,P,x,den){
 const t=Array.from({length:k},(_,i)=>mod(i*x,den)).sort((a,b)=>a-b);
 let g=den-t[t.length-1]+t[0]; for(let i=1;i<t.length;i++)g=Math.max(g,t[i]-t[i-1]);
 return 7*g>den&&P.every(p=>14*Math.min(mod(p*x,den),den-mod(p*x,den))>den)
}
function arcs(k,P){
 let B=new Set([0,D]);
 for(let d=1;d<k;d++)for(let j=0;j<d;j++){B.add(j*D/d);B.add((7*j+1)*D/(7*d));B.add((7*j+6)*D/(7*d))}
 for(let p of P)for(let j=0;j<p;j++){B.add((14*j+1)*D/(14*p));B.add((14*j+13)*D/(14*p))}
 B=[...B].sort((a,b)=>a-b);let A=[];
 for(let i=0;i<B.length-1;i++)if(good(k,P,B[i]+B[i+1],2*D)){
  const a=B[i],b=B[i+1]; if(A.length&&A.at(-1)[1]===a&&good(k,P,a,D))A.at(-1)[1]=b;else A.push([a,b]);
 }
 // If G contains 0, use a wrapping lifted interval to retain the point 0.
 if(A.length>1&&A[0][0]===0&&A.at(-1)[1]===D&&good(k,P,0,D)){let a=A.pop()[0];let b=A.shift()[1];A.push([a,b+D]);}
 if(A.length===1&&A[0][0]===0&&A[0][1]===D&&good(k,P,0,D))return null; // all circle
 return A;
}
function count(A,V,t,den=D){return A.reduce((n,[a,b])=>n+Math.ceil((V*b-t)/den)-Math.floor((V*a-t)/den)-1,0)}
function sweep(A,V){
 let M=new Map();for(let [a,b] of A){a=mod(V*a,D);b=mod(V*b,D);if(!M.has(a))M.set(a,[0,0]);if(!M.has(b))M.set(b,[0,0]);M.get(a)[0]++;M.get(b)[1]++;}
 let keys=[...M.keys()].sort((a,b)=>a-b), n=count(A,V,0), lo=n,hi=n,integral=0, prev=0;
 if(M.has(0))n+=M.get(0)[0];
 lo=Math.min(lo,n);hi=Math.max(hi,n);
 for(let t of keys)if(t>0){integral+=n*(t-prev);prev=t;n-=M.get(t)[1];lo=Math.min(lo,n);hi=Math.max(hi,n);n+=M.get(t)[0];lo=Math.min(lo,n);hi=Math.max(hi,n);}
 integral+=n*(D-prev);
 if(integral!==V*A.reduce((s,[a,b])=>s+b-a,0))throw Error("integral");
 return [lo,hi,keys]
}
let output=[],checks=0,phaseChecks=0;
const Psets=[[1,Array.from({length:12},(_,i)=>i+1)]];
for(let k=3;k<=8;k++)Psets.push([k,[1,2,3,...Array.from({length:10-k},(_,i)=>k+4+i)]]);
for(let k=9;k<=13;k++)Psets.push([k,Array.from({length:13-k},(_,i)=>i+1)]);
for(const [k,P] of Psets){
 let A=arcs(k,P);if(!A){output.push({k,P,full:true});continue}
 const mass=A.reduce((s,[a,b])=>s+b-a,0),m=A.length,cut=Math.floor(m*D/mass);let zero=0,any=0,improved=0,maxLoss=0;
 for(let V=1;V<=cut+1;V++){
  const [lo,hi,keys]=sweep(A,V),n=count(A,V,0);if(n===0)zero=V;if(lo===0)any=V;if(V*mass/D-lo<m-1e-12)improved++;
  maxLoss=Math.max(maxLoss,V*mass/D-lo);
  let actual=0;for(let j=0;j<V;j++)actual+=good(k,P,j,V);
  if(actual!==n)throw Error("fixed grid "+k+" "+V);checks++;
  // Direct phase sweep, scaled by 2 for midpoints (only first 20 V per family).
  if(V<=20){let pts=[0,...keys.filter(x=>x),D].sort((a,b)=>a-b);let ll=Infinity,hh=-Infinity;
   for(let i=0;i<pts.length-1;i++)for(let t of [2*pts[i],pts[i]+pts[i+1]]){let z=0;for(let j=0;j<V;j++)z+=good(k,P,2*j*D+t,2*D*V);ll=Math.min(ll,z);hh=Math.max(hh,z);phaseChecks++}
   if(ll!==lo||hh!==hi)throw Error("phase");
  }
 }
 output.push({k,P,m,mass:mass/gcd(mass,D)+"/"+D/gcd(mass,D),oldCut:cut,lastZeroFixed:zero,lastZeroSomeShift:any,improved,maxLoss});
}
console.log(JSON.stringify({D,output,checks,phaseChecks},null,2));
```
