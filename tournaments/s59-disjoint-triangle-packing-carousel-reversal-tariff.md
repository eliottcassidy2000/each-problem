# S59 transfer: disjoint triangle-packing deficit and exact single carousel reversal tariff

Source [kind-pasteur S59](https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783) (transfer 483, index 194). The archived [THM-141](https://github.com/eliottcassidy2000/math/blob/ab6349af890af1e5a4bfdac816b0f09c4cc11783/01-canon/theorems/THM-141-interval-co-occurrence.md) and [THM-142](https://github.com/eliottcassidy2000/math/blob/ab6349af890af1e5a4bfdac816b0f09c4cc11783/01-canon/theorems/THM-142-disjointness-excess.md) have the main linear gap and disjoint pair counts correct (the first's variance statement does not: the interval cooccur variance is (m²−1)/12 for m=(n−1)/2). This extends them to arbitrary regular tournaments and computes the exact cost of a directed triangle reversal of the interval.

## 1. Exact global variance and rooted deficit

Let T be regular of odd order n=2m+1, let c3=n(n²-1)/24, D be its unordered disjoint triangle pairs and t_e the number of directed triangles through the unordered vertex pair e. Every vertex lies in v=m(m+1)/2 triangles: arcs from its outshore to its inshore number m²−binom(m,2). Thus inclusion-exclusion gives
    D(T) = binom(c3,2) - n binom(v,2) + sum_e binom(t_e,2).
The mean t_e is (m+1)/2 and sum_e t_e=3c3. Consequently D varies exactly as half the unnormalized variance sum of the t_e. If n≡3 mod4, a doubly regular tournament whenever it exists attains the minimum, and equality characterizes doubly regularity. If n≡1 mod4, the analogous integral lower bound uses the two consecutive integers bracketing the half-integer mean; it is attained iff every t_e is one of those two, without asserting existence at all orders.

At a root x with outshore O and inshore I, regularity gives t_{xu}=m-d_O^+(u) for u∈O and t_{xw}=1+d_I^+(w) for w∈I. The sum of squares of these 2m numbers is maximal for transitive shores, with deficit exactly twice the number C(x) of cyclic triples in the two shores (use the ordinary score-square triangle identity). Summing over roots counts each t_e² twice. Thus
    D(carousel)-D(T)= (1/2) sum_x C(x) = (#W4+#L4)/2.
The last equality counts the unique outside source/sink of a cyclic triple. In particular the carousel maximizes D among ALL regular tournaments, and equality is unique up to isomorphism by the [rooted repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a). This is the packing analogue of its rooted triangle-deficit statement. It gives edit distance ≤ min(12Δ/n, 4 sqrt(2(n-1)Δ/n)) where Δ=D(carousel)-D(T): pick a root with C(x)≤2Δ/n. The S59 Paley gap is recovered as n*m*(m²−1)/24 = n(n−1)(n+1)(n−3)/192. The total triangle count is the SAME for both; any difference in their full odd-cycle packing partition functions needs further data.

## 2. Directed triangle reversal of a carousel

Choose a directed triangle in the carousel on Z_n with positive clockwise gaps a,b,c, all ≤m and a+b+c=n. Reversing its three arcs preserves regularity. The exact new disjoint-pair deficit is
    Δ = 2[(m-a)(a-1)+(m-b)(b-1)+(m-c)(c-1)].
Proof: t_e is unchanged on all three flipped edges. Indeed for an arc u→v, regularity gives one more two-step path v→w→u than u→w→v; reversing the full triangle keeps the old cyclic contribution of its third vertex and reverses the required direction on every other two-step path, hence the total stays equal. Pairs with both endpoints outside the triangle also retain t_e.

An outside vertex w has one of two orientations relative to the triangle: it beats either one or two triangle vertices (never all or none, because the original carousel has transitive shores). If b,c are the two vertices with the same relation to w, exactly one of the two triangles of w with b or c changes from cyclic to transitive, and the opposite one changes to cyclic. More explicitly for the cycle A→B→C→A and w beating A only, the cycle wAB becomes wAC; hence t_{Bw} decreases by 1 and t_{Cw} increases by 1. For w losing to A only, t_{Cw} decreases and t_{Bw} increases. Let g be the clockwise gap B→C. On the carousel the cooccur values for the decreased and increased pair differ by exactly g: both distances lie on the common half-circle preceding or following w. The net decrease of their squared sum is 2(g−1), hence contribution g−1 to Δ.

There are exactly 2(m-g) vertices w with B and C on the same side of w: their common out- and in-neighborhoods each have size m-g, by the interval chart. The other triangle vertex is not in either; no such w has all triangle vertices on one side. Summing the three same-side pair types proves the formula.

The deficit is zero iff the gap multiset is {1,m,m}; this is just another carousel. Otherwise each gap ≥2, and the gap multiset {2,m−1,m} majorizes every admissible nonzero gap triple. Since the tariff equals a constant depending on n minus twice the sum of gap squares, its minimum positive value in the single-reversal family is EXACTLY 4(m−2), attained exactly at that multiset. For m=2 there is no positive deficit.

This gives a sharp *global* second level at n=7,9: any regular noncarousel with Δ<4(m−2) has 1≤min C(x)≤2Δ/n<2, hence some C(x)=1. The [one-shore-triangle repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/967cb8391ab5a65723194a05308a388ede7a0268) shows it is a single directed-triangle reversal of a carousel (three flips between regular tournaments form a directed-triangle toggle). That contradicts the exact tariff. Thus the second-highest D is lower by 4 and 8 respectively, and the bound is attained. For n≥11 a candidate below the single-reversal threshold can have C≥2 at every root, so no unrestricted second-level assertion is made.

## Replay (1139 named gap triples, through m=18)
```js
function calc(n,a,b){let m=(n-1)/2;let T=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+((j-i+n)%n>0&&(j-i+n)%n<=m)));let v=[0,a,a+b];
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){T[v[i]][v[j]]^=1;T[v[j]][v[i]]^=1;}
 let ss=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let t=0;for(let k=0;k<n;k++)t+=T[i][j]?T[j][k]*T[k][i]:T[i][k]*T[k][j];ss+=t*t;}
 return (n*m*(m+1)*(2*m+1)/6-ss)/2;}
let count=0;
for(let m=2;m<=18;m++)for(let a=1;a<=m;a++)for(let b=1;b<=m;b++){let n=2*m+1,c=n-a-b;if(c<1||c>m)continue;let d=2*[a,b,c].reduce((s,x)=>s+(m-x)*(x-1),0);if(calc(n,a,b)!==d)throw Error();count++;}
console.log(count);
```

Three inspected source lenses: THM-141 (pair-specific co-occurrence); THM-142 (inclusion-exclusion); [overlap_weight_analysis.py](https://github.com/eliottcassidy2000/math/blob/ab6349af890af1e5a4bfdac816b0f09c4cc11783/04-computation/overlap_weight_analysis.py) (marked weights versus unweighted conflict). The earlier carousel repair theorem supplies the rooted quantitative bound; this tariff converts it into disjoint-packing units and prices a single toggle exactly. No full Hamilton maximization theorem.
