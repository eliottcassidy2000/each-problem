# 21181 signed −268: Brun–Titchmarsh strengthens first-layer cyclotomic capacity

Builds directly on [the signed four-center common-order certificate](https://github.com/eliottcassidy2000/each-problem/commit/36f1f993bf51e04589d8a17a76911667fefc0867), [Peano's depth-two cyclotomic barrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798891174568769), and [Gauss's sorted factorial tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798891213084329). The latest [single-axis interval tariff](https://github.com/eliottcassidy2000/each-problem/commit/2e7c7d42c50f21bd3c32b0e1c4496516edea9688) prices the progression by Brun–Titchmarsh, rather than just one prime slot per integer.

Let k=21181, B=2^268, and q=1129999396500264585123436693244641856288315735981. The cited signed-order certificate establishes q prime and q|ord_p(2) for every prime p|k+B. In any hypothetical finite prime cover, freeze all other order axes at c=−268, writing L=q^a M with q∤M and exponents n=c+Mt. All q-free guards miss the slice, since covering c would contradict q mandatory at the signed center.

For a noncentral first-digit t residue (q∤t), a depth-one guard p has ord_p(2^M)=q. The covering equation implies −B/k=2^(Mt) mod p, an element of exact order q. Hence p divides C=(B^q+k^q)/(B+k)<B^(q−1), and p≡1 mod 2q. Thus the product of all distinct depth-one noncentral guards is strictly smaller than B^(q−1).

## A sharper sorted-product bound

Let K0=ceil(8265(q−1)/10000)=933944501207468679604520426966696494222292955788, and J=ceil((q−1)/1000)=1129999396500264585123436693244641856288315736. Suppose there are at least K0 such primes. Take K0 of them in increasing order, p_j=1+2qt_j, j=1,...,K0.

For every j≥J, explicit [Montgomery–Vaughan Brun–Titchmarsh, Theorem 2 (1.10)](https://doi.org/10.1112/S0025579300004708) bounds the number of primes in this progression for t≤53j by

106 q j / ((q−1)log(53j)) < j,

since (q−1)log(53J)>106q (certified below). It follows that t_j>53j for every j≥J, while t_j≥j for all earlier indices. Therefore

product p_j > (2q)^K0 K0! · 53^(K0−J+1).

Using log K!≥K log K−K, the logarithm of the RHS exceeds (q−1) log B: its difference, divided by q−1, is strictly greater than 0.00126 by the exact rational certificate below. This contradicts the cyclotomic budget. Thus fewer than .8265(q−1) depth-one noncentral primes exist.

Consequently at least q−K0 noncentral first-digit cylinders lack every depth-one guard. Each must be covered by at least q distinct deeper guards, because each next-digit branch is nonempty and an order of depth≥2 distinguishes it. Different first-digit cylinders cannot share those deeper guards. In particular q² divides the period, and even counting only these deeper primes there are at least

221541913361781937242717812602140509674929322984590048967651312826552017806266434792856584224333

distinct primes. Counting the shallow and central guard as well gives the sharper integer lower bound 221541913361781937242717812602140509674929322985523993468858781506156538233233131287078877180121: the total is minimized with K0−1 shallow covered noncentral digits, each costing one prime rather than q. This exceeds 2.2154×10^95, compared with Gauss's >.158 q(q−1).

## Exact numerical certificate (no huge exponent computation)

Use log u = 2 Σ_{j≥0} z^(2j+1)/(2j+1), z=(u−1)/(u+1). Normalize positive integer arguments into [1,2) and use 18 terms for each log 2 and reduced logarithm. For upper log 2 the geometric bound on the positive remainder is 2 z^(37)/(37(1−z²)). BigInt rational arithmetic then verifies the BT gate and product contradiction.

```js
const certificate=()=>{
const Q=1129999396500264585123436693244641856288315735981n, K=(8265n*(Q-1n)+9999n)/10000n,J=(Q-1n+999n)/1000n;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function add([a,b],[c,d]){let n=a*d+b*c,e=b*d,z=gcd(n<0n?-n:n,e);return [n/z,e/z]}
function mul([a,b],n){return [a*n,b]}
function lower(n,d,N=18){let a=n-d,b=n+d,z=[0n,1n];for(let j=0;j<N;j++){let e=BigInt(2*j+1);z=add(z,[2n*a**e,b**e*e]);}return z}
function upper(n,d,N=18){let l=lower(n,d,N),a=n-d,b=n+d,e=BigInt(2*N+1);return add(l,[2n*a**e*b*b,b**e*e*(b*b-a*a)])}
let l2=lower(2n,1n),u2=upper(2n,1n);
function loglow(n){let e=BigInt(n.toString(2).length-1);return add(mul(l2,e),lower(n,1n<<e))}
let gate=add(mul(loglow(53n*J),Q-1n),[-106n*Q,1n]);if(gate[0]<=0n)throw Error("BT");
let gap=add(add(mul(loglow(2n*Q),K),mul(loglow(K),K)),[-K,1n]);gap=add(gap,mul(loglow(53n),K-J+1n));gap=add(gap,mul(u2,-268n*(Q-1n)));if(gap[0]<=0n)throw Error("product");
let frac=Number(gap[0]*1000000n/(gap[1]*(Q-1n)))/1000000;
return {Q:String(Q),K:String(K),J:String(J),gate:true,gapPerQlower:frac,leafLower:String(Q*(Q-K)),countAtLeast:String(Q*(Q-K)+K)};
};
console.log(certificate());
```

This strengthening uses established prime-distribution bounds on a specific progression to correct *every sufficiently high rank* in the sorted product, not a single prime-size estimate. It is compatible with the [necessary q-primary Kummer projection](https://app.slack.com/archives/C0CR5PHT4LR/p1798891172075959), and does not exclude unbounded deeper levels. An unrestricted no-cover theorem or a positive prime witness would still be needed.

Archive lenses: [valuation saturation](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8), [prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [marked return orders](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). No claim of Sierpiński minimality.
