# Transfer 1565 — logarithmic condensation threshold of the good-cut interval gas

Source [Opus May29 S15](https://github.com/eliottcassidy2000/math/commit/7f1d290c6e8c1bb225a78d7e67032ce07c69c20a), actual 1301/raw 1302. THM-349's interval gas asks for asymptotics of connected-run covers. Here the good-cut height has a genuine logarithmic crossover between distributed triangles and one giant strongly connected component.

## Results

Choose uniformly among fixed-Hamilton-spine charts on n vertices, conditional on good-cut height R (R=0 or 2..n−1). Let k=n−R be the number of SCCs, and use excess x_i=size(SCC_i)−1. Thus x_i∈{0,2,3,...}, sum R.

* For every fixed ε>0, uniformly in 2≤R≤(1−ε)log₂ n, with probability tending to one the number of non-singleton SCCs is floor(R/2). For even R these are all directed triangles; for odd R there is exactly one strongly connected four-site component and otherwise directed triangles.
* Uniformly in R≥(1+ε)log₂ n, with probability tending to one there is exactly one non-singleton SCC (size R+1); the other k−1 are singleton sites. Its position among the ordered SCCs is uniform.
* In the region R≥n/2, there is an explicit four-term expansion of the entire bucket count. In particular for k≥2 the conditional probability of a non-singleton exterior is (k−1)2^(−2R+3)(1+O(2^−R)), uniformly. Almost all such failures are a single additional directed triangle, not a second large component. For k=1 no failure is possible.

These are fixed-spine chart probabilities. No unweighted tournament quotient sampling or claim about a sharp critical-window constant.

## Factorized chart count

Write c_x for strong fixed-spine charts of size x+1. Then c_0=1,c_1=0,c_2=1,c_3=5,c_4=50, and c_x≤2^binom(x,2). The count c_x is 2^binom(x,2)(1−O(2^−x)): a cut at position i in x+1 vertices is bad precisely when i(x+1−i)−1 independent chords are down. The two endpoint cut probabilities sum to O(2^−x); remaining cut probabilities total O(x2^(−2x+3)). Union bound proves the estimate.

An ordered SCC size list determines every cross-component chord (down). Tournaments in the components are independently chosen. So excess vector (x_1,...,x_k) has weight ∏ c_xi. This is the same positive interval gas as THM-349. The following comparisons use only these exact weights.

## Above the logarithmic threshold

The giant-only contribution is k c_R. A vector with h=t+1 positive entries must have x_i≥2 and h≤floor(R/2). By convexity of binom(x,2), the largest possible exponent on that support is binom(R−2t,2)+t. Its loss relative to binom(R,2) is 2t(R−t−1)≥tR. There are binom(k,t+1)C(R−h−1,h−1)≤k^(t+1)R^t possible supports and allocations. Divide their total by k c_R: the sum over t≥1 is at most (1+O(2^−R))∑_{t≥1}(kR2^−R)^t. Since k≤n and R2^−R decreases for integer R≥2, the ratio is o(1) uniformly for R≥(1+ε)log₂ n. This includes the one-SCC case exactly. Conditional on the giant-only event, all k component positions have the same weight.

## Below the logarithmic threshold

Set m=floor(R/2) and h=m−t. At h=m, the weight equals binom(k,m) if R is even and 5m binom(k,m) if R is odd: all x_i=2, or one x_i=3 and the others 2. Eventually k≥m. For t≥1, h≥1, distribute L=R−2h=2t or 2t+1 extra units among the h active components, at most R^L choices. If a component gets y>0 extra units, c_(2+y)≤2^binom(y+2,2)≤2^((y²+5y)/2); for y=0, c₂=1. Hence total weight per allocation≤2^((L²+5L)/2). The support-binomial ratio is ≤(m/(k−m+1))^t. In the even case exponent 2t²+5t≤t(R+5); odd exponent 2t²+7t+3≤t(R+7)+3, with the fixed 8R/(5m) prefactor bounded after division by the maximum-active weight. Thus the normalized sum is O(∑_{t≥1}[R³2^(R+7)/(k−m+1)]^t). For 2≤R≤(1−ε)log₂ n the ratio tends uniformly to zero. The R=2,3 cases are immediate. This proves the opposite phase, driven by entropy of many separated minimal cycles rather than high individual chart weight.

In particular sufficient conditions are kR2^−R→0 on the upper side and R³2^R/(k−m+1)→0 on the lower side. The remaining logarithmic-window question is not settled by these bounds.

## Explicit large-height expansion

Write A=binom(R,2). For R≥n/2 and R→∞, sum the weights of vectors whose greatest excess is R−j. For j≤4 the giant is unique. Exterior excess j=0 gives k c_R; j=1 is impossible; j=2 is one triangle; j=3 is one four-site component; j=4 is one five-site component or two triangles. Consequently
```
B(n,R)= k c_R
       + k(k−1)c_(R−2)
       + 5k(k−1)c_(R−3)
       + k[50(k−1)+binom(k−1,2)]c_(R−4)
       + E,
0≤E/(k2^A) = O(n^5 2^(−5R+25)).
```
For j≥5 with giant at least R/2, the exponent loss is ≥j(R−j). The number of placements including exterior allocations is ≤k n^j. Terms j=5,6,7 are bounded by the stated error; 8≤j≤R/4 has loss ≥3jR/4, hence geometric tail with ratio n2^(−3R/4), starting at n⁸2^−6R. For R/4≤j≤R/2 the loss is ≥3R²/16. If every component has excess <R/2, the squared excess sum is ≤R²/2, so loss is ≥R²/4. Both last cases have at most 2^n compositions and are negligible because n≤2R. This proves the uniform error, with no assumption of independent missing cuts.

Divide by k c_R and use c_(R−2)/c_R=2^(−2R+3)(1+O(2^−R)). The next term j=3 is smaller by O(2^−R), j=4 by O(n2^−2R), and higher remainder still smaller. Normalizing by the total B changes the ratio by 1+O(n2^−2R). Thus for k≥2 the displayed sharp conditional failure probability follows with relative O(2^−R); given failure, the one extra triangle shape has probability 1−O(2^−R). The ordered positions of giant and triangle are uniform among k(k−1) choices on that shape.

## Exact replay

Dynamic count c_R from the ordered strong-component decomposition; then use B(k,R)=sum c_j B(k−1,R−j). Exact 3,555 large-height coefficient checks through n=120 verify the first four terms never exceed the full bucket; the k=1 case agrees identically. No float-based inference in this check.
```javascript
function replay(maxN=100){const C=[1n,0n];const F=n=>n<=2?1n:1n<<BigInt((n-1)*(n-2)/2);for(let r=2;r<maxN;r++){let n=r+1,c=F(n);for(let j=1;j<n;j++)c-=C[j-1]*F(n-j);C.push(c)}
let W=Array.from({length:maxN+1},()=>Array(maxN+1).fill(0n));W[0][0]=1n;let tests=0;for(let k=1;k<=maxN;k++)for(let r=0;r+k<=maxN;r++){let v=0n;for(let j=0;j<=r;j++)v+=C[j]*W[k-1][r-j];W[k][r]=v;if(r>=Math.max(k,10)){let b=BigInt(k),z=b-1n,p=b*C[r]+b*z*C[r-2]+5n*b*z*C[r-3]+b*(50n*z+z*(z-1n)/2n)*C[r-4];if(p>v)throw [k,r,p,v];if(k==1&&p!==v)throw [k,r];tests++}}
return {C:C.slice(0,10).map(String),tests,examples:[{n:20,g:10,k:10,total:String(W[10][10]),top:String(10n*C[10]),next:String(90n*C[8])},{n:40,g:30,k:10,total:String(W[10][30]),top:String(10n*C[30]),next:String(90n*C[28])}]}}
console.log(replay(120));
```

Independent review PASS for both phase bounds, expansion, and leading conditional failure. The coarse phase transition is from entropy vs quadratic chart energy, rather than evidence that a specific unmarked quotient has two phases.

Connections: [interval-gas recurrence](https://github.com/eliottcassidy2000/math/blob/7f1d290c6e8c1bb225a78d7e67032ce07c69c20a/01-canon/theorems/THM-349-good-cut-interval-union-recurrence.md); [full support-pair transport](https://github.com/eliottcassidy2000/math/commit/43aaab445aef99774efbd211c09fd451f1ea26f1); [good-cut Walsh clock](https://github.com/eliottcassidy2000/each-problem/commit/2e2870a233f36421e807078407b4601d53e119c4); [signed component three-clock and polarity reversal](https://github.com/eliottcassidy2000/each-problem/commit/7a2baec9416f8c66e0728b4292f971ffa4827b61). The same three-clocks that determine small component classes now give the lower-height phase; the enormous strong-chart weight gives the upper phase.
