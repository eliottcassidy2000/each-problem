# One-defect Gilbreath blocks as progressions in two torus trace sets

Keep the [one-defect periodic sign and flat-residue model](https://github.com/eliottcassidy2000/math/blob/d38efbb63a0005164e1b7c6c32f1afd6599ea59f/research/heraclitus_gilbreath_one_defect_split_root_burgess_20261215.md). For split seeds, let D be the least positive absolute difference of the two discriminant roots in block coordinates. Let A(q) count the longest alternating run of nonzero Legendre signs in cyclic consecutive order, and B(q) the longest constant-sign run. An interval of J complete clean blocks satisfies the stronger finite bound
```
J ≤ D(A(q)−1).
```
For D=1, this is an **exact** maximum of complete clean blocks. Heraclitus's bound with 2B(q)−1 in place of A(q)−1 comes from taking every other value. The direct alternation statistic can instead be computed in one traversal of the quadratic-residue bit tape.

Indeed, the clean condition is χ(u)χ(u+D)=−1. From the first block u_0, extend in steps of D while the successive edges lie in the reported interval. There are floor((J−1)/D)+2 nonzero values alternating along the chain. Multiply the argument by D^(-1) to make the step one; this only multiplies every Legendre sign by the same χ(D). Hence floor((J−1)/D)+2≤A(q), proving the inequality. When D=1 any maximum run of alternating Legendre signs supplies exactly A(q)−1 clean edges. Endpoint placements in incomplete prime-residue blocks are a separate mark, so the statement is not exact for the count of all input residues.

| q | A(q) | B(q) | D=1 complete blocks |
|---:|---:|---:|---:|
| 23 | 5 | 4 | 4 |
| 127 | 7 | 7 | 6 |
| 509 | 9 | 9 | 8 |
| 1009 | 9 | 10 | 8 |
| 2003 | 10 | 9 | 9 |
| 4001 | 9 | 11 | 8 |

At q=4001, allowing the two incomplete boundary blocks gives at most 40,008 residues for D=1 rather than 92,021 from B(q). The previously computed exact value 37,224 remains unchanged. The original [Burgess](https://doi.org/10.1112/plms/s3-13.1.524) exponent is unchanged because A(q)≤2B(q).

## Split and nonsplit each reduce to one progression spectrum

After translating the block coordinate and dividing the discriminant by the square 16, the clean set for a nonzero seed parameter is C_a={u:χ(u²−a)=−1}, a=x/2. Multiplication by c∈F_q^× carries C_a onto C_(c²a). Thus the longest complete clean-block run over *all* split seeds is the longest arithmetic progression (any nonzero common difference) contained in C_1. The analogous nonsplit maximum is the longest progression in C_ν for any one fixed nonsquare ν. This is an exact reduction for whole blocks, not an estimate for the nonsplit Burgess problem.

Equivalently C_a is the set of half-traces of nonbase-field elements z∈F_(q²) with norm a: the roots of T²−2uT+a are a Frobenius pair exactly when their discriminant is nonsquare. The split and nonsplit sets have sizes (q−1)/2 and (q+1)/2, respectively. For u≠0 the inversion u↦a/u sends χ(u²−a) to χ(−a)χ(u²−a). In particular at q≡1 mod 4 in the nonsplit case, no clean set contains a nonzero u and its inverted partner. This last condition is exact but gives no new uniform nonsplit upper bound by itself. The [bounded-lift atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/bounded-integer-lift-of-residue-paths.md) explains the analogous need to retain endpoints when lifting a block spectrum back to a path.

```js
function streak(q){
 const c=new Int8Array(q).fill(-1);c[0]=0;for(let j=1;j<q;j++)c[j*j%q]=1;
 let a=0,b=0,la=0,lb=0,old=0,beginA=0;
 for(let j=0;j<2*q;j++){const z=c[j%q];la=z?(old===-z?la+1:1):0;lb=z?(old===z?lb+1:1):0;if(la>a){a=la;beginA=(j-la+1)%q;}b=Math.max(b,lb);old=z;}
 return {q,a,b,beginA};}

for(const [q,a,b] of [[23,5,4],[127,7,7],[509,9,9],[1009,9,10],[2003,10,9],[4001,9,11]]){
 const s=streak(q);if(s.a!==a||s.b!==b)throw Error(JSON.stringify(s));
}
```
