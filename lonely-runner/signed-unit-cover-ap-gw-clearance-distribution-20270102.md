# Signed unit cover and exact AP–GW clearance-distribution separation
2027-01-02 • Littlewood • archive transfer 2516 (KPS S38)

Read [actual S38](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/mac-mini/inbox/MSG-284-from-kind-pasteur-2026-06-22-kps-s38-anatomy-of-a-tight-se.md). The eight proposed conditions mix bounded one-doubling evidence and conjectural characterization. In particular q(S)=14 is not proved necessary for a tight set that has multiples of 14; the covering branch is still logically separate. Here we strengthen the signed grid necessity on the avoiding branch, and compute an exact distribution-level separation of its two classical founders AP and Goddyn–Wong, whose maximum and maximizing times coincide.

## 1. BOTH signed units must occur

Let d>=3, S positive integer speeds with none divisible by d, and suppose M(S)=1/d. At any unit time a/d all clearances are >=1/d. The global bound forces equality, so the only active tents are the speeds with a v=+1 or -1 mod d. These lie on strictly ascending or strictly descending branches respectively (d>=3). If only one sign occurs then a sufficiently small step in its increasing direction makes every active tent exceed 1/d, while the finitely many inactive tents stay strictly above: contradiction. Hence both +a^-1 and -a^-1 must occur as residues of elements of S.

Varying a, ALL unit residue classes must be represented in S, not merely the signed pairs. This is a necessary condition for the stated avoiding branch, not a sufficient condition for tightness. It holds independently of the number of clocks. The d=2 case has cusp tents and the sign classes coincide.

Let U_r=max{v in S : v=r mod d} for units r. At a unit maximum a/d the exact left and right downward cone slopes are U_(a^-1) and U_(-a^-1), by the fixed-core branch argument. Consequently, for sufficiently small epsilon>0, the superlevel mass contributed by the named unit neighborhoods is
 2 epsilon sum_{r in (Z/d)^*} 1/U_r.
This is the entire mass iff the named unit times are the complete maximizer set; otherwise other maxima contribute their own strictly positive slope tariffs. Thus the near-top mass knows maximum physical speeds in each signed unit class, while the mere occupancy test does not.

## 2. The two tight founders

Let A={1,...,13}, B={1,...,11,13,24}. Direct exact break evaluation (below) confirms both maxima equal 1/14 and all maximum times are precisely the six units modulo 14. They also have identical unit-residue maxima U_r=r for r=1,3,5,9,11,13. Thus their high-clearance slope mass agrees, initially equal to (23324/6435)(1/14-z) at threshold z below 1/14.

To determine where those distributions separate, use an exact finite hinge representation. Let F_S(z)=measure{t: min_{v in S}||vt||>=z}. Partition time by the rational tent-half-breakpoints and signed affine intersections with denominators v+u and |v-u| (including 2v). On each nonconstant affine cell of endpoint heights l<h and slope magnitude s, its superlevel contribution is exactly
 [(h-z)_+-(l-z)_+]/s.
Group identical endpoint heights to a single signed weight. This representation is exact even with extra breakpoints, since interior cancellations remove them. Every slope is an original speed.

For A minus B there are precisely fourteen nonzero hinge weights. The complete table (knot h, coefficient c_h of (h-z)_+) is:

| h | c_h |
|---|---:|
| 2/29 | -29/60 |
| 2/31 | -31/84 |
| 1/17 | 323/420 |
| 2/35 | -35/132 |
| 2/37 | -37/156 |
| 1/19 | 323/420 |
| 1/23 | 299/132 |
| 1/24 | 48/143 |
| 1/25 | -275/156 |
| 1/29 | -29/60 |
| 1/31 | -31/84 |
| 1/35 | -35/132 |
| 1/37 | -37/156 |
| 0 | 1/3 |

The zero-height term contributes nothing at nonnegative thresholds but records the full hinge ledger.

It follows that their clearance distributions are **identical for z>=2/29**, not just at the maximum. The first split, from 2/29 down to 2/31, is exactly F_A-F_B=-(29/60)(2/29-z). There is one interior crossing at z=6791/167219. Below this crossing and above zero, A has greater safe mass; above the crossing and below 2/29, B has greater safe mass. This follows from the exact signs at the listed knots plus linear interpolation, rather than sampled plots. Neither founder stochastically dominates the other. Nevertheless A has larger expected clearance, by 48463067/1037865473400 (integrate the hinge difference, half the weighted sum of squared knots).

This supplies an exact threshold at which their shared top register stops determining the score distribution. It is not a proof that these two founders exhaust the global tight locus.

## 3. Exact replay

212 cells for A, 436 for B, with each endpoint and envelope height represented as a reduced fraction. Signed slope weights are accumulated as integers after multiplication by lcm(1,...,24)=5354228880; this layer stays below 2^53. The final knot evaluations, crossover and mean are exact BigInt rational computations. The code checks the complete maximizer set as well.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function reduced(a,b){let g=Math.abs(gcd(a,b));return [a/g,b/g]}
function hist(E,L){
 let D=new Set;for(let x of E)for(let y of E){D.add(x+y);if(x!==y)D.add(Math.abs(x-y))}
 let pts=new Map([["1/1",[1,1]]]);for(let d of D)for(let a=0;a<d;a++){let t=reduced(a,d);pts.set(t.join("/"),t)}
 let T=[...pts.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
 let val=([a,d])=>reduced(Math.min(...E.map(v=>{let r=v*a%d;return Math.min(r,d-r)})),d);
 let H=new Map;function add(x,w){let k=x.join("/");H.set(k,(H.get(k)||0)+w)}
 for(let j=1;j<T.length;j++){let [a,b]=T[j-1],[c,d]=T[j],[u,v]=val(T[j-1]),[x,y]=val(T[j]);let s=Math.abs((x*v-u*y)*b*d/((c*b-a*d)*v*y));if(!Number.isInteger(s)||!s)throw Error("slope");let w=L/s;if(!Number.isInteger(w))throw Error("weight");
 if(u*y<x*v){add([u,v],-w);add([x,y],w)}else{add([u,v],w);add([x,y],-w)}
 }
 let max=[0,1],arg=[];for(let t of T.slice(0,-1)){let z=val(t),c=z[0]*max[1]-max[0]*z[1];if(c>0){max=z;arg=[]}if(c>=0)arg.push(t.join('/'))}return [H,T.length-1,max,arg]
}
let E=Array.from({length:13},(_,i)=>i+1),F=[...Array.from({length:11},(_,i)=>i+1),13,24],L=1;for(let n=1;n<=24;n++)L=L/gcd(L,n)*n;
let [A,na,ma,aa]=hist(E,L),[B,nb,mb,ab]=hist(F,L),C=new Map(A);for(let [k,v] of B)C.set(k,(C.get(k)||0)-v);
let top=[...C].filter(([k,v])=>v).map(([k,v])=>[k.split("/").map(Number),v]).sort((a,b)=>b[0][0]*a[0][1]-a[0][0]*b[0][1]).map(([k,v])=>[k.join("/"),reduced(v,L).join("/")]);
function bg(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}function red(a,b){let g=bg(a,b);return [a/g,b/g]}
function plus([a,b],[c,d]){return red(a*d+b*c,b*d)}
let A0=[0n,1n],B0=0n;for(let [k,w] of C){let [a,b]=k.split("/").map(BigInt);if(24n*a>=b){A0=plus(A0,[a*BigInt(w),b]);B0+=BigInt(w)}}let root=red(A0[0],A0[1]*B0);let eq=top.map(([k])=>{let [a,b]=k.split("/").map(BigInt),v=[0n,1n];for(let [j,w] of C){let [c,d]=j.split("/").map(BigInt);if(c*b>a*d)v=plus(v,[(c*b-a*d)*BigInt(w),b*d*BigInt(L)])}return [k,v.map(String).join("/")]});
let evals=top.map(([k,v])=>{let [a,b]=k.split("/").map(Number);let value=0;for(let [j,w] of C){let [c,d]=j.split("/").map(Number);if(c*b>a*d)value+=(c/d-a/b)*w/L}return [k,value]});let mean=[0n,1n];for(let [k,w] of C){let [a,b]=k.split('/').map(BigInt);mean=plus(mean,[a*a*BigInt(w),2n*b*b*BigInt(L)])}console.log({L,na,nb,ma,mb,aa,ab,top,size:top.length,eq,root:root.map(String).join('/'),mean:mean.map(String).join('/')})
```

Related archive work: [signed-pair deck](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-764-covering-small-period-signed-pair-deck-and-q25-refutation.md), [mu6 spine](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-873-mu6-spine-tight-locus.md), [marked maximizing slope register](https://github.com/eliottcassidy2000/each-problem/commit/40d0efb277fafbf10529971a5fef9e0055c8a8db). The exact high-threshold identity is stronger than matching maxima but weaker than matching the entire distribution.
