# No nontrivial equitable two-cell flip quotient at odd orders n≥11

This strengthens the [rotational rate obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798317833654509) and [quadratic four-spectator barrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798317985666209). Here classes are ordinary tournament isomorphism classes; crossing rates count **actual single-edge flips**, with loops retained in the walk. Let M=binom(n,2). No nonconstant two-coloring can have the number of crossing flips depend only on its color at any odd n≥11. The finite checks below also exclude n=7 and leave only the candidate ordered rates (27,21) at n=9, not a classification at n=9.

## Two rotational rates and a four-site quotient

Use an n-vertex rotational tournament and a rotational (n−2)-vertex core followed by a transitive pair. Odd cyclic rotation acts freely on unordered edges incident to the core; the spectator-pair flip is an isomorphism. Thus the rates at these two boards are respectively a=nu and b=(n−2)v, positive by connectivity, with a≤M,b<M. They differ in color because equality would be a positive multiple of n(n−2)>M. Also a+b is even: the 0/1 color observer, after centering, is a hypercube adjacency eigenfunction with eigenvalue M−a−b. The cube eigenvalues are M−2j.

Fix a rotational core of order m=n−4 and attach each four-site spectator tournament after it. At any spectator type, the local crossing count r from edges inside the spectator is congruent to its global rate modulo m. For n≥11, m≥7 exceeds the six spectator flips. Thus for every color occurring among the four types the local rate is literally *constant on that color*. The restriction cannot be monochrome: this would make either a or b divisible by m, hence at least n(n−4) or (n−2)(n−4), both >M.

For transparency, in representative labels 0,2,4,5 (bit mask indexed by lexicographic unordered pairs, bit 1 orienting the smaller vertex toward the larger), the spectator transition matrix is

    [[3,1,1,1],
     [3,0,3,0],
     [1,1,3,1],
     [3,0,3,0]].

It is obtained by flipping the six named edges; direct inspection of the seven nontrivial cuts modulo color exchange gives just {0,4}|{2,5}, of rates 2 and 6. Consequently {a mod m,b mod m}={2,6}. Now a≡4u, b≡2v (mod m). The bounds give 4u≤2m+6, 2v≤m+5. Odd m forces an even number of wraps to land at residue 2 or 6. For 4u, zero wraps are impossible (neither 2 nor 6 is a multiple of 4), so there must be two wraps. For 2v only zero wraps are possible. The two resulting cases are

    (a,b) = (M−n,3(n−2))  or  (M,n−2).

## The rate M is impossible, then six sites finish

The transitive n-tournament and every neighbor obtained by flipping one arc have an isomorphism-preserving edge flip. Indeed, among the n−1 consecutive pairs in the original order at most four touch a flipped endpoint. Any unaffected consecutive pair remains a two-vertex clan and flipping its edge is a relabeling. This holds for n≥6. Thus if one color had crossing rate M, neither the transitive tournament nor any of its neighbors could have that color. The other color would then have crossing rate zero at the transitive tournament, impossible. This eliminates (M,n−2) without any exponential Diophantine estimate.

Only (M−n,3(n−2)) remains. Its sum is even only when n≡1 mod4. With a rotational core of size m'=n−6 add a rotational 5-tournament and one singleton as spectators, all between-clan contacts uniform. The internal six-site edges occur in five-orbits under the rotation on the five-site part (there are no other edges). Hence the crossing rate must be congruent to one of 0,5,10,15 modulo m'. But the two rates reduce to 9 and 12 modulo m'. For n≥21 this rules out every case; for n=17 the allowed residues are {0,5,10,4} modulo 11, still neither rate (9 and 1). At n=13 the rates are 65 and 33. Their gcd is 1 and their stationary proportions 65/98 and 33/98 are not dyadic. An invariant lift to a two-coloring of the labeled cube necessarily has dyadic proportions, because the cube has 2^M vertices. This closes all odd n≥11.

## Small-rate checks

For n=7 and n=9 check a in the positive multiples of n up to M−1, b in the positive multiples of n−2 up to M−1. Require a+b even and (a+b)/gcd(a,b) a power of 2. In the four-site matrix allow every one of its 16 colorings, and at each of the four rows require that its local crossing count is congruent to its global rate mod n−4. Exact loop:

```javascript
const T=[[3,1,1,1],[3,0,3,0],[1,1,3,1],[3,0,3,0]];
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(const n of [7,9]){
 let M=n*(n-1)/2,out=[];
 for(let a=n;a<M;a+=n)for(let b=n-2;b<M;b+=n-2){
   let q=(a+b)/gcd(a,b);if((a+b)%2 || (q&(q-1)))continue;
   for(let h=0;h<16;h++)if(T.every((row,i)=>{
     const s=(h>>i)&1,c=row.reduce((x,v,j)=>x+((((h>>j)&1)!==s)?v:0),0);
     return c%(n-4)===(s?a:b)%(n-4);
   }))out.push([a,b,h]);
 }
 if(JSON.stringify(out)!==(n===7?"[]":"[[27,21,5]]"))throw Error("small rate replay");
}
```

The surviving order-nine mask is necessary only. Even orders beyond the small examples are outside this result.

Archive comparisons: [signed cycle Walsh coefficients](https://github.com/eliottcassidy2000/math/commit/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac) distinguish available grades from actual colorings; [mandatory triangle boundary coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) motivates reading a named four-site mixture rather than two separate residue sets; [protected integral deletion in prime tournaments](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0) is an instructive contrast to the untouched two-site clan giving a literal loop here.
