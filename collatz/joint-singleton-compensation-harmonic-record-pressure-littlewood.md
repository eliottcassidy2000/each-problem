# Joint density/compensation pressure covers four more linear Collatz tariff sectors

The [30% low-singleton density theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/a78b4236bcdb21d57827bec878893acb538762b4) and the high-density cutoff [97.5% theorem](https://github.com/eliottcassidy2000/each-problem/commit/9b43c4226a3fc655abfb8527974f40b54faaf36f) charge disjoint first-power record sectors. Instead of projecting off total halving count, retain both marks.

As before the actual reversed record history has K>=7d/4, gain G=3^d/2^K, and e=#exponents k=1. In a sector with K/d>=a and e/d>=rho, choose r≥1/2 and z≥1. Then
[
G\le [3(1/(2r))^a z^{-rho}]^d r^K z^e.
]
Thus if the exact ternary max-over-lifts operator
[
Q_{r,z}F(i)=\max_{v≡i\ (3^6)}\sum_{k\mathrm{\ legal}}r^k z^{1[k=1]}F((2^k v−1)/3\bmod3^6)
\le q F(i)
]
admits positive unit weights F and zero nonunits, and q·3(1/(2r))^a z^-rho<1, the entire all-depth gain mass in that sector is uniformly summable.

The following exact integer rows certify four new joint half-planes (rho,a):

| r | z | q upper | rho | a | approximate drift |
|---|---|---|---|---|---|
|47/50|10|48/5|9/10|21/10|.9631|
|47/50|10|48/5|19/20|19/10|.9739|
|17/20|3|271/100|4/5|23/10|.9963|
|4/5|2|173/100|7/10|5/2|.9867|

The same (r,z) weights apply to both first rows. These genuinely price histories with more than .30 singleton frequency yet below .975 and mean below21/8. In particular high singleton frequency is not inherently expensive when the few non-singleton edges supply substantial compensating halving mass.

## Exact replay
Candidate generation uses floating point only to find weight vectors, not to establish inequalities. Scale2^24, N=729; integer ceil of cyclic tail recurrence is an actual upper bound. Since z≥1 the k1 correction is added exactly. For each row all 1458 distinct legal unit lifts tested.
```js
const N=3**6,M=3*N,C=2*N,S=2**24;
function cert(R,D,z,q1,q2,wantMin){
  const r=R/D;let f=new Float64Array(N);
  for(let i=1;i<N;i++)if(i%3)f[i]=1;
  for(let it=0;it<160;it++){
    let g=new Float64Array(N),v=1,H=1;
    for(let j=0;j<2*C;j++){
      let h=v%3===1?f[(v-1)/3]:0;
      v=v%2===0?v/2:(v+M)/2; H=r*(H+h);
      if(j>=C)g[v%N]=Math.max(g[v%N],H+r*(z-1)*h);
    }
    let mx=0;for(let i=1;i<N;i++)if(i%3){f[i]=Math.sqrt(g[i]*f[i]);mx=Math.max(mx,f[i])}
    for(let i=1;i<N;i++)if(i%3)f[i]/=mx;
  }
  const F=Int32Array.from(f,x=>Math.round(x*S));
  const maxF=Math.max(...F),minF=Math.min(...F.filter(x=>x>0));
  if(maxF!==S||minF!==wantMin)throw Error('weights');
  let v=1,H=Math.ceil(R*maxF/(D-R)),checks=0;
  for(let j=0;j<2*C;j++){
    const h=v%3===1?F[(v-1)/3]:0;
    v=v%2===0?v/2:(v+M)/2; H=Math.ceil(R*(H+h)/D);
    if(j>=C){if(q2*(D*H+R*(z-1)*h)>q1*D*F[v%N])throw Error('row');checks++}
  }
  if(checks!==1458||v!==1)throw Error('orbit');
}
cert(47,50,10,48,5,302869);
cert(17,20,3,271,100,1009760);
cert(4,5,2,173,100,1422572);
// common positive root power L; comparison fully exact
function drift(R,D,z,q1,q2,A,E,L){
  const a=BigInt(A),e=BigInt(E),l=BigInt(L);
  if(!(BigInt(3*q1)**l*BigInt(D)**a <
       BigInt(q2)**l*BigInt(2*R)**a*BigInt(z)**e))throw Error('drift');
}
drift(47,50,10,48,5,21,9,10);
drift(47,50,10,48,5,38,19,20);
drift(17,20,3,271,100,23,8,10);
drift(4,5,2,173,100,25,7,10);
```
All products in the row comparisons are below 2^53. The initial cyclic H=ceil(R maxF/(D−R)) bounds the geometric series, and ceil recurrence preserves the upper enclosure. Candidate minima and maxima are explicitly checked.

The operator sums only internal unit predecessors; final nonunit predecessor permitted has a finite row bound rz+r²/(1−r), and cannot occur internally. Induction using positive minF and the explicit row gives C q^{d−1} for the total tilted gain. Undo both marks by the displayed drift, then the actual record offset c0<3 transfers this formal bound to reciprocal source cost ≤C'/v. Summing over the unconditional sparse no-return seed bank and any even prehalvings pays the actual semantic failures in this union of sectors. The general sparse owner theorem is [here](https://github.com/eliottcassidy2000/proven-conjectures/commit/11afbf8c2d0eb00afcecd931152cfe162b526f4c). This is an unconditional first-power partial transport theorem. It is not a pointwise contraction of the unmarked record population, does not prove every bad arm lies in these sectors, and does not establish Collatz convergence.