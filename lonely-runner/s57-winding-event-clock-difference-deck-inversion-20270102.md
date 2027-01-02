# S57: exact winding flip-clock inversion; timed unmarked counts still lose the LRC metric

Actual [S57 close](https://github.com/eliottcassidy2000/math/commit/072d9b1785a370a4a4db755a41eb9999752bd75b) suggests that the optimal winding tournament type encodes the runner metric. Prior [rooted winding chart inverse](https://github.com/eliottcassidy2000/each-problem/commit/69ee5ef2a689949336a1714876baa420c9d7c3db) identifies generic charts and their feasible apertures, and the [universal winding spectrum](https://github.com/eliottcassidy2000/each-problem/commit/89141cc56e8bc3390820d0b1dfdeb8490215b0e0) already refutes classification by a mere set of achievable types. Here we keep ALL rational event times and both types of crossing, but not edge identities: that considerably stronger observer has an exact inversion theorem and still does not determine the metric.

## 1. Every event is a clique reversal, not only a coincidence

Let distinct integer speeds s_0=0<s_1<...<s_k be given and set c_d=#{i<j:s_j-s_i=d}. Orient i to j when frac((s_i-s_j)t) is strictly between 0 and 1/2. Away from walls this is a tournament. At reduced time t=p/q (including 0/1) a pair flips across the wall iff q divides 2(s_j-s_i). It flips by coincidence iff q divides s_j-s_i; otherwise it flips at antipodality. Both flip types are essential (the old source mentioned only integer coincidences). Write C(q),A(q) for the two counts. Then exactly
```
C(q)=sum_{q|d} c_d;
A(q)=0                                      q odd
A(q)=sum_{q/2|d} c_d - sum_{q|d} c_d          q even.
```
There are phi(q) distinct reduced times in [0,1) with that denominator, each with these same counts; an event occurs iff C(q)+A(q)>0. Total distinct event count is the sum of phi(q) over q dividing at least one 2d. Total edge flips per full period is 2 sum_d d*c_d, counting both types. No generic-time orientation is silently assigned at a singular wall.

At a single event q, partition labels by s_i mod Q where Q=q/gcd(q,2). Precisely the arcs within each fiber reverse: the flip support is a disjoint union of complete graphs. For odd q every such flip is a coincidence. For even q, each fiber splits into the two possible s_i mod q classes; ties within one class are coincidences, cross contacts are antipodal. This proof is literal from the modular condition, and handles arbitrary simultaneous events.

## 2. Unmarked timed counts are exactly the difference deck

The observer C(q) for all q recovers every difference multiplicity:
```
c_d = sum_{j>=1} mu(j) C(j*d)
```
with finite support, or by descending subtraction of c at higher multiples. Even if only TOTAL flips F(q) are stored, F(q)=C(q) for odd q and F(2q)>=C(q) but in fact F(2q)=C(q) exactly, so the complete difference deck is recovered. Conversely the deck fully determines both counters at every actual rational event time, by section 1. The temporal unmarked event histogram is neither stronger nor weaker than the pair-difference multiset.

Thus homometry gives a precise obstruction: take the nontrivial turnpike pair
```
S = {0,1,4,10,12,17}
T = {0,1,8,11,13,17}.
```
They have the same difference deck (all distinct): 1,2,3,4,5,6,7,8,9,10,11,12,13,16,17. They are not translates/reflections of one another. Every rational event occurs at exactly the same time, with exactly the same coincidence and antipodal flip counts. Yet their observer maximin values are 8/27 (at t=10/27), and 1/3 (at t=1/3), respectively. The independently checked exact pair-sum maximum computation below proves these values. This is stronger than an unordered attainable-class collision for this particular unmarked observer, without claiming the full tournament-isomorphism trace coincides.

An even simpler refutation of the proposed optimum-type metric: for {0,1,2k}, k>=1, M=k/(2k+1). By reflection consider t in [0,1/2]. At t=k/(2k+1) both runners have that clearance. If t is smaller the first runner bounds it; if t exceeds that point, 2k t lies between k-k/(2k+1) and k, so the second runner bounds it. All these actual maximizers have generic winding type C3 (for k>=1), while M increases strictly to 1/2. Even the ROOTED optimum tournament type cannot supply its numerical metric.

In contrast, retain just the observer-incident coincidence count C_o(q)=#{i>0:q|s_i}; descending multiples inversion recovers exactly the speed set, and hence the entire LRC problem. This is a sharp natural marked-versus-unmarked distinction: full generic graph types or unmarked event multiplicities discard the named incidence, whereas one physical root event register supplies it.

## Replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function deck(S){return S.flatMap((x,i)=>S.slice(i+1).map(y=>y-x)).sort((a,b)=>a-b).join(",")}
function Max(S){
 let V=S.slice(1),bn=0,bd=1;
 for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){let d=V[i]+V[j];for(let k=1;2*k<=d;k++){
 let m=d;for(let v of V){let z=v*k%d;m=Math.min(m,z,d-z)}if(m*bd>bn*d){bn=m;bd=d}
 }}
 let g=gcd(bn,bd);return [bn/g,bd/g];
}
let S=[0,1,4,10,12,17],T=[0,1,8,11,13,17];
if(deck(S)!==deck(T)||String(Max(S))!=="8,27"||String(Max(T))!=="1,3")throw Error("turnpike");
let sets=0,events=0,edgeChecks=0;
for(let mask=1;mask<(1<<10);mask++){
 let S=[0];for(let i=1;i<=10;i++)if(mask>>(i-1)&1)S.push(i);if(S.length>6)continue;sets++;
 let D=new Map(),cnt=new Map();
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){
 let d=S[j]-S[i];D.set(d,(D.get(d)||0)+1);for(let k=0;k<2*d;k++){
 let h=gcd(k,2*d),p=k/h,q=2*d/h,key=p+"/"+q;let e=cnt.get(key)||[p,q,0,0];e[2+k%2]++;cnt.set(key,e)
 }}
 for(let [p,q,co,anti] of cnt.values()){
 let C=0,A=0,clique=0;for(let [d,c] of D){if(d%q===0)C+=c;else if((2*d)%q===0)A+=c}
 let Q=q/gcd(q,2),freq=new Map();for(let v of S){let r=v%Q;freq.set(r,(freq.get(r)||0)+1)}for(let x of freq.values())clique+=x*(x-1)/2;
 if(co!==C||anti!==A||clique!==co+anti)throw Error("clock");events++;edgeChecks+=co+anti;
 let den=100*q*S.at(-1)**2,p0=p*(den/q);for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){
 let d=S[j]-S[i],a=((d*(p0-1))%den+den)%den,b=((d*(p0+1))%den+den)%den;
 if(((a*2<den)!==(b*2<den))!==((2*d)%q===0))throw Error("flip")
 }}
 let Cq=q=>[...D].reduce((s,[d,c])=>s+(d%q===0?c:0),0),rec=Array(S.at(-1)+1).fill(0);
 for(let d=S.at(-1);d>=1;d--){rec[d]=Cq(d);for(let h=2*d;h<=S.at(-1);h+=d)rec[d]-=rec[h];if(rec[d]!== (D.get(d)||0))throw Error("inverse")}
}
if(sets!==637||events!==27802||edgeChecks!==58850)throw Error("census");
```
637 speed sets, 27,802 actual rational events, 58,850 edge-flip incidences. The new reconstruction is for timed counts and a fixed named observer, not an unrestricted LRC or Hamilton-realization theorem.
