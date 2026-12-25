# All-order extrema and runner-up gaps for double-puncture completions

Use the [full corner-count formula](https://github.com/eliottcassidy2000/each-problem/commit/c0fa72e4098b60d04c3fac670f9b254beaa32c27) for the conditional Moore three-branch chart. For a return-cycle multiset of total order n with parts ell≥2, its number of labeled order-(n+1) completions is

    T=∏ t_ell · (1+Σ a_ell),   t_2=4, t_ell=3 (ell≥3),
    a_2=2, a_ell=ell²(ell−1)/6 (ell≥3).

The fixed-number-of-cycles extrema and the first two values at both ends of the unrestricted partition spectrum can be proved uniformly in n. All uniqueness statements refer to the cycle-length multiset, not to the named completions themselves.

| Condition | Unique minimizing multiset | Unique maximizing multiset |
|---|---|---|
| Fixed k≥1 | balanced k parts (differ by at most 1) | k−1 twos and remainder n−2(k−1) |
| Free k, n≥6 | floor(n/2), ceil(n/2) | all twos if n even; one three and all remaining twos if n odd |

For n<6 the free minimum uses the single part n. For n≥6, if a=floor(n/2), b=ceil(n/2), and f(l)=l²(l−1), the minimum count is 9+(3/2)(f(a)+f(b)). The maximum count is (n+1)4^(n/2) when n is even, and 3(n+1)4^((n−3)/2) when n is odd.

For n≥10 the next distinct count above the minimum is attained only by (a−1,b+1). The increase is exactly (3/2)(b−a+1)(3n−2). The same holds at n=8. The finite lower runner-up exceptions are n=4: (2,2), n=5: (2,3), n=6 and n=7: the single part n, n=9: (3,3,3). For n≥4 the next distinct count below the maximum is attained only by one four and remaining twos when n is even, or one five and remaining twos when n is odd. Its count is 3(n+5)4^((n−4)/2) in the even case and (3n+38)4^((n−5)/2) in the odd case.

## Fix the number of cycles

The first differences of a_l strictly increase on l≥2 (the first difference is 1, and from 3 onward it is (3l²+l)/6). Balancing two parts differing by at least two strictly decreases the sum; it also weakly decreases the product of t's, since the number of twos cannot rise. Reverse this argument, moving a unit from the smaller of any two parts above two to the larger until the smaller reaches two, to get the unique maximum. In both directions the strict sum change is enough for uniqueness.

## Let the number of cycles vary

Write S=1 plus the sum over parts not undergoing a move. Merging 2 and l always strictly decreases T: for l=2 compare 16(S+4) to 3(S+8); for l≥3 the difference after dividing out the untouched product and a factor 3 is 3S+8+4a_l−a_(l+2)>0. In the latter formula 6(4a_l−a_(l+2))=3l³−9l²−8l−4, increasing from −28 at l=3. Consequently no free minimum has a two when there is another part. Conversely every l≥4 may split into 2 and l−2 to increase T, and two threes may be replaced by three twos: both have a-sum 6, but the product grows from 9 to 64. These moves lead to the stated maximum.

At a free minimum with no twos and at least four parts, merge the two smallest a≤b. The difference after removing the common product and a factor 3 is 2S+3(a_a+a_b)−a_(a+b). The other parts give S≥1+2a_b. For fixed b, 3a_a−a_(a+b) decreases with a on [3,b], since the derivative of x²(x−1)/6 is increasing and 3a′(a)<a′(2a) for the continuous polynomial a(x)=x²(x−1)/6. Its minimum occurs at a=b. Thus the difference is at least 2+10a_b−a_(2b)=2+b²(b−3)/3>0. So only one, two, or three parts need be compared, each already balanced.

For this comparison multiply counts by 2; the k-part value is 3^(k−1)(6+Σ f(l)). The one-part minus balanced two-part gap in this scaled quantity is 2u³+2u²−12 for n=2u, and 2u³+5u²−u−12 for n=2u+1, positive when two long parts are available. For three long parts their scaled count is at least n³−3n²+54 by convexity, whereas the balanced two-part count is at most 3n³/4−3n²/2+9n/4+18. Their difference is positive for every n≥9, the first feasible three-part order.

## Runner-up arguments

Any maximum-increasing move from a runner-up must reach the maximum. In even order the only possible last moves split a four, or turn two threes into three twos; direct comparison prefers the four predecessor. In odd order the options split a four while keeping a three, split a five, or turn two of three threes into twos; the five predecessor is strictly best. This also proves the two closed runner-up maximum values.

In the two-long-part stratum the runner-up follows immediately by convexity; shifting (a,b) to (a−1,b+1) changes Σ f by (b−a+1)(3n−2). For n≥10 neither the one-part nor the ≥3-long-part class can beat it. For the latter, at n≥12 the lower bound above exceeds the minimum by at least n²(n−6)/8−9n/8+18, strictly larger than 9n−6 (check n=12 directly, and n(n−6)≥91 for n≥13). At n=10,11 evaluate the balanced three parts directly. Partitions with four or more long parts first decrease to another partition with at least three, and cannot be a runner-up. For the single part, the explicit scaled gaps are likewise larger than twice 9n−6 for n≥10.

If a runner-up has a two, a merge must take it directly to the minimizing balanced pair; otherwise it strictly decreases to an intermediate count. Thus for n≥10 it must split a balanced part l≥5 into (2,l−2), while keeping the other part b′≥a. Its excess over the minimum is greater than 9(1+a_(b′)) by the merge inequality, and this is >9n−6 for a≥5: 9+(3/2)a²(a−1)>18a+3≥9n−6. The n≤9 checks below give the stated exceptions.

For example, orders 18 and 56 have minimum/next minimum 1,953/2,031 and 63,513/63,762. Nothing here constrains which return partitions occur in an actual Moore graph, or whether chart completions for overlapping triples of branches can be chosen jointly.

## Three archive lenses

- [Two-wing partition transfer](https://github.com/eliottcassidy2000/math/commit/f21862cd2bcb2d1ffdcbd566e3b54e42594c162b) keeps individual parts rather than their total; the fixed-k exchange is sensitive to whether a part is literally 2.
- [All-partition balanced seams](https://github.com/eliottcassidy2000/math/commit/9dfc0cb7e15a1bad744b492c71b23f083e825566) distinguishes one favored decomposition from a claim about every eligible decomposition.
- [Moore support-cycle placement obstruction](https://github.com/eliottcassidy2000/math/commit/39389f1e3e2b3d2b294db7cdd262df778943d432) uses named packet distances across cycles. The count extremized here discards those names, so it cannot veto a physical packet bank by itself.

## Exact partition replay

This checks the fixed-k and free extrema and both runner-up multisets on all 526,822 partitions at orders 2 through 56; it is not used for the unbounded range.

```js
const F=l=>BigInt(l*l*(l-1)),T=l=>l===2?4n:3n,H=l=>l===2?8n:F(l)/2n;
let checks=0;
for(let n=2;n<=56;n++){
 const low=new Map,hi=new Map,board=new Map;
 function visit(rem,min,p,u,L){if(!rem){checks++;let v=p+u,k=L.length,key=L.join();for(let [M,sign] of [[low,1n],[hi,-1n]]){let q=M.get(k);if(!q||sign*v<sign*q.v)M.set(k,{v,key,c:1});else if(v===q.v)q.c++;}let a=board.get(v)??[];a.push(key);board.set(v,a);return;}
 for(let l=min;l<=rem;l++)visit(rem-l,l,p*T(l),u*T(l)+p*H(l),[...L,l]);}
 visit(n,2,1n,0n,[]);
 for(let [k,a] of low){let u=Math.floor(n/k),b=n%k,key=[...Array(k-b).fill(u),...Array(b).fill(u+1)].join();if(a.key!==key||a.c!==1)throw Error([n,k,"min"]);}
 for(let [k,a] of hi){let key=[...Array(k-1).fill(2),n-2*(k-1)].join();if(a.key!==key||a.c!==1)throw Error([n,k,"max"]);}
 const B=[...board.keys()].sort((a,b)=>a<b?-1:1),a=Math.floor(n/2),b=Math.ceil(n/2);
 const lowKey=(n<6?[n]:[a,b]).join(),highKey=n%2?[...Array((n-3)/2).fill(2),3].join():Array(n/2).fill(2).join();
 const hi2=n<4?null:n%2?[...Array((n-5)/2).fill(2),5].join():[...Array((n-4)/2).fill(2),4].join();
 const low2=n<4?null:n===4?"2,2":n===5?"2,3":n===6||n===7?String(n):n===9?"3,3,3":[a-1,b+1].join();
 const assert=(c,k)=>{if(k!==null&&(c?.length!==1||c[0]!==k))throw Error([n,k,c]);};
 assert(board.get(B[0]),lowKey);assert(board.get(B.at(-1)),highKey);
 assert(board.get(B[1]),low2);assert(board.get(B.at(-2)),hi2);
}
console.log(checks);
```
