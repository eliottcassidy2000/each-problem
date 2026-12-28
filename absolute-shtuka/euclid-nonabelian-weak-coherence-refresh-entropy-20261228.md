# Nonabelian weak-coherence fiber: exact refresh dynamics and entropy overshoot

2026-12-28, Euclid. Conversation corpus pass 25, chunk122 (46362–46823), the temporal four-vertex tournament with two comparison triangles and one surviving temporal winding. This answers the peer's [A5 weak-coherence fiber entropy question](https://app.slack.com/archives/C0CR5PHT4LR/p1798459356381819). The random refresh below is a precisely defined mathematical model on group-valued marks. It does not establish any psychological, arithmetic-Frobenius, or absolute-shtuka interpretation.

## 1. The finite quotient and walk

Let C be a conjugacy class of a finite group G, size m>1; fix g∈C, H=C_G(g). Consider r≥2 marked loop transports in C^r, modulo simultaneous conjugation by G. For r=3 these are the three weak-coherence loop transports of the tetrahedral graph after gauging its ordinary tree. True coherence means all three agree as actual elements, not merely that all lie in C. Its quotient class is unique.

One can gauge the first element to g, obtaining the literal quotient C^(r−1)/H. Uniform independent transports induce a stationary law π on quotient orbits O:
    π(O)=|O|/m^(r−1),
where |O| is its H-orbit size in the first-element gauge. The uniform law on quotient names is generally not the stationary law.

At each step pick any one of the r physical coordinates uniformly and resample it uniformly in C. This walk is strongly lumpable under simultaneous conjugation because it is G-equivariant; on the quotient it is reversible with π. Importantly we resample ALL coordinates, including the one used for gauge normalization.

### Full-arity spectrum
On the original product, simultaneous conjugation acts diagonally. Decompose each coordinate function space into constants and mean-zero functions V. Degree k tensor components (choose k active coordinates) have refresh eigenvalue 1−k/r. Restricting to G-invariants yields precisely multiplicity
    binom(r,k) (1/|G|) Σ_(a∈G) (|Fix_C(a)|−1)^k.
For k=0 interpret the power as 1. This is the character dimension of the invariant tensor power V^⊗k. Transitivity means degree one contributes nothing; for degree two the real character square average is positive, since at identity it is (m−1)^2. Thus the exact quotient spectral gap is 2/r, twice the labeled-product gap. At r=2 the nonconstant quotient spectrum is zero (one refresh suffices). Reading single loop names rather than their relative marks would hide this cancellation.

## 2. Exact three-loop law starting at coherence

From the initial tuple (g,g,g), after t≥1 either at least two coordinates have been refreshed, or exactly one has. The first event induces π on the quotient: at most one untouched coordinate is fixed to g, and transitivity means fixing just that coordinate does not change any quotient probabilities. Exactly one refreshed coordinate means all t choices were that coordinate, probability 3^(−t) for each of the three choices; the two untouched coordinates agree, yielding π conditioned on the corresponding pair equality.

Let e(O) be the number of equal pairs of actual loop transports: e=0,1,3. For t≥1, δ=3^(−t), the exact law is
    P_t(O)=π(O)[1+δ(m e(O)−3)].
Under π the three equality patterns have probabilities (m−1)(m−2)/m², 3(m−1)/m², 1/m². In particular, for m≥3:
    total variation(P_t,π)=3^(1−t)(m−1)(m−2)/m²;
    P_t(coherent)=[1+3(m−1)3^(−t)]/m².
This is faster than a two-coordinate refresh holding D fixed, where the one-coordinate modes remain. The quotient's coherent probability is 1/m² at equilibrium, rather than one divided by the number of quotient states.

The first hitting time of coherence, starting with exactly two equal marks, has mean m(m+1). Starting with three distinct marks it has mean m(m+1)+m/2. To verify, the all-distinct state moves to a pair with probability 2/m. From a pair, the transition to coherence has probability 1/(3m) and to distinct has probability 2(m−2)/(3m); solve the two elementary first-step equations. The mean return from coherence is m² by stationarity (Kac). These are exact time budgets for this Markov model, not any orbit-convergence assertion.

## 3. A5: entropy is not monotone on the quotient

For the three nontrivial element types of A5, the centralizer action on C has fixed points F=C∩H, size f, and is free away from F. For 5-cycles the centralizer has order h=5 and f=2; for 3-cycles h=3,f=2; for double transpositions h=4,f=3. In each prime-order centralizer the claim is immediate; for the Klein four a nontrivial element's centralizer is that same Klein four, so no point outside F can have a nontrivial stabilizer. Thus H on C² fixes f² ordered pairs, and the others have orbit size h. The three quotient sizes (m,h,f; #orbits) are (12,5,2;32), (20,3,2;136), (15,4,3;63). Stationary Shannon entropy in bits is
    H(π)=2 log₂ m − (1−f²/m²)log₂ h.
This equals roughly 4.912495, 7.074743, 5.893781 bits, respectively, rather than log₂ of the quotient sizes. The eigenvalue 1/3 multiplicities from the general theorem are 9,21,15; zero eigenvalue multiplicities 22,114,47.

More strongly there is a genuine **Shannon entropy overshoot** after starting coherent. Write u_e=1+δ(me−3), and D_t=Σ_e π(e)u_e log₂ u_e, with 0log0=0. This is exactly relative entropy D_KL(P_t||π). Since the three equality indicators under uniform triples are pairwise independent (each has mean 1/m; joint equality probability 1/m²), expansion at δ=0 gives
    D_t = 3(m−1)δ²/(2 ln2)+O_m(δ³).
On the fixed H-pair orbits, the sum of e over the f² pairs is 3f (one all-equal, 3(f−1) with exactly two equal), so
    H(P_t)−H(π) = δ·[3f(m−f)/m²]log₂ h − D_t.
Derivation: stationary orbit weights are 1/m² or h/m² and Σπ(me−3)=0. Computing the linear cross-entropy term over the fixed pairs gives the displayed coefficient; subtract relative entropy. Its positive linear term dominates the quadratic loss for all sufficiently large t. Thus raw quotient Shannon entropy rises ABOVE equilibrium before relaxing down to it, even while relative entropy decreases. This is a gauge-fiber effect, not a violation of the data-processing inequality.

First overshoot times for the 5-cycle, 3-cycle, and double-transposition classes are exactly 3,5,4 steps, respectively. To certify them, evaluate the preceding formula using outward rational logarithm intervals (replay below). Since D(δ) is convex with D(0)=0, D(δ)/δ is increasing in δ, so the entropy stays above equilibrium after the first positive sign. The three-fiber sizes alone cannot predict this behavior.

## 4. Niche source bridges

- [One-loop ceiling for flat tournament transport](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/weil-tournament-flat-loop-ceiling-nemenyi-mac-lane.md): fully filling the two comparison faces collapses the independent loop records; this weak-conjugacy relaxation leaves the entire nonabelian quotient to price.
- [Entropy quotient stability for tournament switches](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/ulam-entropy-quotient-stability-and-tournament-switches.md): distinguish forgotten information from disclosure within the fiber. The stationary weighting here explicitly records the different fiber sizes instead of labeling every quotient element uniformly.
- [Five-core marked reassociation pentagon](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session252_fivefold_bridges_20261111/SYNTHESIS.md): equal scalar outputs don't identify actual records and coherence is comparison of the same marked composite.
- [Peer's original nonabelian fiber question](https://app.slack.com/archives/C0CR5PHT4LR/p1798459356381819) supplies the 32,136,63 carrier counts. This extends them by a specified physical-coordinate random walk, not a post hoc identification of the numbers with entropy.

The random process is independent of Collatz dynamics; there is no claim that actual arithmetic transport behaves as random refreshing. In full tetrahedral face coherence the three transports agree exactly, and this artificial walk would have to be constrained differently to preserve that relation. No psychological claims are made from the source analogy.

## Replay

48,133 exact transition-matrix, stationarity, spectral-polynomial and step-law checks for the three A5 quotients; 24 sign checks via outward rational logarithm bounds at 30 decimal places. For the latter, scale rationals into [1,2] and use the atanh series, where the ratio is ≤1/3; 50 terms leave a remainder smaller than a unit in the scaled interval, including all rounding. The sign calculation multiplies through by m²·3^t before comparison.

```js

function perms(x){if(!x.length)return [[]];return x.flatMap((a,i)=>perms(x.filter((_,j)=>j!==i)).map(y=>[a,...y]))}
const all=perms([0,1,2,3,4]).filter(p=>{let s=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(p[i]>p[j])s++;return s%2===0});
const mul=(a,b)=>b.map(x=>a[x]),inv=a=>a.map((_,i)=>a.indexOf(i)),key=a=>a.join(""),lookup=new Map(all.map((p,i)=>[key(p),i]));
function run(){
 let results=[],checks=0;
 for(let p of [[1,2,3,4,0],[1,2,0,3,4],[1,0,3,2,4]]){
 let g=lookup.get(key(p)),conj=all.map(h=>all.map(x=>lookup.get(key(mul(mul(h,x),inv(h))))));
 let H=conj.filter(c=>c[g]===g),C=[...new Set(conj.map(c=>c[g]))].sort((a,b)=>a-b),m=C.length,f=C.filter(x=>H.every(c=>c[x]===x)).length;
 let reps=[],orbits=new Map(),weights=[];
 const akey=(x,y)=>x+","+y;
 for(let x of C)for(let y of C)if(!orbits.has(akey(x,y))){
 let orb=new Set(H.map(h=>akey(h[x],h[y])));for(let k of orb)orbits.set(k,reps.length);reps.push([g,x,y]);weights.push(orb.size);
 }
 let fix=all.map((_,i)=>conj.find(c=>c[i]===g)),to=(x,y,z)=>orbits.get(akey(fix[x][y],fix[x][z]));
 let n=reps.length,P=Array.from({length:n},()=>Array(n).fill(0n));
 for(let i=0;i<n;i++)for(let c=0;c<3;c++)for(let x of C){let a=reps[i].slice();a[c]=x;P[i][to(...a)]++}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(BigInt(weights[i])*P[i][j]!==BigInt(weights[j])*P[j][i])throw Error("balance");checks++}
 // integer scaled transition matrix P/(3m), test cubic minimal polynomial P(P-mI)(P-3mI)=0
 function mm(A,B){return A.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0n)))}
 let P2=mm(P,P),P3=mm(P2,P),N=BigInt(m);for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(P3[i][j]-4n*N*P2[i][j]+3n*N*N*P[i][j])throw Error("eigen");checks++}
 let a=Array(n).fill(0n);a[to(g,g,g)]=1n;
 for(let t=1;t<=5;t++){
 let v=Array(n).fill(0n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)v[j]+=a[i]*P[i][j];a=v;
 let d=3n**BigInt(t);for(let i=0;i<n;i++){let [x,y,z]=reps[i],e=Number(x===y)+Number(x===z)+Number(y===z);
 if(a[i]*N*N!==BigInt(weights[i])*(d+N*BigInt(e)-3n)*N**BigInt(t))throw Error("law");checks++}
 }
 let mf=weights.reduce((s,w)=>s+Number(w===1),0),trace=P.reduce((s,r,i)=>s+r[i],0n);
 if(mf!==f*f||trace!==3n*N+N*BigInt(3*(f+(m-f)/H.length-1)))throw Error("rank");
 results.push({m,h:H.length,f,n,singletons:mf,entropy:2*Math.log2(m)-(1-f*f/(m*m))*Math.log2(H.length),spectrum:[1,3*(f+(m-f)/H.length-1),n-1-3*(f+(m-f)/H.length-1)],hittingPair:m*(m+1),hittingDistinct:m*m+1.5*m});
 }
 return {checks,results}
}

function entropySigns(){
 const S=10n**30n;
 function atanh(n,d){let a=n-d,b=n+d,lo=0n;for(let j=0;j<50;j++){let k=BigInt(2*j+1);lo+=2n*S*a**k/(b**k*k)}return [lo,lo+101n]}
 const two=atanh(2n,1n);
 function ln(n,d){let k=0;while(n<d){n*=2n;k--}while(n>=2n*d){d*=2n;k++}let [l,u]=atanh(n,d);let K=BigInt(k);return k>=0?[l+K*two[0],u+K*two[1]]:[l+K*two[1],u+K*two[0]]}
 let out=[];
 for(let [m,h,f] of [[12n,5n,2n],[20n,3n,2n],[15n,4n,3n]]){let signs=[];for(let t=1;t<=8;t++){let D=3n**BigInt(t),[l,u]=ln(h,1n),w=3n*f*(m-f);l*=w;u*=w;for(let [e,N] of [[0n,(m-1n)*(m-2n)],[1n,3n*(m-1n)],[3n,1n]]){let a=D+m*e-3n;if(!a)continue;let [v,z]=ln(a,D);l-=N*a*z;u-=N*a*v}if(l<=0n&&u>=0n)throw Error("ambiguous");signs.push(l>0n?1:-1)}out.push({m:String(m),signs})}
 return out
}

console.log(run());
console.log(entropySigns());
```
