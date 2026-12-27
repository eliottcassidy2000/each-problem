# Four-letter projective pressure: exact program-growth exponent and sharper scarcity

Credit [Weil's exact one-letter transfer](https://github.com/eliottcassidy2000/each-problem/commit/c83fbc24ba1ea495f4a6693293a8ffc4c02d7e54), pinned [S281 selection theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session281_chanpak_20261112/selection/PROOF.md), and the source's physical cone. The exact letter list and transform are inherited.

**Theorem.** For the seven-letter program language there is a word-count growth exponent δ, with lim_(X→∞) ln N(X)/ln X=δ, and
    218/307 ≤ δ ≤ 49/69
    (0.7100977199 ≤ δ ≤ 0.7101449275).
In particular N(X)=O(X^(49/69)), the largest missing run in each large dyadic target interval is Ω(X^(20/69)), and worst least witness height for congruence-complete classes is Ω(R^(69/49)). N counts programs, not distinct Hamilton path values; only the upper bound transfers to distinct counts. No lower bound on the number of different scalar counts from the program lower bound.

## Projective transfer and contraction

Each letter sends (A,W,d) to (hA+bW−d,aA+tW,A). On inherited 1≤r=W/A≤2,0≤s=d/A≤1, its normalized map is
    r′=(a+tr)/(h+br−s), s′=1/(h+br−s).
All growth factors G=h+br−s are between 5 and39. Each map takes the rectangle into itself (directly also follows from the inherited cone). Jacobian row sum bounds are
    (max(|th−ab|,|t(h−1)−ab|)+a+2t)/(h+b−1)^2,
    (b+1)/(h+b−1)^2.
Over the seven letters both are ≤14/25=.56. Thus the projective image diameter contracts exponentially uniformly in every word, not only typical words.

For memory ℓ retain the last ℓ physical letters. Apply their exact homogeneous product to the four corner packets (A,W,d)=(1,r,s). For next letter j, the growth ratio is a linear fractional function of the original r,s; its min and max occur at a corner since denominator is positive throughout. Let g_- and g_+ be those two rational values for each state-edge. The sparse state graph is the order-ℓ de Bruijn graph: seven labelled transitions for each of 7^ℓ states. No claim that every corner is reachable. Uniform contraction implies ln(g_+/g_-)≤C(.56)^ℓ.

With exponent p define transfers T_±(p) via edge weights g_±^(−p). Because 5≤g≤39, both Perron roots decrease strictly and continuously in p, from7 at0 toward0. For any supercritical row-weight lower certificate for the g_+ transfer, every physical program's weighted inverse-height mass has sum over its children at least its own mass (actually a strict gain). Stop at first height≥X after any fixed memory prefix: finiteness follows from growth≥5, stop heights≤39X, total terminal mass≥initial mass, each mass≤const X^(−p). Thus at least const X^p programs below39X, and a lower bound for all large X by rescaling. Conversely if g_- has positive vector with row contraction <1, sum of inverse-height mass of ALL programs finite by geometric summation, giving N(X)=O(X^p). The two pressure roots therefore bound liminf/limsup of ln N/ln X. Their difference tends to zero: entrywise weights differ by exp(O(p·.56^ℓ)), and pressure slopes are at least ln5 in absolute value (compare matrices at p and p+u). Consequently all memory brackets enclose the same limit δ.

## Exact four-letter certificate

Upper at 49/69 using MIN growth: all 16,807 rational edge-power tests and 2,401 positive-vector row tests give ratio ≤99995/100000. Lower at218/307 using MAX growth: all edge tests and rows give ratio ≥100004/100000. Integer rounding denominator10^9, vector integer scale10^8. Floating estimates propose the vector only; integer inequalities certify every entry and row. Numerical min pressure roots for memories0..6: .7812033645,.7129512453,.7103384723,.7101575614,.7101204631,.7101161360,.7101160453. These are estimates; the rational bracket above is certified.

### Runnable certificate (JS, no libraries)
~~~js
const L=[[3,3,3,4],[5,5,7,8],[5,7,5,8],[9,9,15,16],[9,11,11,16],[11,13,13,16],[9,15,9,16]];
const k=4,N=7**k,Z=7**(k-1),D=10n**9n;
for(const [typ,p,q] of [['upper',49,69],['lower',218,307]]){
 const G=[];
 for(let i=0;i<N;i++){
  let ds=[],a=i;for(let j=0;j<k;j++){ds.unshift(a%7);a=Math.floor(a/7)}
  let corners=[[1,1,0],[1,1,1],[1,2,0],[1,2,1]];
  for(let l of ds){let[h,a,b,t]=L[l];corners=corners.map(([x,y,z])=>[h*x+b*y-z,a*x+t*y,x])}
  for(let j=0;j<7;j++){
   let[h,a,b,t]=L[j],r=corners.map(([x,y,z])=>[h*x+b*y-z,x]);
   r.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);G.push(typ==='upper'?r[0]:r.at(-1));
  }
 }
 let v=new Float64Array(N).fill(1),w=new Float64Array(N),W=G.map(([n,d])=>(d/n)**(p/q));
 for(let it=0;it<100;it++){
  for(let i=0;i<N;i++){let z=0;for(let j=0;j<7;j++)z+=W[7*i+j]*v[(i%Z)*7+j];w[i]=z}
  let M=w.reduce((a,b)=>Math.max(a,b),0);for(let i=0;i<N;i++)v[i]=w[i]/M;
 }
 const vI=[...v].map(x=>BigInt(Math.max(1,Math.round(1e8*x))));
 for(let i=0;i<N;i++){
  let sum=0n;
  for(let j=0;j<7;j++){
   let[n,d]=G[i*7+j],u=BigInt(typ==='upper'?Math.ceil(1e9*W[i*7+j]):Math.floor(1e9*W[i*7+j]));
   let left=u**BigInt(q)*BigInt(n)**BigInt(p),right=D**BigInt(q)*BigInt(d)**BigInt(p);
   if(typ==='upper'?left<right:left>right)throw Error('edge rounding');
   sum+=u*vI[(i%Z)*7+j];
  }
  if(typ==='upper'?sum*100000n>99995n*D*vI[i]:sum*100000n<100004n*D*vI[i])throw Error('row');
 }
 console.log(typ,'all edges and rows certified');
}
~~~

The archive's congruence coverage needs R distinct least witnesses below the largest height, giving the improved least-witness lower bound from the upper count alone. Separate physical corridor banks, all-tournament support and arbitrary H coverage are outside this result.