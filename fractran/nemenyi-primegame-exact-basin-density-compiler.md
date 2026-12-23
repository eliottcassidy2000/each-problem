# Exact finite-depth PRIMEGAME basin densities and existence of limiting densities

Archive S129 [periodic point classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session129_primegame_tournament_partition_20261031/periodic_density/README.md) gives all least-period 2 and 6 points, but explicitly leaves eventual basin density open. We prove natural density *exists* for both basins, give exact finite-depth computations, and retain the first-eligible priority guards. This does not decide basin membership for arbitrary input.

## General density lemma

For a finite prime alphabet P, every property determined exclusively by the active exponent vector e=(v_p(N))_(p∈P) has a natural density:

    ρ(E)=Σ_{e∈E} ∏_{p∈P}(1−1/p)p^(−e_p).

No effective description of E is needed for existence. For fixed e, the density formula is just CRT. Truncate to all e_p<H, a finite set of disjoint cylinders. Missing integer density is at most Σ_p p^(−H), uniformly in the cutoff N (indeed each bad coordinate occupies multiples of p^H). The same tail bound holds for the displayed product weights. Send H→∞ and squeeze lower/upper densities.

Since outside primes are spectators for PRIMEGAME, eventual entry into a specified least-period class depends only on the ten active exponents. Their actual labels, not just total Ω, matter. Thus both basin densities exist, and are limits of their increasing t-step preimage densities by monotone convergence of the nonnegative series. Each is lower semicomputable via the following exact finite box compiler. The complementary escaping set also has a natural density, but this proof supplies no numeric convergence rate in t or exact limiting value.

## Exact rectangular preimage compiler

A box is a product of integer intervals [l_p,h_p], h allowed +∞. The archive's period2 phases are 11M/13M with forbidden support M at primes3,7,13,17,19,23,29. They give two boxes. Period6 base phases are 4301,17765,16302,9867,8671,23023 times X with forbidden X primes3,5,7,17,29 and NOT(2|X and 19|X). Split that last condition disjointly into v2(X)=0, or v2(X)≥1 and v19(X)=0. This gives twelve boxes, initially disjoint by the archive uniqueness theorem.

For a reduced fraction a_j/d_j let g_j=v(d_j), Δ_j=v(a_j)−v(d_j). Its selected domain is e≥g_j minus every earlier selected domain (equivalently fail every earlier denominator guard). Build a disjoint box partition by starting with the nonnegative orthant and splitting each remaining box at the first insufficient coordinate of the next denominator guard, in fixed prime order. The satisfied intersection selects the current rule; its disjoint failure pieces proceed onward. For every output box B, its preimage through rule j is (B−Δ_j) intersected with that rule's disjoint guard boxes and nonnegative orthant. Disjointness survives because the map is deterministic and the output boxes are disjoint.

Each box has exact rational density

    ∏_p [p^(−l_p)−p^(−h_p−1)],

with the second term zero when h_p=∞. Add over boxes. Since the periodic classes are forward invariant, t-th preimages are exactly states entering by time t.

## Results (exact rational arithmetic, displayed rounded)

The numbers of boxes and corresponding densities for both least-period basins entering by t are:

    t  period2 boxes  density          period6 boxes  density
    0      2          .0728987183547       12          .000246834798626
    1     18          .276333422276       26          .000366270420046
    2     35          .314990612006       56          .000440094456256
    3     66          .324893546976      112          .000514737974573
    4    120          .331397980826      212          .000579177104785
    5    207          .348333923547      379          .000610681693058
    6    338          .359653241742      650          .000636767680382
    7    542          .367225117695     1070          .000683234772918

At t=1 the exact ratios are 11117592576/40232529545 and 53771213900672/146807415935905725. At t=7 the exact ratios are 37197193345682743760562642588704219136/101292617398201464775731658965347374525 and 5050053736339198931346704248713949752237446/7391388636110549502122772658244212007023886325. Thus **more than 36.79 percent** of positive natural inputs already enter one of the two cycle families by update seven; the periodic-point density alone was about 7.3146%. These are rigorous lower bounds on the infinite basins, not a prediction that the current slope persists.

## Standalone exact replay (JavaScript)

```js
const P=[2,3,5,7,11,13,17,19,23,29];
const R=[[17,91],[78,85],[19,51],[23,38],[29,33],[77,29],
 [95,23],[77,19],[1,17],[11,13],[13,11],[15,2],[1,7],[55,1]];
const fact=n=>P.map(p=>{let v=0;while(n%p===0){n/=p;v++}return v});
const box=()=>P.map(()=>[0,Infinity]);
function ix(a,b){let c=a.map(([l,h],i)=>
 [Math.max(l,b[i][0]),Math.min(h,b[i][1])]);
 return c.some(([l,h])=>l>h)?null:c}
function cut(B,i,l,h){let a=box();a[i]=[l,h];return ix(B,a)}
const d=R.map(([a,b])=>fact(b));
const delta=R.map(([a,b])=>fact(a).map((v,i)=>v-fact(b)[i]));
let remaining=[box()],guards=[];
for(let j=0;j<R.length;j++){
 let yes=[],no=[];
 for(let b of remaining){
  let c=b;
  for(let i=0;i<P.length&&c;i++)if(d[j][i]){
   let n=cut(c,i,0,d[j][i]-1);if(n)no.push(n);
   c=cut(c,i,d[j][i],Infinity);
  }
  if(c)yes.push(c);
 }
 guards.push(yes);remaining=no;
}
if(remaining.length)throw Error("guard partition incomplete");
function pre(B){
 let C=[];
 for(let b of B)for(let j=0;j<R.length;j++){
  let a=b.map(([l,h],i)=>[Math.max(0,l-delta[j][i]),h-delta[j][i]]);
  if(a.some(([l,h])=>l>h))continue;
  for(let g of guards[j]){let v=ix(a,g);if(v)C.push(v)}
 }
 return C;
}
let a=[], b=[];
for(let n of [11,13])a.push(fact(n).map((v,i)=>
 [v,[3,7,13,17,19,23,29].includes(P[i])?v:Infinity]));
for(let n of [4301,17765,16302,9867,8671,23023]){
 let f=fact(n),c=f.map((v,i)=>[v,[3,5,7,17,29].includes(P[i])?v:Infinity]);
 b.push(cut(c,0,f[0],f[0]),cut(cut(c,0,f[0]+1,Infinity),7,f[7],f[7]));
}
function mass(B){
 let max=P.map((_,i)=>Math.max(...B.map(b=>Number.isFinite(b[i][1])?b[i][1]+1:b[i][0])));
 let M=P.reduce((x,p,i)=>x*BigInt(p)**BigInt(max[i]),1n), N=0n;
 for(let b of B){let n=1n;for(let i=0;i<P.length;i++){
  let [l,h]=b[i],p=BigInt(P[i]);
  n*=p**BigInt(max[i]-l)-(Number.isFinite(h)?p**BigInt(max[i]-h-1):0n);
 }N+=n}
 let gcd=(x,y)=>y?gcd(y,x%y):x,g=gcd(N,M);
 return [(N/g).toString(),(M/g).toString(),B.length];
}
for(let t=0;t<=7;t++){console.log(t,mass(a),mass(b));if(t<7){a=pre(a);b=pre(b)}}
```

Three archive roots: S126 showed actual size-weighted survivor counts differ from quotient types; S70 named selector modulus prices priority and dead rules; S124 renewal frontier shows how a finite prefix distribution can have a genuine limit without arbitrary plateau extrapolation. Here the summable spectator-exponent tail proves existence of the limit even for a basin whose individual membership remains unknown. No general FRACTRAN termination theorem follows.

## Successor credit

The later [S135 total basin decider](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session135_fractran_tm_structure_20261101/primegame_machine/THEORY.md) already establishes existence and polynomial computability of the eventual basin densities, as well as complete membership decision. Credit S135 for those stronger results. The general finite-prime density lemma and depth-specific exact guard-box census here are independent reproductions/refinements. See [S135 numerical basin enclosure](./nemenyi-primegame-certified-eventual-basin-enclosure.md) for actual eventual-basin intervals.
