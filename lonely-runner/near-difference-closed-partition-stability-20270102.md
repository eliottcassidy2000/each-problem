# Sharp partition classification of near-difference-closed speed banks

Transfer 2528, actual index 2264/raw 2267, [KPS S31n source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49170-L49182). The source proves the difference-closed case of the exact-tiler problem and identifies the Goddyn-Wong exception outside that structured locus. The claimed complete tight locus is not established generally. Here is a quantitative strengthening valid for all m, with a partition census.

For a positive m-site integer bank S={x_1<...<x_m}, define its **literal difference defect**

D = number of pairs i>j for which x_i-x_j is not in S.

Count every named pair, not distinct missing values. If D=0, the known elementary result gives S=d{1,...,m}, d=min S.

## Theorem

If m>=5D+1, then after dividing by d=min S, the bank is integral, and has the exact form

x_i/d = i + lambda_i, 0<=lambda_1<=...<=lambda_m, sum_i lambda_i = D.

Conversely, every such partition sequence (in the same regime) has literal difference defect exactly D. In particular, the number of primitive banks with given D and m>=5D+1 is p(D), the ordinary integer partition number.

Moreover if D>0, every such bank is STRICTLY LOOSE for the lonely-runner threshold 1/(m+1): an explicit witness has denominator equal to the smallest missing normalized positive integer. Thus at m=13 every bank with D<=2 is either an AP dilate or strictly loose. This does not classify the Goddyn-Wong bank or the unrestricted case.

## Proof

Let d_i count missing differences in row i (with x_i as the upper endpoint), so D=sum d_i. Call row i clean when d_i=0, and A_i={0,x_1,...,x_i}. Cleanliness means reflection y -> x_i-y preserves A_i, since every earlier positive difference lies in the earlier prefix.

If rows i and i+1 are both clean, compose their two reflections: translation by delta=x_(i+1)-x_i maps A_i into A_(i+1). The translated set has i+1 elements, excludes zero, and therefore equals A_(i+1) without zero. Comparing ordered lists yields x_j=j delta for j=1,...,i+1. In particular delta=d.

There are at most D nonclean rows. Among the last 2D+2 rows there are D+1 disjoint consecutive pairs, at least one clean pair. Its right endpoint is a>=m-2D. (D=0,m=1 is immediate.) We obtain an exact AP prefix d{1,...,a}. If y is the first later site not divisible by d, its a positive differences from the prefix are all nonmultiples, none present earlier, so D>=a. This contradicts a>=m-2D>D. Hence normalize by d.

Now fix a row i>a in normalized units. Among y=1,...,a, precisely min(a,x_i-a-1) complements x_i-y lie above a. At most i-1-a such complements belong to the preceding tail. Thus

d_i >= min(a,x_i-a-1) - (i-1-a).

If the minimum were a, the right-hand side would be >=2a-i+1 >=m-4D+1>D, impossible. So d_i>=x_i-i and x_i<=i+D. In particular x_m<=m+D<2a, by m>5D. Every gap h below some x_i is >a, and its complement x_i-h is positive and <=a, thus present. The map h -> x_i-h is a bijection between gaps below x_i and precisely the earlier sites with missing difference. Consequently d_i=x_i-i for ALL rows, and D=sum(x_i-i), as claimed.

Conversely, if lambda_i is nondecreasing and sums to D, at most D entries are positive; the prefix through m-D is exact, and x_m<=m+D<2(m-D). The same complementary-gap bijection applies, giving literal D exactly. Every partition of D fits because m>D; padding with zeroes is unique. Primitive normalization is automatic (1 present).

## Explicit strict witness

If D>0, the normalized bank omits some integer p<=m, since otherwise it would be exactly {1,...,m}. The least missing p is >a, and x_m<2a<2p. Hence NO speed is a multiple of p. At t=1/p, every circular speed distance is at least 1/p>=1/m>1/(m+1). For the original unnormalized speeds use t=1/(dp).

At m=13 the three non-AP primitive forms in this small-defect range are:

- D=1: {1,...,12,14}, witness 1/13;
- D=2: {1,...,12,15}, witness 1/13;
- D=2: {1,...,11,13,14}, witness 1/12.

No search bound on the original speed magnitudes is used.

## Exact replay

Enumerate all positive banks of span up to 17 and test every eligible bank. Separately generate every partition of D=0..7 and m=5D+1..5D+8 and compute the original literal defect from all pairs. The script returns 131071 banks, 77 eligible, 25 non-AP witnesses, 360 partition checks; counts 1,1,2,3,5,7,11,15.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function defect(E){let A=new Set(E),D=0;for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)if(!A.has(E[i]-E[j]))D++;return D}
let banks=0,eligible=0,partChecks=0,loose=0,hist={};
for(let W=1;W<=17;W++)for(let mask=0;mask<2**(W-1);mask++){
 let E=[];for(let i=1;i<W;i++)if(mask>>(i-1)&1)E.push(i);E.push(W);let m=E.length,D=defect(E);banks++;
 if(m<5*D+1)continue;eligible++;let d=E[0],X=E.map(x=>x/d);if(X.some(x=>!Number.isInteger(x))||X.reduce((s,x,i)=>s+x-i-1,0)!==D)throw Error(JSON.stringify({E,D}));
 if(D){let p=1;while(X.includes(p))p++;if(p>m||X.some(x=>x%p===0))throw Error("witness");loose++}
}
function partitions(d,min=1){if(!d)return [[]];let out=[];for(let i=min;i<=d;i++)for(let x of partitions(d-i,i))out.push([i,...x]);return out}
for(let D=0;D<=7;D++){let P=partitions(D);hist[D]=P.length;for(let m=Math.max(1,5*D+1);m<=5*D+8;m++)for(let p of P){let E=Array.from({length:m},(_,i)=>i+1+(i>=m-p.length?p[i-m+p.length]:0));if(defect(E)!==D)throw Error("partition");partChecks++}}
return{banks,eligible,loose,partChecks,hist}
```

Connections: [strict marked additive difference profile](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4), [named boundary tariffs](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). This complements the recent [all-height at-most-four AP replacements](https://github.com/eliottcassidy2000/each-problem/commit/b8058545f6e2549c98f43677515bd4546e6a5c3f): the difference-defect hypothesis is intrinsic, not a specified deletion/replacement template, and proves an exact partition law in addition to strict looseness. It is a structured-branch classification only.
