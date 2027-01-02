# Reflection exclusion and disjoint Farey collars for anchored sector coverage

Transfer 2525, reconciled index 2261 (raw 2264), KPS June 22 S31b. Actual source [HYP2839 cardinality/monotonicity proof](https://github.com/eliottcassidy2000/math/commit/a76f1bc74ab6369ed27ed4254a68c2f8b93018a4). This is a strict geometric refinement of the elementary coverage cap, not a proof of analytic decorrelation.

## Exact reflection identity

Let E be k distinct nonnegative integer sites, including 0, with gcd 1 and span W. Divide the circle into q half-open sectors [i/q,(i+1)/q), q>=3. Let C(t) mean {et} for e in E hits every sector; p0 is its Lebesgue mass, over one period. Let D(t) mean all q sectors are hit by the NONZERO sites alone.

Away from the finite grid-wall set, reflection t -> -t permutes the nonanchor sectors by i -> q-1-i. The anchor remains in sector 0. C(t) therefore requires all sectors 1,...,q-1 to be hit by nonanchors; C(-t) requires sectors 0,...,q-2 to be hit by the original nonanchors. Their intersection is exactly D(t), almost everywhere. Consequently

2p0 = measure(C union reflected C) + measure(D).

When k=q there are only q-1 nonanchor sites, so D is empty and p0<=1/2. When k<q, even C is empty.

## A positive gap at every low-denominator rational

For any reduced a/b with 1<=b<=q-2, the entire open collar of circular radius 1/(qbW) about a/b is disjoint from the union of C and reflected C, except possibly grid-wall points (irrelevant to measure).

Proof: at a/b there are at most b residue clusters of phases, each at a multiple of 1/b. Write t=a/b+h, 0<|h|<1/(qbW). Every nonanchor displacement e h has the same sign and magnitude less than 1/(qb). Any cluster center not on a sector wall has distance at least 1/(qb) from all walls (subtract fractions with denominators b,q). Hence its entire cluster stays in a single sector. Any cluster centered on a wall shifts wholly to one side; only the anchor, fixed at zero, can add an extra sector to the zero cluster. Thus the phases occupy at most b+1<=q-1 sectors, in both t and -t. At h=0 occupancy is at most b anyway. QED.

Distinct reduced a/b,c/d are circularly separated by at least 1/(bd). The collars are disjoint because their radii sum is (b+d)/(qbdW), with b+d<=2(q-2)<qW when k>=q and W>=q-1. Their total measure is

L = 2/(qW) sum_{b=1}^{q-2} phi(b)/b

where a=0,b=1 contributes the wrapped collar. Therefore for k>=q,

p0 <= (1+measure(D)-L)/2.

In particular, exactly q distinct sites satisfy the strict bound

**p0 <= 1/2 - 1/(qW) sum_{b=1}^{q-2} phi(b)/b.**

Common integer dilation preserves the mass (Haar measure), so W can always be the primitive span. For q=7 the total totient weight is 1+1/2+2/3+2/4+4/5=52/15; the gap below one half is at least 52/(105W). This does not extend the q-site half cap unchanged to q+1 sites: the actual all-nonanchor cover term is needed.

## Exact replay

The following integer-arithmetic V8 script tests all primitive q-site supports in span <=12, q=3,...,9, at six interior rational offsets of every collar. It returns 3716 banks and 208278 simultaneous exclusion comparisons. The theorem itself covers the entirety of the open collars by the cluster proof, not just these points.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let banks=0,checks=0;
for(let q=3;q<=9;q++)for(let W=q-1;W<=12;W++)for(let mask=0;mask<2**(W-1);mask++){
 let E=[0,W];for(let i=1;i<W;i++)if(mask>>(i-1)&1)E.push(i);if(E.length!==q||E.reduce(gcd,0)!==1)continue;banks++;
 for(let b=1;b<=q-2;b++)for(let a=0;a<b;a++)if(gcd(a,b)===1)for(let z of [-3,-2,-1,1,2,3]){
 let D=4*q*b*W,A=4*q*W*a+z,occ=new Set(E.map(e=>Math.floor(q*((e*A%D+D)%D)/D))),rev=new Set(E.map(e=>Math.floor(q*((-e*A%D+D)%D)/D)));if(occ.size===q||rev.size===q)throw Error("collar");checks++
 }
}
return {banks,checks}
```

## Relation to earlier work

- [Near-equality phase aperture](https://github.com/eliottcassidy2000/each-problem/commit/719ea202de7a1a729bff2414bfd2f193ad102be8): complete residues at denominator q mark the opposite, maximally spread configuration.
- [Rotating-grid discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/aac96b2601b223ae9f7a3c31b9512889c54229b1): rotation averages gap slack but the anchored reflection identity retains the named zero sector.
- [Low-denominator outsider comb](https://github.com/eliottcassidy2000/each-problem/commit/a8f631e5ec6dea0537f72e7476105db0e73f674f): low-denominator windows again give uniform quantitative mass from literal sector geometry.
- [Primitive independent wrap separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [named phase fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [anchored residual](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4).

The additional D mass is a marked higher-order statistic; bounding it uniformly for k>q is a separate task. No unrestricted Lonely Runner result.
