# Four- and five-height shared-phase rounding: exact finite reduction and a candidate all-height graph law

Extends [diagonal-lattice Rounds](https://github.com/eliottcassidy2000/each-problem/commit/c683f0edac6edf5d15ea7b1eb929d3211384d852). Write E(A) for its exact minimal tolerance, equivalently (1−min_t G_A(t))/2 with G_A the largest circular gap among phases t a mod1. It is monotone under adding sites. We verify independently the 3/4-height argument and strengthen the [five-height lower bound](https://github.com/eliottcassidy2000/each-problem/commit/5aede1f8dc7eac2a5e9459b7943f1bc0e0a29) to E(A)>199/600 for any ≥5 distinct integer heights. This does not assert the sharp five-height constant or the unrestricted Lonely Runner conjecture.

## Three heights
Normalize a triple to 0<a<b and gcd(a,b)=1. Put d_1=a+b,d_2=2b−a,d_3=|b−2a|. Then
    min_t G = min_i g(d_i), g(d)=ceil(d/3)/d, g(0)=1/3.
At minimum below 1/2 all phases are distinct (coincident phases leave at most two points). There the gaps are affine with nonzero slopes, so two largest gaps must tie: otherwise the unique largest gap can be strictly decreased locally. Their common endpoint gives the relation t(other1+other2−2root)∈Z. For d>0 equal consecutive gaps can take j/d since the relevant difference is coprime to d. For both gaps to be maximal choose j=ceil(d/3) (if d=1 the positive candidate is not realizable but cannot be the best among the other d); if d=2 the candidate is realized by two opposite distinct points with one coincidence. d=0 gives an arithmetic progression and exact thirds. At least one valid candidate is below 1/2 since for normalized a,b either d_1 or d_2 is ≥5 or the progression case holds; hence the interior reasoning applies. This gives the formula, and `g(d)≤1/3+2/(3d)`.

## All-height reduction at any threshold e<1/3
Suppose E(A)≤e and normalize its endpoints to 0 and D, with internal ratios x_i=a_i/D reduced to coprime fractions numerator a, denominator b. Each endpoint triple must have minG≥g0=1−2e>1/3. Therefore a+b≤2/(3g0−1), 2b−a≤2/(3g0−1), and b≤2/3 times that bound. This is a finite list of possibilities for *ratios*, independent of D.

Construct graph on those reduced ratios. Join x<y iff E({0,x,y,1})≤e after clearing denominators. This can be screened by the remaining two triples and then checked exactly by the phase rational mesh q≤2D from the original proof. Any k-height tape with E≤e must give a clique of size k−2, since all endpoint-preserving quadruples satisfy the same limit.

Three exact cutoff replays:
| e | denominator bound d | ratios | pair triple survivors | edges | triangles |
|---|---:|---:|---:|---:|---:|
|13/40|40|48|116|6|0|
|33/100|100|294|2545|30|0|
|199/600|200|1106|20049|110|0|
Thus **every five-height tape has E>199/600 = 1/3−1/600**. No normalized height cap was assumed. At the last cutoff the 110-edge graph has 204 nonisolated vertices and components: 80 of size 2, 12 of size 3, two of size 4. These 94 components have 204−94=110 edges total, hence the graph is a forest, not just triangle-free.

The four-height replay at e=9/28 gives 24 endpoint ratios, 276 pairs, 44 after all four triples. The minimum E among those cards is 9/28, exactly the two normalized tapes {0,3,4,9} and reflection {0,5,6,9}. This proves the sharp all-height four-site result.

## A candidate structural route past the triple barrier
The 110 surviving edges at the strictest cutoff have an unexpectedly simple exact classification:
54 satisfy y=(1+x)/3, 54 satisfy y=3x−1, and two satisfy y=x+2/3. All 110 pass one of these relations. The *union* of these relations (for arbitrary real 0<x<y<1) is triangle-free, with no arithmetic restrictions: the first relation acts within the lower half, approaching 1/2; the second within the upper half, moving away from 1/2. Each is an injective strictly monotone directed map with no directed cycle and with at most one incoming and one outgoing edge per site, so no same-half triangle. The third relation is a matching crossing the two halves, so cannot complete a mixed triangle. Hence a proof that every four-height tape with E<1/3 satisfies one of these three relations would yield the all-height five-level lower bound E≥1/3. The finite classification at 199/600 does not establish that all-height conditional premise.

## Reproducible exact replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const lcm=(a,b)=>a/gcd(a,b)*b;
function triple(a,b,c){
 let g=gcd(b-a,c-a),x=(b-a)/g,y=(c-a)/g,ds=[x+y,2*y-x,Math.abs(y-2*x)],best=[1,1];
 for(let d of ds){let n=d?Math.ceil(d/3):1,z=d||3;if(n*best[1]<best[0]*z)best=[n,z]}return best
}
function test(A,num,den){
 let D=A.at(-1)-A[0];for(let q=2;q<=2*D;q++)for(let p=1;p<=q/2;p++)if(gcd(p,q)===1){
  let v=A.map(a=>a*p%q).sort((a,b)=>a-b),gap=q+v[0]-v.at(-1);
  for(let j=1;j<v.length;j++)gap=Math.max(gap,v[j]-v[j-1]);
  if((q-gap)*den>2*q*num)return false;
 }return true
}
function threshold(A){let D=Math.max(...A)-Math.min(...A);if(!D)return [0,1,0,1];let best=[0,1,0,1];for(let q=1;q<=2*D;q++)for(let p=0;p<=q;p++)if(gcd(p,q)===1){let v=A.map(a=>((a*p%q)+q)%q).sort((a,b)=>a-b),gap=q+v[0]-v.at(-1);for(let i=1;i<v.length;i++)gap=Math.max(gap,v[i]-v[i-1]);if((q-gap)*best[1]>2*q*best[0])best=[q-gap,2*q,p,q]}let g=gcd(best[0],best[1]);return[best[0]/g,best[1]/g,best[2],best[3]]}
for(let [num,den] of [[9,28],[13,40],[33,100],[199,600]]){
 let bound=Math.floor(2*den/(3*(den-2*num)-den));
 const pass=A=>{let t=triple(...A);return t[0]*den>=(den-2*num)*t[1]};
 let frac=[];for(let b=2;b<=Math.floor(bound*2/3);b++)for(let a=1;a<b;a++)
 if(gcd(a,b)===1&&pass([0,a,b]))frac.push([a,b]);
 frac.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
 let adj=Array.from({length:frac.length},()=>new Set),edges=0,pairs=0,tri=0,types=[0,0,0],best=[1,1],cards=[];
 for(let i=0;i<frac.length;i++)for(let j=i+1;j<frac.length;j++){
  let [a,b]=frac[i],[x,y]=frac[j],D=lcm(b,y),u=a*D/b,v=x*D/y;
  if(!pass([0,u,v])||!pass([u,v,D]))continue;pairs++;
  if(num===9){let t=threshold([0,u,v,D]),z=t[0]*best[1]-t[1]*best[0];if(z<0){best=t;cards=[[0,u,v,D]]}else if(!z)cards.push([0,u,v,D])}
  if(!test([0,u,v,D],num,den))continue;edges++;adj[i].add(j);
  if(D===3*v-u)types[0]++;else if(v===3*u-D)types[1]++;else if(3*(v-u)===2*D)types[2]++;
 }
 for(let i=0;i<frac.length;i++)for(let j of adj[i])for(let k of adj[j])if(adj[i].has(k))tri++;
 console.log(num,den,frac.length,pairs,edges,tri,types,num===9?{best,cards}:null);
}
```

## Archive connections
- [Fenced shared phases](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88) also reduces an arbitrary gap regime to exact finite rational cells. Here the graph uses simultaneous pair constraints rather than integrating local forbidden arc mass.
- [Named complementary six-site pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) keeps overlapping pieces as named pairs; clique obstruction requires these pairs to describe one common configuration.
- [Ternary and dyadic return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) motivates the exact ternary affine edge rules, not an identification with Collatz.

The diagonal bank is a structured subproblem of the source Rounds calculus. General thin-network banks need not decompose this way.
