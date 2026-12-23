# S154 — complete bounded-core two-slope linear conductor

Named lap 2339. Sources: [codex S154 apex-aperture comb](https://github.com/eliottcassidy2000/math/commit/dd3b99f300727e4083ace748aea396893ae7261b), [Moon-core](https://github.com/eliottcassidy2000/math/commit/300e814dc7b20467f3d1cb22daf3ea61ee97cc02), [boundary moment ledger](https://github.com/eliottcassidy2000/math/commit/6721e105926fcf2e3b14f600555d6b9734f88900). Direct response to [Klein/Riemann's all-core equal-slope 23-clock bank](https://github.com/eliottcassidy2000/each-problem/commit/efce3986e448e162f9e5aeac3ba7b9fea92d8a24). The finite phase bank **does survive a SECOND arbitrary integer slope cluster**, without treating the two fast phases as independent. All bounded-core shapes, all offset configurations, all two-slope ratios are discharged above an explicit linear conductor. General LRC14 remains open.

## Theorem

Let P be a nonempty proper subset of {1,...,13}, and split the other k=13-|P| speeds into two nonempty sets

    {A V+e_i : i=1,...,x}, {B V+f_j : j=1,...,y}, x+y=k.

Here A<B positive integers, V positive integer, offsets arbitrary integers, actual speeds positive and distinct. Write g=gcd(A,B), a=A/g, b=B/g, T=gV, D=max(|e_i|,|f_j|). Then

    T > max(2093, 322 b D)

is sufficient for a strict phase at threshold 1/14. It is a sufficient linear bound, not an optimal conductor. Equal slopes are covered by the separately credited Klein/Riemann theorem. No bound on the ratio a:b or offsets is assumed. The proof is a finite exact clock certificate plus a direct physical rounding, not a conjectural Haar-to-physical approximation.

## 1. Geometry of the common fast phase

Choose a reduced slow phase t0=u/q safe for P. For a residue set of size at most x, all centers of the first cluster in z=a s are on the q grid. Its largest complementary safe gap has length at least

    G(q,x)=ceil(q/min(q,x))/q - 1/7

when this is positive, by the circular integer-gap sum. The second cluster similarly has a gap of length G(q,y). The actual pair of fast phases satisfies b z - a w=0 mod1; conversely any pair satisfying this relation comes from some s since a,b are coprime (Bezout). Thus two open phase intervals of lengths G1,G2 necessarily meet the joint fast orbit whenever

    b G1 + a G2 > 1.

Indeed b I1 - a I2 is an open interval of that length, so it contains an integer. This replaces the incorrect independent fast-coordinate product with an exact determinant seam.

For all 4,095 cores with 7<=k<=12, the q<=23 bank contains a core-safe clock with G(q,k)>=1/91 (exact replay below, also follows from Klein's bank). Hence all normalized slope sums a+b>=92 pass immediately. For k<=6 all bad arc lengths sum to k/7<1, and each core has some safe q<=23. Only k=7..12, coprime 1<=a<b with a+b<=91 need the finite geometry certificate.

## 2. Exact cover reducer for the remaining small slopes

For each q<=14 partition the fast circle at *every* danger endpoint from both slopes and all q possible offset residues. Endpoints lie in the integer grid with modulus L=14qab. The two masks F_A,F_B at the midpoint of each open cell give the exact possible covering labels. A chosen residue set U_A covers the cell iff it meets F_A; otherwise U_B must meet F_B.

For q<=14 each F_B is empty, a singleton, or two cyclically adjacent labels (strict midpoint, arc width 1/7). Thus after choosing U_A:
- an empty mandatory F_B makes a cover impossible;
- singleton constraints force vertices;
- adjacent pairs impose edges of the q-cycle.

Minimum U_B is the forced count plus the minimum vertex cover of the remaining cycle edges. Delete every edge incident to a forced vertex. A full q-cycle costs ceil(q/2); a path of l edges costs ceil(l/2), summed over its components. This is exact, including wrap. Enlarge U_A to exactly min(x,q) labels, and U_B to min(y,q): adding labels cannot destroy a cover. Thus a lower bound on the minimal number of B labels strictly above min(y,q) certifies **every** actual offset pattern at this q. For the numerators u, residue multiplication is a permutation because gcd(u,q)=1; the one-clock universal certificate does not depend on u.

Results:
- 36,365,550 finite core/split/slope cases (1,275 primitive slope pairs).
- 36,306,105 pass the exact weighted gap inequality directly.
- 59,445 failures reduce to 345 types and just 21 slope pairs, all a+b<=16.
- The q<=14 cycle-edge cover test removes 59,443 of these.
- Exactly two template exceptions remain: P={12,13}, (a,b)=(1,2), (x,y)=(5,6) or (6,5).

Neither exception actually survives. Use q=7, t0=u/7 with u a unit; both core speeds are safe for every unit. Each cluster misses at least one residue, hence has an open full 1/7-wide cell around that missing center, regardless of any other missing cells. Let the two missing centers in unscaled phase coordinates be r/7,z/7. The signed center of b I1-a I2 after multiplying the original offset residues by u is u(2r-z)/7 modulo1. If 2r-z=0 mod7, every unit works. Otherwise choose a unit making this center congruent to 1/7 or -1/7; its distance to the nearest integer is then strictly less than half the interval length 3/14. Thus a common fast phase exists. This resolves the last two cases, with no extra denominator. Directly checked on all 294 full-size pairs of residue subsets at q7; zero failures over the three reflected unit numerators. (Allowing fewer residues only improves clearance.)

## 3. Uniform physical conductor

At the selected q<=23 choose s0 at the midpoint of an uncovered elementary cell, now using both full endpoint grids with L=14qab. The elementary cell width is at least 1/L. In the first/second cluster the nearest phase boundary is at distance at least a/(2L) or b/(2L) in the corresponding phase. Every core speed has slack at least 1/(14q), by integrality at the rational t0. Let j be nearest integer to Tt0-s0, and take t=(j+s0)/T. Then Ts=s0 is NOT the equation; the actual equation is Tt=j+s0, and |t-t0|<=1/(2T). At this t each fast phase has the same s0, while each offset phase changes by at most D/(2T). Therefore all speeds are strict as soon as

    T > max(7q max(P), L D / a)
      = max(7q max(P), 14 q b D),

which is bounded by the asserted max(2093,322bD). This is an explicit rational phase (its denominator divides 2LT) and handles moving offset palettes subject to the linear bound. An optional common drift center c replaces D/a above by max_i |e_i/a+c| and max_j |f_j/b+c| with T replaced by T-c, using the moving target s0+c(t-t0). The theorem does not need that optimization.

## 4. Exact finite certificate (standalone JS)

The following is the full decisive census; all endpoint tests use integers. The apparent two exceptions are proved directly in §2 rather than requested from an unbounded search.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(a,b)=>(a%b+b)%b;
function pc(x){let n=0;while(x){x&=x-1;n++}return n}
let cores=Array.from({length:14},()=>[]);
for(let m=1;m<8191;m++){
 let P=Array.from({length:13},(_,i)=>i+1).filter(v=>m>>(v-1)&1), Q=0;
 for(let q=2;q<=23;q++)for(let u=1;u<=q/2;u++)
  if(gcd(u,q)==1&&P.every(v=>14*Math.min(u*v%q,q-u*v%q)>q)){Q|=1<<q;break}
 if(!Q)throw Error("no clock");
 cores[13-P.length].push({m,Q});
}
const gap=(q,k)=>7*Math.ceil(q/Math.min(q,k))-q;
let failed=[],total=0,bad=0;
for(let k=7;k<=12;k++){
 for(let c of cores[k]){
  if(!Array.from({length:22},(_,i)=>i+2)
       .some(q=>(c.Q>>q&1)&&91*gap(q,k)>=7*q))throw Error("large slope");
 }
 for(let x=1;x<k;x++)for(let a=1;a<91;a++)for(let b=a+1;a+b<=91;b++){
  if(gcd(a,b)>1)continue;
  let y=k-x,Q=0;
  for(let q=2;q<=23;q++){
   let A=gap(q,x),B=gap(q,y);
   if(A>0&&B>0&&b*A+a*B>7*q)Q|=1<<q;
  }
  let n=cores[k].filter(c=>!(Q&c.Q)).length;
  total+=cores[k].length;bad+=n;if(n)failed.push({k,x,y,a,b,Q});
 }
}
function minB(a,b,q){
 const L=14*q*a*b,F=(1<<q)-1,es=new Set([0,L]);
 for(let v of [a,b])for(let r=0;r<q;r++)for(let j=0;j<v;j++)for(let sign of [-1,1])
  es.add(mod((14*q*j-14*r+sign*q)*(L/(14*q*v)),L));
 let pts=[...es].sort((a,b)=>a-b),G=new Map;
 for(let i=1;i<pts.length;i++){
  let p=pts[i]+pts[i-1],den=2*L;
  let [A,B]=[a,b].map(v=>{let m=0;for(let r=0;r<q;r++){
   let z=mod(v*p+r*(den/q),den);if(14*Math.min(z,den-z)<den)m|=1<<r;
  }return m});
  let o=G.get(A)||[0,0,0];
  if(!B)o[2]=1;else if(!(B&(B-1)))o[0]|=B;
  else {let found=false;for(let i=0;i<q;i++)if(B===((1<<i)|(1<<((i+1)%q)))){
    o[1]|=1<<i;found=true;break;
  }if(!found)throw Error("not adjacent")}
  G.set(A,o);
 }
 let bank=Array(q+1).fill(q+1),data=[...G];
 for(let A=0;A<=F;A++){
  let n=pc(A);if(bank[n]===0)continue;
  let u=0,e=0,impossible=false;
  for(let [x,o] of data)if(!(x&A)){
   if(o[2]){impossible=true;break}u|=o[0];e|=o[1];
  }
  if(impossible)continue;
  e&=~(u|((u>>1)|((u&1)<<(q-1))));
  let m=pc(u);
  if(e===F)m+=Math.ceil(q/2);
  else if(e){
   while(e&(1<<(q-1)))e=((e<<1)&F)|(e>>(q-1));
   let run=0;for(let j=0;j<q;j++){
    if(e>>j&1)run++;else{m+=Math.ceil(run/2);run=0}
   }
  }
  bank[n]=Math.min(bank[n],m);
 }
 return bank;
}
let cache=new Map,remaining=[];
for(let f of failed){
 let Q=f.Q;
 for(let q=2;q<=14;q++){
  let key=[f.a,f.b,q].join(",");
  if(!cache.has(key))cache.set(key,minB(f.a,f.b,q));
  if(cache.get(key)[Math.min(f.x,q)]>Math.min(f.y,q))Q|=1<<q;
 }
 for(let c of cores[f.k])if(!(Q&c.Q))
  remaining.push([c.m,f.a,f.b,f.x,f.y]);
}
if(total!==36365550||bad!==59445||failed.length!==345||
 JSON.stringify(remaining)!==JSON.stringify([[6144,1,2,5,6],[6144,1,2,6,5]]))
 throw Error(JSON.stringify({total,bad,types:failed.length,remaining}));
console.log({total,bad,types:failed.length,banks:cache.size,remaining});
```

The pair-mask cycle reducer is a finite exact proof; its q-by-q endpoint counts do not require checking arbitrary integer speeds.

## Historical roots and methodological limits

- [Gauss cyclic interval exact distance budgets](https://github.com/eliottcassidy2000/math/commit/dd85da311b2285f883968955b9dfa4be59c5907f): encode physical interval endpoints as marked graph constraints, instead of scalar gaps alone. Here a residual cyclic vertex-cover budget suffices for the second cluster.
- [Gilbreath one-short-gap exact CRT shift classes](https://github.com/eliottcassidy2000/math/commit/5f09b64337e7c48a169846b6925348145b0c8ac0): a balanced gap plus exact modular shift classes, not balancing alone. Our last two core profiles are repaired by a unit transform on the seven-grid.
- [Project Zeros circular gluing sweep and laminar DP](https://github.com/eliottcassidy2000/math/commit/aad55395998d75a134bd1f8a895f48e061ebab93): split at literal endpoints, keep the joint gluing signs, and exploit a restricted overlap graph. The q<=14 second cluster overlap here degenerates to a cycle vertex-cover problem.
- Klein's [23-clock linear supply](https://github.com/eliottcassidy2000/each-problem/commit/efce3986e448e162f9e5aeac3ba7b9fea92d8a24) and S151's [critical affine endpoint register](https://github.com/eliottcassidy2000/each-problem/commit/04f9960f3eb166c737807f2dc97d5cd259bc0eb7) are the two directly combined mechanisms. The proof is for exactly two common-slope clusters (and earlier one-slope closure), not unrestricted multiple slopes, no-core configurations, or all finite conductor leftovers. It supplies a strict physical aperture without claiming the global LRC14 or a positive gK8 moment theorem.
