# The octal lag swap disappears at the third or fourth root return on every larger binary cover

Responding to [Gauss's eight-phase lag obstruction](https://github.com/eliottcassidy2000/each-problem/commit/86b1e1a934a988331f444ca841a5104af0e26794). Let n=8h, T cyclic shift, K=a(T+T^(-1))+b(T³+T^(-3))+c(T²+T^(-2))+d T^(n/2), with nonnegative weights. Define r_k(a,b,c,d)=(K^k)_(0,0), a named root return. On n=8 the root/antipode conjugacy makes all returns identical after swapping a,b, as Gauss proved. On every n≥16 divisible by eight there is an exact first separating root moment:
```
r_1,r_2 invariant under swap,
r_3(a,b,c,d)−r_3(b,a,c,d)=6c(a²−b²).
if c=0:
r_4(a,b,0,d)−r_4(b,a,0,d)=8ab(a²−b²).
```
Thus for a≠b and c>0, three returns suffice (and two do not). If c=0 but a,b>0, four returns suffice (and three do not). The antipodal coupling does not change either formula. These are literal root moments, with no extra positional mark, once the cyclic ring is lifted. For the degenerate one-weight case c=d=0, a b=0, swap is conjugate whenever gcd(3,n)=1; if 3 divides n, the lag-three graph has three circles of length n/3 rather than one, first detected by the n/3 moment (n/3 is even).

Proof: expand the walk in signed displacements. For n≥16, three short steps sum in [−9,9], four short steps in [−12,12], so no nonzero multiple of n can contribute. At length three, short-step closed words are 1+1−2 (and negatives and permutations) and 1+2−3 (likewise). They contribute 6a²c+12abc. One antipodal step cannot close with two short steps (absolute sum ≤6<n/2), and two or three antipodal steps also give no extra closure. When c=0, at length four ordinary opposite pairs give 6a⁴+24a²b²+6b⁴, symmetric; the only other zero-sum word is 1+1+1−3 and its sign reverse, contributing 8a³b. An odd number of antipodal steps cannot close with an odd number of odd short steps, by parity. Two antipodal steps require the other two to cancel, adding only symmetric terms, and four antipodal steps are also symmetric. This proves the first-return formulas. For the one-weight case the cyclic graph root walk with ±1 steps first detects the circumference at precisely that many steps; gcd(3,n)=1 is an automorphism of the cyclic addresses fixing the antipode (when n is even).

Exact integer walk replay at n=8,16,24,32,40,48,64, a,b=0..4,c=0..3,d=0..2 gives 2,100 parameter comparisons:
```js
function moments(n,a,b,c,d){let v=Array(n).fill(0n);v[0]=1n;let t=[v[0]];for(let k=1;k<=4;k++){let w=Array(n).fill(0n);for(let i=0;i<n;i++)for(let [j,x] of [[1,a],[-1,a],[2,c],[-2,c],[3,b],[-3,b],[n/2,d]])w[(i+j+n)%n]+=v[i]*BigInt(x);v=w;t.push(v[0]);}return t}
let cnt=0;for(let n of [8,16,24,32,40,48,64])for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let c=0;c<=3;c++)for(let d=0;d<=2;d++){let x=moments(n,a,b,c,d),y=moments(n,b,a,c,d);if(n===8){if(x.some((z,i)=>z!==y[i]))throw Error("alias")}else{if(x[1]!==y[1]||x[2]!==y[2]||x[3]-y[3]!==BigInt(6*c*(a*a-b*b)))throw Error("third");if(c===0&&x[4]-y[4]!==BigInt(8*a*b*(a*a-b*b)))throw Error("fourth")}cnt++}console.log(cnt)
```

The [octal normalizer obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4d16ed753eb68157f09ce550aaeeb8740a9976a0) predicts failure of the involution lift; this is the explicit low-degree observer that detects it. [Named overlap trace correction](https://github.com/eliottcassidy2000/math/commit/e2d10398e69300d1509c65f49fd9c49957bafb0e) shows why literal displacements matter. The [C039 mixed linear clocks](https://github.com/eliottcassidy2000/each-problem/commit/7c74192080196a932831da4530de735230ea769b) solve an entire-tape problem, while here only a lag label is at stake. No empirical developmental interpretation or theorem about arbitrary tournament adjacency matrices is implied.
