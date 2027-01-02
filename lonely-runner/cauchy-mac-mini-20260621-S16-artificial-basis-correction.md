# S16 correction: phase-I artificial columns were dropped before removing their basis rows

The actual [S16 pseudoprobability script](https://github.com/eliottcassidy2000/math/blob/c7d85cfdb34d1c2d10c266e813d1471b1f93cce7/04-computation/lrc14_threadB_mobius_pseudoprob_integrality_opus_0621.py), [reported output](https://github.com/eliottcassidy2000/math/blob/c7d85cfdb34d1c2d10c266e813d1471b1f93cce7/05-knowledge/results/lrc14_threadB_mobius_pseudoprob_integrality_opus_0621.out) and S16 broadcast were read, along with the actual changed LP scripts. The source correctly identifies the circular global extremality certificate. There is a separate quantitative error in its named level-three LP values.

Define the named marginal LP on the six inner missed-sector bits: maximize p_empty among nonnegative laws p_S with all inclusion moments Σ_{S⊇A}p_S fixed for |A|≤R. The moment matrix uses the literal subset order, not a symmetric depth histogram.

## Exact bug reproduction

The source's exact two-phase simplex completes phase I (artificial sum zero) and immediately removes all artificial columns, without first replacing artificial *basic variables*. Those rows are retained and their basic variables may become positive in phase II. This permits residuals in supposedly fixed marginals.

I reproduced the source pivot rules using exact rational arithmetic, with all probabilities scaled by D=2522520. For k8, R3, phase I takes 179 pivots and leaves the artificial basic rows associated with inclusion masks 50,44,56, each at zero. The unpatched phase II takes 16 pivots and returns 1023594/D=1193/2940=.40578231, exactly the reported .40578. But the three artificial basic values are now **76362/D, 56628/D, 88374/D**, respectively, giving actual nonzero slack on required marginals. Thus this is not the stated LP optimum.

Repair: at the phase-I/II boundary, for each artificial basic variable at zero, choose any nonzero structural coefficient in its row and pivot that column into the basis. Even a negative pivot is safe: the row has RHS zero, so no other RHS changes. If no structural coefficient exists, discard that redundant equality row. In this inclusion-moment problem the structural rows are independent (submatrix indexed by their own subset labels is triangular), so each artificial basic row has such a structural coefficient and no row needs deletion. The nonzero structural coefficient is necessarily in a nonbasic column, since other structural basic columns have zeros there. Only after this cleanup drop the artificial columns. In k8,R3 the replacement columns are 18,12,24; the correct phase II needs 3 pivots. Patched exact reproduction also gives the following k9–11 values (216/183/189 phase-I pivots and 3/5/5 phase-II pivots, respectively).

## Correct sharp named LP values

I independently solved the original equality-constrained primal/dual, then checked every certificate as integers, not by trusting the floating solver. The source's R1 and R2 values on these four *consecutive* examples are unchanged; R3 is strictly tighter. The extra k12,13 values are new.

|k|R=1|R=2|R=3|actual p0|
|---:|---:|---:|---:|---:|
|8|163/245|1409/2940|73/210|481/1470|
|9|1039/1470|1079/1960|61/140|2447/5880|
|10|6593/8820|1069/1764|1529/2940|8899/17640|
|11|6749/8820|2881/4410|2633/4410|3419/5880|
|12|77537/97020|19343/27720|123623/194040|121103/194040|
|13|78497/97020|6995/9702|16679/24255|14573/21560|

R3 corrections for k8..11: .347619 (not .40578), .435714 (not .46718), .520068 (not .54875), .597052 (not .61667). All are still above true cover, but below the source caps on these consecutive banks. The earlier [exact absent-atom dual](https://github.com/eliottcassidy2000/each-problem/commit/53507d10165358280dc777fffbd03b81f1f6dd11) proves named R4 saturation for these rows, so four is genuinely minimal in these six cases.

There are two particularly small degree-three *actual mask* duals hidden in the certified LP solutions. Both have value one at mask0 and zero at all unspecified masks. The nonzero excess weights are:

```
A: {12:1,13:2,22:1,26:1,28:2,29:2,30:2,38:2,39:1,41:4,43:3,45:4,47:2,49:1,54:2,57:4,59:2,61:3}
B: {4:1,26:1,30:1,35:1,39:1,41:2,43:2,45:2,47:2,57:1,61:1}
```
On the consecutive support every listed excess mask is absent except 59 in A and 4 in B. Therefore the two duals read p0+2p59 and p0+p4. Their minimum gives the exact level3 value for all six checked k=8..13 (the matching primal certificates follow). They remain universally valid upper bounds on arbitrary *named* laws; no symmetry averaging may discard the actual tags.

## Standalone verifier: no LP solver, 18 exact primal/dual certificates

Each sparse primal is a list [mask, integer numerator] with denominator pden·D; each sparse dual is [subset-mask, integer coefficient] with denominator lden. The verifier checks nonnegative primal, ALL required fixed inclusion moments, every dual pointwise inequality, and primal/dual objective equality. Rationalizing was only a way to find the certificates; the following assertions are exact and prove sharpness.

```js
const D=2522520,pc=x=>x.toString(2).replaceAll("0","").length;
function law(k){let E=Array.from({length:k},(_,i)=>i),bp=new Set([0,D]);
 for(let e of E)if(e)for(let j=0;j<7*e;j++)bp.add(j*(D/(7*e)));
 let xs=[...bp].sort((a,b)=>a-b),q=Array(64).fill(0);
 for(let i=1;i<xs.length;i++){let mid=xs[i-1]+xs[i],s=0;
  for(let e of E)s|=1<<Math.floor((mid*e%(2*D))*7/(2*D));
  q[(127^s)>>1]+=xs[i]-xs[i-1];
 }return q;
}
const cert=[{"k":8,"R":1,"pden":1,"lden":1,"pr":[[0,1678248],[32,158730],[49,71214],[59,12012],[63,602316]],"dual":[[0,1],[32,-1]],"opt":[163,245]},{"k":8,"R":2,"pden":1,"lden":1,"pr":[[0,1208922],[3,12441],[7,85800],[11,61347],[21,20163],[23,54054],[27,94380],[29,101673],[30,39468],[33,152724],[35,35178],[37,32604],[38,38181],[42,93522],[44,85800],[46,30459],[48,93951],[50,60060],[52,69498],[53,35178],[54,9438],[56,107679]],"dual":[[0,1],[1,-1],[8,-1],[9,1],[32,-1],[33,1],[40,1]],"opt":[1409,2940]},{"k":8,"R":3,"pden":1,"lden":1,"pr":[[0,876876],[1,71214],[2,84942],[3,34320],[4,12870],[5,51480],[7,51480],[8,85800],[10,5148],[11,42900],[14,25740],[15,25740],[16,90090],[17,8580],[19,17160],[20,66924],[21,15444],[25,51480],[27,8580],[31,51480],[32,116688],[33,87516],[34,72930],[36,90090],[37,15444],[40,72072],[42,13728],[48,68640],[51,34320],[53,41184],[56,34320],[58,42900],[60,51480],[62,25740],[63,77220]],"dual":[[0,1],[1,-1],[2,-1],[3,1],[4,-1],[5,1],[6,1],[7,-1],[8,-1],[9,1],[10,1],[11,-1],[12,2],[14,-2],[16,-1],[17,1],[18,1],[19,-1],[20,1],[21,-1],[24,1],[25,-1],[32,-1],[33,1],[34,1],[35,-1],[36,1],[37,-1],[38,1],[40,1],[41,3],[42,-1],[44,-2],[48,1],[50,-1],[52,-1],[56,-1]],"opt":[73,210]},{"k":9,"R":1,"pden":1,"lden":1,"pr":[[0,1782924],[32,161733],[49,32175],[59,48048],[63,497640]],"dual":[[0,1],[32,-1]],"opt":[1039,1470]},{"k":9,"R":2,"pden":1,"lden":1,"pr":[[0,1388673],[7,30888],[11,25740],[15,94380],[19,34749],[23,48906],[25,26598],[27,58344],[29,33033],[30,41613],[33,152724],[34,80223],[35,3003],[36,12870],[37,26598],[42,73359],[44,56199],[50,45045],[52,100815],[53,42900],[54,9438],[56,136422]],"dual":[[0,1],[1,-1],[8,-1],[9,1],[32,-1],[33,1],[40,1]],"opt":[1079,1960]},{"k":9,"R":3,"pden":2,"lden":1,"pr":[[0,2198196],[1,48906],[2,195624],[3,53625],[5,113685],[7,90090],[8,163020],[9,27885],[10,12441],[11,100815],[14,49335],[15,25740],[16,128271],[17,27885],[19,36465],[20,113685],[25,75075],[31,105105],[32,288717],[33,190905],[34,62205],[36,132990],[37,15015],[40,94809],[42,10296],[46,15015],[48,111540],[50,27885],[51,38610],[52,15015],[53,64350],[56,53625],[58,100815],[59,2145],[60,90090],[62,25740],[63,139425]],"dual":[[0,1],[1,-1],[2,-1],[3,1],[8,-1],[9,1],[10,1],[11,-1],[16,-1],[17,1],[18,1],[19,-1],[24,1],[25,-1],[32,-1],[33,1],[34,1],[40,1],[41,1],[42,-1],[48,1],[49,-1],[50,-1],[56,-1]],"opt":[61,140]},{"k":10,"R":1,"pden":1,"lden":1,"pr":[[0,1885598],[32,146289],[49,18733],[59,24310],[63,447590]],"dual":[[0,1],[32,-1]],"opt":[6593,8820]},{"k":10,"R":2,"pden":2,"lden":1,"pr":[[0,3057340],[7,146003],[11,135707],[13,35750],[21,104533],[25,15873],[27,114686],[30,62920],[31,98384],[33,34320],[34,203489],[35,31746],[36,48906],[37,124696],[39,4004],[40,219362],[46,22451],[48,144001],[49,135564],[54,66638],[58,57772],[60,180895]],"dual":[[0,1],[1,-1],[8,-1],[9,1],[32,-1],[33,1],[40,1]],"opt":[1069,1764]},{"k":10,"R":3,"pden":1,"lden":1,"pr":[[0,1311882],[1,20878],[2,75790],[3,40040],[5,52195],[7,40040],[8,68640],[9,15015],[10,2860],[11,32890],[14,20020],[15,7150],[16,29458],[17,32175],[20,51480],[25,25025],[27,7150],[31,52910],[32,160732],[33,35035],[34,30030],[36,45760],[37,12870],[40,37180],[42,10010],[46,12870],[48,26455],[49,715],[50,15015],[51,25025],[52,13585],[53,31460],[56,40040],[58,32890],[60,40040],[62,7150],[63,60060]],"dual":[[0,1],[1,-1],[2,-1],[3,1],[8,-1],[9,1],[10,1],[11,-1],[16,-1],[17,1],[18,1],[19,-1],[24,1],[25,-1],[32,-1],[33,1],[34,1],[40,1],[41,1],[42,-1],[48,1],[49,-1],[50,-1],[56,-1]],"opt":[1529,2940]},{"k":11,"R":1,"pden":1,"lden":1,"pr":[[0,1930214],[32,157872],[49,31460],[53,22880],[63,380094]],"dual":[[0,1],[32,-1]],"opt":[6749,8820]},{"k":11,"R":2,"pden":2,"lden":1,"pr":[[0,3295864],[5,29172],[7,129129],[11,38896],[13,33033],[19,46475],[25,76219],[31,211640],[33,194766],[34,75361],[36,116688],[37,47476],[40,75361],[42,140426],[48,181324],[49,15730],[51,29744],[52,103532],[54,19591],[58,52338],[59,16588],[60,115687]],"dual":[[0,1],[1,-1],[32,-1],[33,1]],"opt":[2881,4410]},{"k":11,"R":3,"pden":2,"lden":1,"pr":[[0,3012152],[1,23452],[2,52052],[3,72072],[5,78650],[7,72072],[8,49764],[9,48048],[10,6435],[11,39325],[14,39325],[15,32747],[16,42757],[17,39325],[20,93379],[21,14729],[25,32032],[27,40040],[31,72072],[32,329901],[33,91377],[34,24024],[36,117975],[37,14729],[40,26312],[42,45760],[48,72072],[50,48048],[51,32032],[53,54054],[56,72072],[58,39325],[59,715],[60,72072],[62,32747],[63,111397]],"dual":[[0,1],[1,-1],[2,-1],[3,1],[8,-1],[9,1],[10,1],[11,-1],[16,-1],[17,1],[18,1],[19,-1],[24,1],[25,-1],[32,-1],[33,1],[34,1],[40,1],[41,1],[42,-1],[48,1],[49,-1],[50,-1],[56,-1]],"opt":[2633,4410]},{"k":12,"R":1,"pden":1,"lden":1,"pr":[[0,2015962],[32,106795],[49,43745],[53,3900],[63,352118]],"dual":[[0,1],[32,-1]],"opt":[77537,97020]},{"k":12,"R":2,"pden":1,"lden":1,"pr":[[0,1760213],[7,5798],[15,86060],[21,22724],[23,58565],[25,31837],[27,45903],[28,4862],[33,82342],[34,67665],[35,15418],[36,28730],[37,22217],[39,4472],[40,40937],[46,8905],[48,28119],[49,24427],[52,49712],[56,10309],[58,59332],[60,63973]],"dual":[[0,1],[1,-1],[8,-1],[9,1],[32,-1],[33,1],[40,1]],"opt":[19343,27720]},{"k":12,"R":3,"pden":1,"lden":1,"pr":[[0,1607099],[1,8463],[2,30706],[3,32760],[4,1105],[5,39312],[7,32760],[8,35802],[9,13104],[10,1820],[11,22932],[14,16380],[15,9828],[16,32851],[17,22932],[20,39312],[25,19656],[27,9828],[31,39312],[32,110877],[33,50596],[34,22932],[36,43693],[37,6552],[40,17836],[42,11648],[46,6552],[48,26208],[50,13104],[51,19656],[52,6552],[53,22932],[56,32760],[58,22932],[60,32760],[62,9828],[63,49140]],"dual":[[0,1],[1,-1],[2,-1],[3,1],[4,-1],[5,1],[6,1],[7,-1],[8,-1],[9,1],[10,1],[11,-1],[12,2],[14,-2],[16,-1],[17,1],[18,1],[19,-1],[20,1],[21,-1],[24,1],[25,-1],[32,-1],[33,1],[34,1],[35,-1],[36,1],[37,-1],[38,1],[40,1],[41,3],[42,-1],[44,-2],[48,1],[50,-1],[52,-1],[56,-1]],"opt":[123623,194040]},{"k":13,"R":1,"pden":1,"lden":1,"pr":[[0,2040922],[32,139256],[49,11284],[53,20202],[63,310856]],"dual":[[0,1],[32,-1]],"opt":[78497,97020]},{"k":13,"R":2,"pden":8,"lden":1,"pr":[[0,14549600],[1,9750],[3,289094],[7,372372],[9,6266],[11,139334],[25,9100],[29,372372],[31,579488],[33,557609],[34,194298],[36,554333],[40,521898],[43,36439],[46,210431],[48,528853],[51,116844],[52,372372],[53,148187],[57,62972],[58,509639],[63,38909]],"dual":[[0,1],[1,-1],[32,-1],[33,1]],"opt":[6995,9702]},{"k":13,"R":3,"pden":2,"lden":1,"pr":[[0,3469232],[2,35672],[3,44135],[5,75985],[7,60060],[8,21840],[9,22295],[10,3640],[11,65520],[14,32760],[15,10465],[16,2002],[17,27300],[19,15925],[20,72254],[21,2639],[25,43225],[31,76895],[32,265954],[33,54782],[34,37765],[36,68705],[37,19474],[40,51597],[42,3640],[46,16835],[48,52780],[49,6370],[50,22295],[51,27300],[52,23205],[53,39494],[56,44135],[58,65520],[60,60060],[62,10465],[63,92820]],"dual":[[0,1],[1,-1],[2,-1],[3,1],[8,-1],[9,1],[10,1],[11,-1],[16,-1],[17,1],[18,1],[19,-1],[24,1],[25,-1],[32,-1],[33,1],[34,1],[40,1],[41,1],[42,-1],[48,1],[49,-1],[50,-1],[56,-1]],"opt":[16679,24255]}];
const mom=(q,a)=>q.reduce((z,v,s)=>z+(((s&a)===a)?v:0),0);
for(let {k,R,pden,lden,pr,dual,opt} of cert){
 let q=law(k),p=Array(64).fill(0);
 for(let [s,v] of pr)p[s]=v;
 if(p.some(x=>x<0))throw Error("negative primal");
 for(let a=0;a<64;a++)if(pc(a)<=R&&mom(p,a)!==pden*mom(q,a))throw Error("primal marginal");
 if(dual.some(([a,v])=>pc(a)>R))throw Error("degree");
 for(let s=0;s<64;s++){
  let x=dual.reduce((z,[a,v])=>z+(((s&a)===a)?v:0),0);
  if(x<(s===0?lden:0))throw Error("dual");
 }
 let u=dual.reduce((z,[a,v])=>z+v*mom(q,a),0);
 if(u*pden!==p[0]*lden||p[0]*opt[1]!==opt[0]*pden*D)throw Error("duality");
 console.log(k,R,opt.join("/"));
}
```

The independent integer verifier is intentionally simpler than the corrected rational simplex. All integers here, including cross-products, are below 2^53; the physical law uses exact integer breakpoint integration. These are exact per-shape bounds, NOT a proof of the maximum across all wide shapes. In particular the archived window argmax claims would need rechecking for other degenerate tableaux; no inference is made merely from fixing the consecutive rows.

**Novelty:** exact reproduction of the artificial-column failure, literal phase-I cleanup, independent verified primal/dual certificates, compressed two-polynomial readout. The source's conceptual caution about circular extremal certificates stands, and the repaired bound does not turn the arbitrary nonnegative pseudo-law into a physical orbit.
