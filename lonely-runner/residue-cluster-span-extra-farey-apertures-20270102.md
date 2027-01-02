# Residue-cluster span aperture: resonances beyond the small-denominator Farey bank

Transfer 2530, actual index 2266/raw 2269, [KPS S32 source](https://github.com/eliottcassidy2000/math/commit/d598e89243a649d895fc2c1bed51d8b9a6a5ff15). Actual diff read: the source reports finite numerical resonant-neighborhood witness floors and acknowledges the analytic width gap. The [earlier uniform span collar theorem](https://github.com/eliottcassidy2000/each-problem/commit/a8f631e5ec6dea0537f72e7476105db0e73f674f) already proves a generic width. Here we sharpen it using actual residue fibers and capture additional denominators b>=q. We do not infer the numerical uniform floor or unrestricted LRC.

## Exact cross-gap sum

Let E be distinct integral offsets normalized by translation to min E=0, max E=W>0. Let G(t) be their largest circular gap and q>=2. For each integer denominator b>=1, define

- r_b = number of occupied E residue classes mod b;
- S_b = sum, over those classes, of the span (max-min) of the actual offset fiber.

For a reduced a/b, and |h|<1/(bW), points belonging to each residue class remain in a separate one-sided cluster around its center at a/b. Indeed the full displacement range is [0,Wh] for h>0 and [Wh,0] for h<0, shorter than 1/b, while different centers are at least 1/b apart. Inside each cluster its extreme points are separated by precisely |h| times its fiber span. The r_b empty cross gaps separating the clusters therefore have EXACT total length

1 - |h| S_b.

Thus G(a/b+h) >= (1-|h|S_b)/r_b. This holds even if the actual residues are not consecutive or the order of fibers depends on the unit a.

In particular, whenever r_b<q, define

R_b = min(1/(bW), (1-r_b/q)/S_b),

taking the second term infinite if S_b=0. Then every point in the open collar |h|<R_b is STRICTLY wide (G>1/q). For b<q this is never narrower than the previous radius (1/b-1/q)/W: use S_b<=r_b W and r_b<=b. The new radius depends on residue fibers rather than the single span; r_b<q may also occur at denominators b>=q, absent from the original bank.

## An enlarged globally disjoint bank

Take any B with 1<=B<=W/2, and retain all b<=B with r_b<q. Their collars are pairwise disjoint: distinct reduced fractions modulo one have circular separation at least 1/(bd), while R_b+R_d<= (b+d)/(bdW)<=1/(bd). Consequently the exact measure of the certified union is

M = 2 sum_{b<=B:r_b<q} phi(b) R_b.

This lower-bounds the actual strict-wide probability. The primitive gcd normalization can be made before calculating this bank, since common dilation preserves total mass. The theorem furnishes a width depending on actual support, NOT a q-uniform positive floor independent of W.

### Worked example

Take q=5, E={0,1,6,7,12,13}, W=13, B=6. The six radii are (4/65,1/40,1/40,1/120,1/65,1/78). In particular b=5 has four occupied residues and b=6 only two. The certified mass is 25/52 (about .481), compared to the generic denominator-below-five mass 44/195 (about .226). Both are lower bounds; the new marked bank more than doubles the guarantee.

## Intersection with outsiders

On each certified symmetric collar, the [marked Möbius comb](https://github.com/eliottcassidy2000/each-problem/commit/a8f631e5ec6dea0537f72e7476105db0e73f674f) still computes outsider mass when b<q. At b>=q, the same antiderivative can be applied literally to each unit center; the simplification assuming disjoint bad phases np<1 must NOT be extended unchanged. A universal elementary alternative uses that the bad indicator ||v t||<1/(2q) has mean 1/q and an interval discrepancy at most (1/q)(1-1/q)/v. Thus if C=sum phi(b) over retained denominators and outsiders v_i are positive,

measure(certified union intersect all outsider-safe sets)
>= (1-r/q) M - C(1/q)(1-1/q) sum_i 1/v_i.

No independence assumption, but positivity still depends on scale and r<q. The new radii are one additional source of slack, not a general proof of the historical claim.

## Exact checks

Enumerate primitive supports of span W<=13, q=3..8 and all eligible b<=W/2; at six interior rational offsets of each collar compare the literal circular gaps in integer coordinates. Results: 8110 primitive banks; 2370816 exact gap comparisons; 14056 extra-denominator cases b>=q; 156120 improved old-denominator radii. The proof covers the entire collars, not just test points.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let banks=0,checks=0,extra=0,improved=0;
for(let W=2;W<=13;W++)for(let mask=0;mask<2**(W-1);mask++){
 let E=[0,W];for(let j=1;j<W;j++)if(mask>>(j-1)&1)E.push(j);if(E.reduce(gcd,0)!==1)continue;banks++;
 for(let q=3;q<=8;q++)for(let b=1;b<=Math.floor(W/2);b++){let C=new Map();for(let e of E){let r=e%b;let z=C.get(r)||[e,e];z[0]=Math.min(z[0],e);z[1]=Math.max(z[1],e);C.set(r,z)}
 let r=C.size,S=[...C.values()].reduce((s,[a,z])=>s+z-a,0);if(r>=q)continue;let u=1,v=b*W;if(S&&(q-r)*v<q*S){u=q-r;v=q*S}
 if(b>=q)extra++;else if(u*b*q*W>v*(q-b))improved++;
 for(let a=0;a<b;a++)if(gcd(a,b)===1)for(let z of [-3,-2,-1,1,2,3]){
 let D=4*b*v,A=4*a*v+b*u*z,T=E.map(e=>((e*A%D)+D)%D).sort((x,y)=>x-y),G=D+T[0]-T.at(-1);for(let j=1;j<T.length;j++)G=Math.max(G,T[j]-T[j-1]);if(q*G<=D)throw Error(JSON.stringify({E,q,b,a,z,G,D,u,v}));checks++;
 }
 }
}
return{banks,checks,extra,improved}
```

Archive connections: [anchored spread residual](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [radius versus pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). The [sharp primitive covering-defect threshold](https://github.com/eliottcassidy2000/each-problem/commit/475a65f370495f08753f18508dd7125c23365443) is complementary: named marks and actual fibers survive where coarse unmarked quantities do not.
