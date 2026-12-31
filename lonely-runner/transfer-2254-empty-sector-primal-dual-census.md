# Transfer 2254 — Empty-sector first-moment extremality fails at every k=8..12; exact quartic primal and dual census

Source [kps June18 S8](https://github.com/eliottcassidy2000/math/commit/7e7c48cc4e0661e07592356ea70b60e4d1f8000c), HYP-2608: it reports no observed counterexamples to consecutive minimizing S1 and treats S1, the anchored EWLB and the quartic moment upper bound as equivalent extremal problems. [Transfer 2251](https://github.com/eliottcassidy2000/each-problem/commit/6d3017f2442603b355da5a779490c0a1e27e5de4) already refuted the anchored EWLB extremum at k12; [transfer 2252](https://github.com/eliottcassidy2000/each-problem/commit/a6309df6d62dddc0eedaa51f4d8a536697150047) gave a separate all-height slice. In this R packet we audit the different sector histogram and moment dual. Related later source [Ly decisive test](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/04-computation/lrc14_Ly_k12_decisive_kpswf7.py) uses primal vertex enumeration; we give a six-polynomial dual and one literal primal certificate.

Let E⊆{0,...,14}, 0∈E. Divide the circle into seven sectors [j/7,(j+1)/7). Sector zero is always hit. Let N be the number of empty sectors among j=1,...,6 and h_i=Pr(N=i), i=0,...,6. Set S1=E[N] and S7=h0. The quartic upper moment bound U4 is the supremum of p0 over probability vectors p with the same moments E[binom(N,t)] for t=0,...,4.

## Exact six-root dual, and a fixed explicit primal

LP duality gives U4=min E[g(N)] over deg g≤4, g(0)≥1, g(j)≥0 for j=1,...,6. Normalize g(0)=1 (scaling a feasible g down decreases its nonnegative objective). The resulting four-dimensional polyhedron is pointed, since a polynomial with 7 zero evaluations is identically zero. A finite attained LP optimum has a vertex. At a vertex four distinct positive integer sites are roots, by independent Vandermonde evaluations. The leading coefficient is positive, and the signs between consecutive roots alternate; nonnegativity at the integer sites then forces the roots to be two disjoint consecutive pairs. Conversely each such polynomial is feasible. Therefore

$$
 U4=\min_{1\le a<a+1<b<b+1\le6}
 E\left[\frac{(N-a)(N-a-1)(N-b)(N-b-1)}{a(a+1)b(b+1)}\right],
$$

exactly six alternatives, independent of the input.

For the root bank 1,2,4,5, a literal primal can be written directly. A distribution on nodes 0,1,2,4,5 matching the four moments must have
- p0=h0+h3/10+h6;
- p1=h1−h3/2−4h6;
- p2=h2+h3+5h6;
- p4=h4+h3/2−5h6;
- p5=h5−h3/10+4h6.

These are E[L_j(N)] for the degree-four Lagrange cardinal polynomials on the five retained nodes, so they sum to 1 and preserve all degree-four moments. The associated dual g is L_0. When p1,p4,p5 are nonnegative (p0,p2 already are), this pair proves exact U4=p0 without enumerating LP bases. If all five masses are positive, complementary slackness gives the unique normalized dual, since it must be tight at all five nodes.

## Complete 9,802-set census

For every anchored k-set in {0,...,14}, k=8,...,12, the above five primal masses are STRICTLY positive. Their minimum values over the entire bank are, respectively, 19/693, 41/1176, 147167/840840, 87/7007, 9083/215600. Thus the same root pattern is uniquely optimal everywhere in this bounded bank, not merely on APs. The least difference to the next-best dual is 87/35035, attained for E={0,1,2,3,4,5,8,11,13,14}.

| k | rows | minimum S1 | consecutive S1 | maximum U4 | maximum S7 |
|---:|---:|---:|---:|---:|---:|
|8|3432|9383/5880|393/245|2633/7350|481/1470|
|9|3003|2537/1960|4061/2940|3259/7350|2447/5880|
|10|2002|794/735|10523/8820|37/70|8899/17640|
|11|1001|5543/5880|2294/2205|26603/44100|3419/5880|
|12|364|3727/4410|91013/97020|29287/44100|11381/17640|

The unique S1 minimizers in this bank are:
- k8: {0,2,4,6,7,8,10,12};
- k9: previous plus 14;
- k10: previous plus 5;
- k11: previous plus 3;
- k12: previous plus 9.

In particular even k8 has an exact primitive counterexample to the consecutivity claim for S1, lower by 1/120. The same k8 non-AP minimizer has U4=16399/58800 and S7=188/735, both BELOW their consecutive values, so minimizing S1 is not equivalent to maximizing either of those quantities.

The U4 and S7 maxima have the same maximizing sets within this finite bank: k8 AP plus doubled AP, k9–11 consecutive, k12 {0,...,10,12}, with consecutive U4 at k12 only 624359/970200. The k12 S7 phenomenon was already noted in the source lineage; this is an independent audited exact table and direct primal explanation, not a claim of first discovery. Importantly, the distinct S1 objective fails at EVERY cardinality in the tested range even where the U4 extremizer survives. None of these minima or maxima is asserted global over unbounded spread; the counterexamples, however, decisively refute universal consecutive minimization of S1.

## Reproducible common-denominator replay (JavaScript)

The source's S1 convention (sum of six nonzero-sector empty masses) equals the first histogram moment here. A window event for speed e at j/7 begins or ends at k/(7e). Sweep all such endpoints, keeping the 6 occupation counters; the number of zero counters is precisely N. All widths are integer grid lengths with common denominator D0=7·lcm(1,...,14)=2522520. The six scaled dual weights have common denominator360; the five primal weights have denominator120. Thus the entire census uses exact integers. Independently audited by another agent using midpoint occupancy masks on the same common rational grid (448 cells) and independently proving the dual vertex enumeration.

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),F=(a,b)=>{let d=gcd(a,b);return [a/d,b/d]};
function hist(E){let D=7*E.filter(x=>x>0).reduce((a,b)=>a/gcd(a,b)*b,1);let ev=[];for(let v of E)if(v)for(let j=1;j<=6;j++)for(let k=0;k<v;k++)ev.push([(7*k+j)*D/(7*v),j-1,1],[(7*k+j+1)*D/(7*v),j-1,-1]);ev.sort((a,b)=>a[0]-b[0]);let c=Array(6).fill(0),bins=Array(7).fill(0),last=0;for(let i=0;i<ev.length;){let t=ev[i][0];bins[c.filter(v=>!v).length]+=t-last;while(i<ev.length&&ev[i][0]===t){let [_,j,d]=ev[i++];c[j]+=d;}last=t;}bins[c.filter(v=>!v).length]+=D-last;return {D,bins};}
function S1(E){const {D,bins}=hist(E);return F(bins.reduce((a,b,i)=>a+i*b,0),D)}
const D0=7*Array.from({length:14},(_,i)=>i+1).reduce((a,b)=>a/gcd(a,b)*b,1),ROOTS=[];
for(let a=1;a<=3;a++)for(let b=a+2;b<=5;b++){let R=[a,a+1,b,b+1],den=R.reduce((x,y)=>x*y,1);ROOTS.push({R,weights:Array.from({length:7},(_,i)=>360/den*R.reduce((z,h)=>z*(i-h),1))});}
function values(E){let {D,bins}=hist(E),B=bins.map(z=>z*D0/D),S1=B.reduce((a,b,i)=>a+i*b,0),S7=B[0],duals=ROOTS.map(({R,weights})=>({R,z:weights.reduce((a,b,i)=>a+b*B[i],0)})).sort((a,b)=>a.z-b.z);return {S1,S7,U4:duals[0].z,root:duals[0].R,gap:duals[1].z-duals[0].z};}
let report=[],gap=Infinity,unique=0;for(let k=8;k<=12;k++){let min1=Infinity,max7=-1,max4=-1,w1=[],w7=[],w4=[],n=0;function go(E,i){if(E.length===k){let v=values(E);n++;if(v.root.join()!=='1,2,4,5'||v.gap<=0)throw Error('dual');unique++;gap=Math.min(gap,v.gap);if(v.S1<min1){min1=v.S1;w1=[E]}else if(v.S1===min1)w1.push(E);if(v.S7>max7){max7=v.S7;w7=[E]}else if(v.S7===max7)w7.push(E);if(v.U4>max4){max4=v.U4;w4=[E]}else if(v.U4===max4)w4.push(E);return;}for(let j=i;j<=14-(k-E.length)+1;j++)go([...E,j],j+1);}go([0],1);let ap=values(Array.from({length:k},(_,i)=>i));report.push({k,n,S1:F(min1,D0),w1,S7:F(max7,D0),w7,U4:F(max4,D0*360),w4,ap:[F(ap.S1,D0),F(ap.S7,D0),F(ap.U4,D0*360)]});}

const nodes=[0,1,2,4,5],minima=nodes.map(()=>Infinity);
const basis=nodes.map(j=>Array.from({length:7},(_,i)=>120/nodes.filter(k=>k!==j).reduce((z,k)=>z*(j-k),1)*nodes.filter(k=>k!==j).reduce((z,k)=>z*(i-k),1)));
let pc=0;
for(let k=8;k<=12;k++){function go(E,i){if(E.length===k){
 let {D,bins}=hist(E),B=bins.map(z=>z*D0/D),p=basis.map(row=>row.reduce((s,c,i)=>s+c*B[i],0));
 if(p.some(x=>x<=0)||p.reduce((a,b)=>a+b,0)!==120*D0)throw Error('primal');
 for(let j=0;j<5;j++)minima[j]=Math.min(minima[j],p[j]);pc++;return;
}for(let j=i;j<=14-(k-E.length)+1;j++)go([...E,j],j+1);}go([0],1);}
if(unique!==9802||pc!==9802||JSON.stringify(F(gap,D0*360))!=='[87,35035]')throw Error('dual');
if(JSON.stringify(minima.map(x=>F(x,D0*120)))!=='[[19,693],[41,1176],[147167,840840],[87,7007],[9083,215600]]')throw Error('primal minima');
console.log(report);
```

The literal sector histogram retains more than an anchored-window marginal or S1; the same gap tests cannot stand in for one another without an actual theorem. Compare [uniform global ideal phase density](https://github.com/eliottcassidy2000/each-problem/commit/f6b7d2f7c6e11bb4cb8a4a8dc8d6df33994a5baf), which avoids those proposed global extrema. No sector-cap violation or unrestricted LRC proof is claimed.
