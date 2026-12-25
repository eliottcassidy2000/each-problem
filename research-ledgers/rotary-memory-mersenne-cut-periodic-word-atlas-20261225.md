# Mersenne quantizer cut atlas = periodic binary words
Companion to [adjacent quantizer cascade](https://github.com/eliottcassidy2000/each-problem/commit/a8c030759bfece0078f448742dc231c4ce24c57f), [two-grid forest](https://github.com/eliottcassidy2000/each-problem/commit/467eb79f280493dc62a5591dee6cd6886287275a), and [folded variance](https://github.com/eliottcassidy2000/each-problem/commit/b96f31e5b76b7946d862dc9825c936c174bc40f0).
For d-bit uniform endpoint quantization on [0,1], the number of gaps between levels is a_d=2^d-1; its cuts are (2j+1)/(2a_d), 0<=j<a_d. For odd a, each cut has an odd numerator, and doubling modulo one maps its a cuts bijectively onto {j/a:0<=j<a}. More importantly, for any finite set of odd a, doubling is injective on the union of all cut sets: two distinct points with the same image differ by 1/2, which changes the parity of the numerator in every odd common denominator. Thus the entire union of Mersenne quantizer cuts for depths d∈D is bijective to the set of periodic binary fractions whose minimal doubling period divides a member of D. The doubling map on the image is the actual rotation of the repeating binary word. Use the canonical zero expansion, omitting the all-one representation of 1.

For all depths 1..k, the increment at exactly depth r is P_r=sum_{h|r} μ(r/h) (2^h-1). For r>1 this equals the number of primitive binary words of length r; r=1 contributes one (zero) rather than two. Divide by r to count primitive rotation orbits. This is the actual Möbius inversion of the quantizer cut sets, not analogy: gcd(2^r−1,2^s−1)=2^gcd(r,s)−1.
Through depth 8 the increments are 1,2,6,12,30,54,126,240; the union has 471 cuts, 472 joint cells. Depths 3,4,5 alone (7,15,31 gaps; 8,16,32 levels) have 51 cuts and 52 cells, because all pairwise gcds are 1. Depths 3,4,5,6 have 105 cuts and 106 cells: intersection with the new depth-six cuts includes all seven depth-three cuts and the three depth-two cuts (inside depth four), intersecting at the shared central cut. Thus new depth-six contribution is 63-(7+3-1)=54. The total cuts equal 105=7·15=21·5=T14, but those latter equalities are numerical identities, not a shared mechanism.

## Exact simultaneous marginal recovery 
Let C be the ordered union of cuts of any finite collection of scalar quantizers. The joint outcome cells are its |C|+1 intervals, with one joint label per interval. Given the marginal mass per output level for each quantizer, compute the prefix mass before each cut by summing that quantizer's levels. Thus every unique joint cell mass is a difference of consecutive known prefixes (include the endpoints 0,total). This integer left-inverse proves that the column matrix of all marginal incidences has full column rank over every field, and all surviving Smith factors 1. Unlike the unconstrained Cartesian tensor, scalar monotone support has no nontrivial zero-marginal trade. Repeated cut observations give precisely the consistency test that their prefix masses agree. Nonnegative compatible marginals also need the globally ordered prefix sequence to be nondecreasing. The result extends the two-grid forest to arbitrary many grids without assuming a tree representation. A general three-partite table can have a signed 2×2×2 checkerboard trade, but none on this ordered one-dimensional support.

Here is the exact integer replay, using a common denominator for the chosen cuts:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a
for(const ds of [[3,4],[3,4,5],[3,4,5,6],[1,2,3,4,5,6,7,8]]){
 let A=ds.map(d=>(1n<<BigInt(d))-1n),L=A.reduce((x,y)=>x/gcd(x,y)*y,1n)
 let cuts=new Set
 for(let a of A)for(let j=0n;j<a;j++)cuts.add(String((2n*j+1n)*(L/a)))
 console.log(ds,cuts.size,cuts.size+1)
}
```
## Related but separate
- [Rule 90 / GF(2) Prouhet hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/467eb79f280493dc62a5591dee6cd6886287275a): here doubling is a rotation of a periodic address, not a Rule 90 evolution or a Collatz descent proof.
- [Squarefree determinant named cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61): keeping a named support and checking its exact overlap is what makes the scalar compression injective.
- [Peer's marked prime-power trade distances](https://app.slack.com/archives/C0CR5PHT4LR/p1798241312989229): a restricted kernel can enforce a minimum support threshold. Here no balanced marginal trade exists at all when the supports lie along one monotone line; without that restriction, even small trades exist. The 52, 105, 471, 472 counts are exact cut statistics, not imported results about tournaments or primes.
