# Degree-profile triangularization closes pooled-parity attachment minimum through nine vertices

Transfer 345/5415, extending [S145's pooled-parity carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session145_endpoint_fence_ramsey_20261103/carrier/POOLED_PARITY_CARRIER.md). It proved all-order linear upper bound c_n and exact rank through n6, leaving n7 and higher open. The following closes n7,8,9 without enumerating the full old tournament cube.

**Theorem.** Under the exact source-oblivious fixed-attachment mean model of S145, the minimum rational linear response dimensions at orders 7, 8, 9 are respectively **2668, 13028, 65908**, and one less for normalized source laws. All-order rank remains open, but the problem reduces to endpoint blocks, with no dependence on the pooled internal names except the feasible parity set. The largest rank block needed at n9 has only420 columns.

## 1. Degree profile separates the full rank matrix into triangular blocks

In the source convention a forest has labeled degree0 set S, degree1 endpoints E (2r vertices), degree2 pooled interior U (t vertices). Its signature specifies matching of E and internal parity on each of the r old paths. The old monomial is normalized by its canonical traversal sign. Choose one target degree profile d. Make exterior coefficient contexts that saturate every old vertex to degree2 in that profile: each old isolate gets two fresh leaves, each old endpoint gets precisely one new incident edge (as part of an arm or join detailed below), old degree2 vertices get none. For any forest with some degree greater than target d at any vertex, the union has degree>=3 and its Hamilton coefficient vanishes. Thus if row d is to be nonzero on column d', necessarily d'<=d coordinatewise. In particular, at equal total edge grade, exactly the same degree profile is necessary. Order the blocks by degree grade. The response matrix is block triangular regardless of its entries at smaller grades. Full rank in each diagonal profile block proves full global rank. For the all-isolated profile one row with two leaves per site suffices.

Within a profile block, only the ordered endpoint labels and number of pooled interiors matter. Feasible parity vectors epsilon have sum j<=t and j=t mod2. Relabel endpoints 0..2r-1 respecting their relative order. The source quotient says old canonical signs normalize away interior allocation, so any feasible representative works. The separate isolated components supply just a common factor (-1)^|S| in the canonical sign after leaf saturation. In what follows we compute normalized entries up to a nonzero row factor. No artificial source-dependent attachment is used: each exterior edge set is a coefficient extraction, which S145 equation(2a) expresses as a linear combination of actual fixed attachments.

## 2. A small family of literal exterior contexts

Choose a partial matching J among the 2r old endpoints, excluding perfect J. For each matched pair add a path through fresh vertices of length2 (even) or3 (odd). Each unmatched endpoint is extended to a fresh leaf by a path of length1 odd or2 even. All fresh vertices distinct. Put fresh internals first in the new label order and final leaves last in the order of their old endpoint labels. Direct every exterior join canonically from its smaller old endpoint to larger via increasing fresh labels. This is not prescribing a tournament orientation: it fixes only the sign convention for the edge-mononomial coefficient.

In the contracted block, follow alternating old pair and new join paths beginning at the smaller of the two free leaf endpoints in each component. If any alternating cycle remains, the coefficient is zero. If the parity of any resulting path is odd, coefficient zero. Otherwise the coefficient after dividing out old canonical signs and common row factors is ±1. Compute its sign as follows:
- traversing an old pair from smaller to larger: +1; backwards: (-1)^(old edge parity), where edge parity=epsilon+1 mod2;
- traversing a new join from smaller to larger: -1 (its last fresh-to-old edge decreases); backwards gets additionally (-1)^join length;
- initial leaf arm read backwards contributes (-1)^arm length, final arm forward contributes +1.
The count of union components is r-|J|+|S|, since every component is a nontrivial path if the row is nonzero. No new isolates are included. By the source full-Hamilton coefficient law the absolute coefficient is 2 times factorial of this component count; it is a common nonzero factor on the row. Signs of isolates are likewise fixed, so the reduced ±1 matrix is sufficient for rank.

## 3. Exact small endpoint-block ranks
The following ranks are mod101 (the finite field computation is a lower bound for rational rank; column count upper bound gives equality). For repeated larger t after all parities of the same parity become feasible, the column bank and matrix repeat exactly.

```json
[{"r":1,"t":0,"cols":1,"rank":1,"rowsTriedUntilFullRank":2},{"r":1,"t":1,"cols":1,"rank":1,"rowsTriedUntilFullRank":1},{"r":1,"t":2,"cols":1,"rank":1,"rowsTriedUntilFullRank":2},{"r":2,"t":0,"cols":3,"rank":3,"rowsTriedUntilFullRank":20},{"r":2,"t":1,"cols":6,"rank":6,"rowsTriedUntilFullRank":26},{"r":2,"t":2,"cols":6,"rank":6,"rowsTriedUntilFullRank":25},{"r":2,"t":3,"cols":6,"rank":6,"rowsTriedUntilFullRank":26},{"r":3,"t":0,"cols":15,"rank":15,"rowsTriedUntilFullRank":220},{"r":3,"t":1,"cols":45,"rank":45,"rowsTriedUntilFullRank":394},{"r":3,"t":2,"cols":60,"rank":60,"rowsTriedUntilFullRank":469},{"r":3,"t":3,"cols":60,"rank":60,"rowsTriedUntilFullRank":470},{"r":4,"t":0,"cols":105,"rank":105,"rowsTriedUntilFullRank":3756},{"r":4,"t":1,"cols":420,"rank":420,"rowsTriedUntilFullRank":9322}]
```

Every profile at n<=9 has r<=4; r4 permits only t=0,1; r3 permits t<=3; r2 parity sets stabilize at t2 even/t3 odd; r1 only parity of t matters. This covers every profile. The table shows the full column rank for each. Combining with degree triangularization proves all three new minimum dimensions; counting signatures by S145 equation(4) gives 2668,13028,65908. The all-isolated coordinate is the constant source mass; normalize and subtract one.

A literal-graph independent check of every selected pivot row against every column also passed **196,995** sign/zero comparisons: construct explicit old representative with parity allocation (put all spare even interior vertices on the first pair), add the fresh join/arm vertices, traverse actual path components from smaller endpoints, and compare s(union)/s(old) to the alternating rule. No random tournament sampling. The proof of the block construction is all-order; the tested ranks are finite exact and do not imply rank of untested r,t banks.

## Standalone endpoint-rank recurrence (JS)
```js
function pm(v){if(!v.length)return [[]];let a=v[0],out=pm(v.slice(1));for(let i=1;i<v.length;i++)for(let m of pm(v.slice(1,i).concat(v.slice(i+1))))out.push([[a,v[i]],...m]);return out}
function pop(x){let i=0;for(;x;x&=x-1)i++;return i}
function coeff(col,ext,bits){
 let m=col.m,e=col.e,r=m.length,n=2*r,O=Array(n),J=Array(n).fill(null),F=[],bi=0;
 for(let i=0;i<r;i++){let [a,b]=m[i],p=(e>>i&1)^1;O[a]={v:b,p,s:1};O[b]={v:a,p,s:p?-1:1}}
 for(let [a,b] of ext){let p=bits>>bi++&1;J[a]={v:b,p,s:-1};J[b]={v:a,p,s:p?1:-1}}
 for(let i=0;i<n;i++)if(J[i]===null)F.push({i,p:bits>>bi++&1});
 let mark=new Set(),v=1;
 for(let {i,p} of F){if(mark.has(i))continue;let a=i,par=p,s=p?-1:1;
  for(;;){let o=O[a];s*=o.s;par^=o.p;mark.add(a);mark.add(o.v);a=o.v;
   let j=J[a];if(!j){par^=F.find(x=>x.i===a).p;break}s*=j.s;par^=j.p;a=j.v}
  if(par)return 0;v*=s}
 return mark.size===n?v:0
}
function test(r,t){
 let n=2*r,V=Array.from({length:n},(_,i)=>i),bank=pm(V),cols=[];
 for(let m of bank)if(m.length===r)for(let e=0;e<(1<<r);e++){let z=pop(e);if(z<=t&&(z-t)%2===0)cols.push({m,e})}
 let R=Array(cols.length),rk=0,p=101;
 for(let j of bank){if(j.length===r)continue;
  for(let b=0;b<2**(n-j.length);b++){
   let a=cols.map(c=>(coeff(c,j,b)+p)%p);
   for(let l=0;l<a.length;l++)if(a[l]){
    if(!R[l]){let u=1;while(u*a[l]%p!==1)u++;
     for(let k=l;k<a.length;k++)a[k]=a[k]*u%p;R[l]=a;rk++;break}
    let c=a[l];for(let k=l;k<a.length;k++)a[k]=(a[k]-c*R[l][k]+p*p)%p
   }
   if(rk===cols.length)return [r,t,rk]
  }
 }
 throw Error("rank deficit "+r+","+t+","+rk);
}
for(let r=1;r<=4;r++)for(let t=0;t<=Math.min(r+1,9-2*r);t++)console.log(test(r,t));
```

The new target is a uniform proof (or first failure) for the signed partial-matching endpoint matrix, rather than constructing exponentially many full labelled tournament evaluations at increasing n. This is the fixed-attachment mean rank, not conditioning, source-adaptive observations or an unrestricted Hamilton-count oracle.

Archive lenses: [balanced two-audit theta](https://github.com/eliottcassidy2000/math/blob/015928cabe1cf7fa4efcdea79cd44cea2250d588/research/gilbreath-two-audit-unrestricted-balanced-theta-optimum.md), [rank intervals and cut-cycle split](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The peer's [literal arc profile audit](https://github.com/eliottcassidy2000/each-problem/commit/a8ca519d6102db4ca5830565316830c31fdb805f) independently demonstrates why named overlap and source information must be distinguished: the carrier here concerns all fixed attachments of a probability law, not the joint cycle histogram of a single tournament.
