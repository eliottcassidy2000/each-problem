# Exact eventual reflected digit-cube Hilbert polynomial (S5986)

Source: [998001 proof workshop, including conductor and bottom-strip count](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_998001_proof_transfer_workshop_20261209/README.md). Adjacent [digit-power period/carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_998001_digit_power_period_carry_20261209/README.md) and [synchronized basin cones](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_998001_synchronized_basin_cones_20261209/README.md). The workshop left the global constant open.

**Theorem.** For strings of exactly k decimal digits (leading zeros included), the number of distinct pairs (sum of digit cubes, sum of cubes of reflected digits) is exactly

`4398 k² − 39446 k − 58200`

for every integer k ≥ 100,000,000. This explicit safe onset is deliberately conservative, not the least stabilization index. The result counts outputs, not strings. It uses the archived constructive conductor, not an extrapolation from polynomial fitting.

## Finite-strip gluing

Let v_d=(d³,d(9−d)/2), P=conv(v_d); reflected total is 729k−C−54U for (C,U) in kP. The archived conductor (195,30901,1446)+cone(P) means every missing point lies in at least one of ten fixed-width facet strips. Use only this one conductor, not its reflection, to avoid a choice-dependent cover. In clockwise digit order each oriented edge vector is g(u,v), gcd(u,v)=1; choose integers a,b with au+bv=1. At edge starting (x,y), coordinates are h=v(C−kx)−u(U−ky), t=a(C−kx)+b(U−ky). Its strip is 0≤h<cap with cap the height of the conductor. Inverse coordinates: C=kx+ut+bh, U=ky+vt−ah.

For each strip height h and tangent residue s mod g, discard the two zero-height digits. Every finite remaining word has length l≤L=floor((cap−1)/min positive digit height), tangent t=s+gq, and extends by face endpoint digits to the entire interval q≤Q≤k−(l−q). Store only A=min q and B=min(l−q), over words of this same height and residue. Both minima obey an acyclic DP: adding a digit of height dh and tangent z takes s to s'=(s+z) mod g, adds floor((s+z)/g) to A and 1−floor((s+z)/g) to B. Start A=B=0 at (0,0); absent states infinite. The two minima need not be realized by the same word. Nevertheless all their intervals overlap once k≥2bnd+L, with bnd=1+ceil(L max|digit tangent|/g), since |q|≤bnd, l−q≤L+bnd. Hence the union is exactly [A,k−B]. This is the same two-extrema gluing principle as the old bottom 73 layers, now for every facet and every residue.

The polygon row [lo,hi] in tangent coordinates is found by imposing all ten halfplanes. The deficit in any integer row interval is its length minus the sum, over reachable residues, of sizes of intersections of [A,k−B] with [ceil((lo−s)/g),floor((hi−s)/g)]. For intersection with another strip also impose its upper height cap−1. Only adjacent strips need be subtracted and there are no triple overlaps for the stated k.

### Why the two evaluations give the polynomial for ALL later k

For a second edge j write its height in this chart as c k + d t + e h. Here c≥0 and c+dg≥0, since both endpoints of the first edge belong to P. For d≠0 put D=max_j(ceil((|e|(cap−1)+cap_j)/|d|)+2). The two adjacent edges supply bounds at the two ends, so the polygon row lies in [−D,kg+D] and contains [D,kg−D]; lower bounds are maxima of affine functions of slope ≤0, upper bounds minima of affine functions of slope ≥g. At k=K=10^8 the replay checks lo(k+1)=lo(k), hi(k+1)=hi(k)+g for each row. More directly, for all k≥K the *nonadjacent* heights throughout [−D,kg+D] exceed their caps, by the strictly positive lower bound K min(c,c+dg)−|d|D−|e|(cap−1)−cap_j (see table). Therefore only the two adjacent inequalities can determine the bounds, and those have exactly slope 0 or g. Their upper cap inequalities confine the pairwise overlap to [−D,D] or [kg−D,kg+D], respectively. They cannot intersect for kg>2D. All reachability intervals meet the central row because Kg−2D−g(2bnd+L+3)>0. At the left end B is irrelevant; at the right end A is irrelevant. A reached residue's deficit is therefore constant under k→k+1, and an unreached residue contributes exactly one additional missing point. Each adjacent overlap count is independent of k: translate the right overlap by g for each increment, and keep the left fixed. Thus the exact integer DP counts below are valid as affine polynomials, not numerical fits.

| edge | cap | g | slope | constant of strip deficit | overlap deficit counted once | D | safety margin |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 122158 | 1 | 649 | 3410962 | 5907852 | 37705 | 92795911 |
| 1 | 87456 | 1 | 397 | 3485197 | 1748533 | 31839 | 94783763 |
| 2 | 57143 | 1 | 598 | 1262497 | 1123002 | 29767 | 97856829 |
| 3 | 37069 | 1 | 696 | 871138 | 810574 | 2389 | 99982430 |
| 4 | 504 | 61 | 766 | 701936 | 839077 | 85113 | 6099129738 |
| 5 | 39338 | 1 | 696 | 924302 | 1205080 | 2554 | 99979872 |
| 6 | 61681 | 1 | 598 | 1361820 | 1885115 | 32118 | 97688681 |
| 7 | 94263 | 1 | 397 | 3756598 | 4517787 | 34319 | 94385687 |
| 8 | 131234 | 1 | 649 | 3662249 | 1818077 | 40518 | 92271166 |
| 9 | 1446 | 729 | 34399 | 476599 | 0 | 170835 | 72898865178 |

The sum of strip deficits is 39845k+19913298; pair intersections total 19855097. The true missing count is 39845k+58201. Pick/Ehrhart gives all lattice points as 4398k²+399k+1, so subtraction gives the claimed constant −58200. All calculations use exact integer-valued arithmetic within 2^53; divisions for interval endpoints are integer rounding of exact rationals with numerator/denominator safely separated from floating precision.

## Reproducible JavaScript kernel

The following is a complete independent replay once run with Node. No string enumeration at the cutoff is needed.

```js
const K=100000000, V=Array.from({length:10},(_,i)=>[i**3,i*(9-i)/2]);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const mod=(a,b)=>(a%b+b)%b;
const eg=(a,b)=>{if(!b)return [Math.abs(a),Math.sign(a),0];let [g,s,t]=eg(b,mod(a,Math.abs(b)));return [g,t,s-(a-mod(a,Math.abs(b)))/b*t]};
const F=V.map(([x,y],i)=>{let [X,Y]=V[(i+1)%10],g=gcd(X-x,Y-y),u=(X-x)/g,v=(Y-y)/g,[_,a,b]=eg(u,v);const H=([C,U],k=1)=>v*(C-k*x)-u*(U-k*y),T=([C,U],k=1)=>a*(C-k*x)+b*(U-k*y);return {i,x,y,g,u,v,a,b,cap:H([30901,1446],195),hs:V.map(z=>H(z)),ts:V.map(z=>T(z))}});
let M=[0,0],over=[0,0];
for(const e of F){
 const {i,g,cap,u,v,a,b,x,y}=e,L=Math.floor((cap-1)/Math.min(...e.hs.filter(h=>h>0))),bnd=1+Math.ceil(L*Math.max(...e.ts.map(Math.abs))/g);
 const A=new Int32Array(cap*g).fill(1e9),B=new Int32Array(cap*g).fill(1e9);
 A[0]=B[0]=0;
 for(let h=0;h<cap;h++)for(let s=0;s<g;s++){let ix=h*g+s;if(A[ix]===1e9)continue;
 for(let d=0;d<10;d++){let dh=e.hs[d];if(!dh||h+dh>=cap)continue;
 let st=s+e.ts[d],q=Math.floor(st/g),j=(h+dh)*g+st-q*g;
 A[j]=Math.min(A[j],A[ix]+q);B[j]=Math.min(B[j],B[ix]+1-q);}}
 const c=F.map(z=>[z.v*(x-z.x)-z.u*(y-z.y),z.v*u-z.u*v,z.v*b+z.u*a]);
 const D=Math.max(...c.map(([_,t,H],j)=>t?Math.ceil((Math.abs(H)*(cap-1)+F[j].cap)/Math.abs(t))+2:0));
 if(K*g-2*D-g*(2*bnd+L+3)<=0)throw Error("margin");
 for(let j=0;j<10;j++)if(![i,(i+1)%10,(i+9)%10].includes(j)){
 let [C,t,H]=c[j];if(K*Math.min(C,C+t*g)-Math.abs(t)*D-Math.abs(H)*(cap-1)-F[j].cap<=0)throw Error("nonadjacent");}
 const range=(h,k,j=-1)=>{let lo=-Infinity,hi=Infinity;
 const apply=(C,t,H,m)=>{let rhs=m-C*k-H*h;if(t>0)lo=Math.max(lo,Math.ceil(rhs/t));else if(t<0)hi=Math.min(hi,Math.floor(rhs/t));else if(rhs>0){lo=1;hi=0;}};
 for(let [C,t,H] of c)apply(C,t,H,0);
 if(j>=0){let [C,t,H]=c[j];apply(-C,-t,-H,1-F[j].cap);}return [lo,hi];};
 const deficit=(h,k,l,r)=>{if(l>r)return 0;let z=r-l+1;for(let s=0;s<g;s++){let j=h*g+s;if(A[j]===1e9)continue;z-=Math.max(0,Math.min(Math.floor((r-s)/g),k-B[j])-Math.max(Math.ceil((l-s)/g),A[j])+1);}return z;};
 let m=[0,0],o=[0,0];
 for(let h=0;h<cap;h++){
 let R=range(h,K),S=range(h,K+1);if(S[0]!==R[0]||S[1]!==R[1]+g)throw Error("row");
 m[0]+=deficit(h,K,...R);m[1]+=deficit(h,K+1,...S);
 for(let j of [(i+9)%10,(i+1)%10])if(j>i){
 o[0]+=deficit(h,K,...range(h,K,j));o[1]+=deficit(h,K+1,...range(h,K+1,j));}}
 M=M.map((x,j)=>x+m[j]);over=over.map((x,j)=>x+o[j]);
 console.log(i,m[1]-m[0],m[0]-K*(m[1]-m[0]),o[0]);
}
const slope=M[1]-M[0]-(over[1]-over[0]),constant=M[0]-over[0]-K*slope;
if(slope!==39845||constant!==58201)throw Error("deficit");
console.log([4398,399-slope,1-constant]);
```

## Structural transfer

* The Euclid S28–30 whole-class crossing and common-window reports distinguish named local geometry even when two scalar costs tie. Here the first two Hilbert coefficients similarly hide a nontrivial corner intersection term: summing individual strips without gluing is wrong by 19,855,097.
* The Ferrers digit-pair box is one-dimensional after fixing a height and residue. The interval gluing keeps two minima, not all words; it is an exact example of selective marked reconstruction.
* The 1/8 odd multiplication-table wedge and triangular residue lattices share the use of integral tangent/normal coordinates; the two-face overlap is where a local strip tariff ceases to be additive.
* The 998001 longitudinal clock provides an independent phase register, whereas the polynomial here is for unordered moment outputs. It cannot establish a claim about prime adjacency, Collatz or an absolute shtuka.
