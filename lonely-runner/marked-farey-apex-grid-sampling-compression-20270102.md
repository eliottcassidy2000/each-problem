# Exact apex-grid sampling on a marked Farey collar bank

Transfer 2532, actual 2268/raw 2271, [KPS S33 source](https://github.com/eliottcassidy2000/math/commit/677edc012fe6ac2684accf0cf0cf95dd6be525c4). Actual diff read: the interval-count sampling converter is sound, but the reported numerical q-uniform witness floor and full general closure are not established here. We give an exact, compressed converter for the structured collar subbank, rather than counting every individual interval as a separate error.

## Exact sample count

For positive integer V and real shift alpha sample t_j=(j+alpha)/V mod 1, j=0,...,V-1. For every chosen denominator b, take a common radius R_b in (0,1/2) around each reduced a/b. Assume the open collars in the bank are disjoint. Let N_b be the number of sample points in the denominator-b collars.

For x real, r>0 define L(x,r)=ceil(x+r)-floor(x-r)-1, the exact number of integers in (x-r,x+r). In particular its discrepancy from 2r is at most 1, including the strict boundary cases.

**N_b = sum_{d|b} mu(b/d) g L(n alpha,n V R_b), where g=gcd(V,d), n=d/g.**

Proof: an original mark a/b sees exactly L(V a/b-alpha,V R_b) sample points (lifting j freely across the circle is unambiguous since R_b<1/2). Möbius inversion converts reduced a/b into complete d-grids. Under multiplication by V/d the latter consist of n distinct equally spaced residues, each repeated g. Then

sum_{j=0}^{n-1} L(j/n-alpha,V R_b)=L(n alpha,n V R_b),

since multiplying inequalities by n turns the collection of integers n k-j, for integer k and 0<=j<n, into a single bijective copy of the integers; L is even in its first argument. This exact formula includes collisions with open endpoints and does not require the shift to avoid walls.

## Compressed three-gap sampling converter

If M=2 sum_b phi(b) R_b is the exact mass of the disjoint collar bank, then

|N-VM| <= sum_b sum_{d|b}|mu(b/d)| gcd(V,d).

Take the minimum of this and the ordinary interval-count bound sum_b phi(b). For V coprime to every b<=B the new right side is at most

sum_{b<=B} 2^(omega(b)) = sum_{d<=B}|mu(d)| floor(B/d) <= B H_B,

with omega the distinct prime count and H_B the harmonic sum. The exact floor formula is valid for arbitrary V, including noncoprime clocks; the simplified bound is not.

For the generic [disjoint Farey collar bank](https://github.com/eliottcassidy2000/each-problem/commit/a8f631e5ec6dea0537f72e7476105db0e73f674f) R_b=(1/b-1/q)/W, b<q, W>=q-1, the mass M is asymptotically (6q/pi²+O(log q))/W. Thus for coprime V the sufficient grid height for hitting the bank is O(W log q), rather than O(W q) from counting each of the Theta(q²) intervals separately. The exact test is sharper at any fixed q and V, since it returns N itself; for small q the plain interval bound may be better. The same converter directly accommodates [residue-cluster adapted radii](https://github.com/eliottcassidy2000/each-problem/commit/be7ec0ed4f026b7bb07a897ac0b81fa7158a272f), including extra large denominators.

This certifies a sample in the wide-gap collars, NOT necessarily in their intersection with every outsider safety mask. Correlated outsider survival needs additional exact counting; replacing this by independent probabilities would be unjustified. The theorem only compresses the raw collar sampling step of the source's converter, not all three nodes.

## Exact tests

Compare the compressed formula with every reduced unit center and strict endpoint-aware integer count for q=2..18, every smaller b, four widths, eight grids and four shifts. Verify the discrepancy inequality. Result: 19584 exact comparisons, including 57 literal integral-boundary events.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function mu(a){let m=1;for(let p=2;p*p<=a;p++)if(a%p===0){a/=p;m=-m;if(a%p===0)return 0;while(a%p===0)a/=p}return a>1?-m:m}
function oc(x,r,D){return Math.ceil((x+r)/D)-Math.floor((x-r)/D)-1}
let checks=0,boundary=0,extra=0;
for(let q=2;q<=18;q++)for(let b=1;b<q;b++)for(let W of [q-1,q,2*q,17+q])for(let V of [1,2,3,5,7,13,31,61])for(let [h,l] of [[0,1],[1,2],[1,3],[2,5]]){
 let L=q*b*W*l,R=(q-b)*V*l,X=h*q*b*W,direct=0,compressed=0,phi=0,err=0;
 for(let a=0;a<b;a++)if(gcd(a,b)===1){let z=V*a*L/b-X;direct+=oc(z,R,L);phi++;if((z+R)%L===0||(z-R)%L===0)boundary++}
 for(let d=1;d<=b;d++)if(b%d===0){let m=mu(b/d),g=gcd(V,d),n=d/g;compressed+=m*g*oc(n*X,n*R,L);err+=Math.abs(m)*g}
 if(direct!==compressed||Math.abs(direct*L-2*R*phi)>L*err)throw Error(JSON.stringify({q,b,W,V,h,l,direct,compressed,err}));checks++;
}
return{checks,boundary}
```

Related: [all-denominator outsider clipping](https://github.com/eliottcassidy2000/each-problem/commit/ea41591588189bfff9faace1926eeb6c1a680580) is the continuous counterpart, where integration replaces L by a periodic antiderivative; [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [named endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The central principle is arithmetic grouping of sample marks before error estimation.
