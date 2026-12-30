# S516: collision-cell pair obstruction and exact Farey saturation

[Historical S516](https://github.com/eliottcassidy2000/math/commit/fe62f3b64f480a5943ae0cd39ea996aa01dfccee) identified observer safety with its two adjacent threshold gaps and left global visit forcing open. Here we work in a smaller partition: only collisions of moving runners with the observer, not all pair walls. There is a precise Helly reduction to pairs, with a closed arithmetic measure of obstructed cells. It recovers the initial-speed row by a sharp Farey identity and certifies many single-replacement rows. It does not solve unrestricted Lonely Runner.

Let n≥3, h=1/n, and positive integer speeds v_1,...,v_(n−1). Cut time [0,1] at every t=k/v_i (observer collisions). Inside any resulting open cell C, let J_i=(p_i/v_i,(p_i+1)/v_i) be the unique collision interval of runner i containing C. Its closed safety interval there is

I_i=[(p_i+h)/v_i,(p_i+1−h)/v_i].

A source-gap hit exists somewhere in C iff the intersection of all I_i is nonempty. Indeed the intersection is automatically inside every J_i and hence inside their common collision cell C. The interval Helly property gives the exact obstruction criterion: **C fails iff some named pair has disjoint I_i,I_j**. A wall t=k/v_i is never safe for positive h, so no hits are lost in this partition; equality inside a collision cell is kept, unlike an open-threshold-only audit.

## 1. Pair obstruction: exact determinant and total mass

For two speeds divide by g=gcd(v_i,v_j), obtaining coprime a,b. Within one reduced period, pair collision intervals are indexed by p=0,...,a−1 and q=0,...,b−1. If their intersection is nonempty, define

d=(q+1)a−pb.

The two starts and ends in units 1/(ab) are pb,(p+1)b and qa,(q+1)a. The intersection is nonempty exactly when 0<d<a+b, and its length in these units is

min(d,a,b,a+b−d).

As the pair cells range across one period, their determinants are exactly 1,...,a+b−1, once each: distinct pairs (p,q) with equal d would have differences (p−p',q−q')=(ka,kb), impossible in these ranges. There are a+b−1 open pair cells because only 0 and 1 are common collision endpoints, so this injective determinant list is complete.

The safety intervals are disjoint iff n d<a+b or n(a+b−d)<a+b. Strict inequalities are essential: an equality is a shared closed endpoint and does not obstruct. Put

K=ceil((a+b)/n)−1, m=min(a,b), L=min(K,m).

There are exactly 2K obstructed pair cells in a reduced period. The proportion of time lying in them is

P_n(a,b) = [L(L+1)+2(K−L)m]/(ab).

Indeed the two tails d=1,...,K and d=a+b−K,...,a+b−1 have equal cell widths, with the first tail having scaled length min(d,m). This formula is unchanged by the common speed scaling g. It measures whole collision cells with impossible simultaneous pair safety, NOT the pointwise bad-time mass of those two runners.

## 2. A finite sufficient theorem for arbitrary rows

If the sum of P_n(v_i/g,v_j/g) over the unordered runner pairs is <1, then some time lies outside all obstructed pair cells and away from all collision walls. Its common collision cell is pairwise feasible, so by interval Helly it contains a safe time. Thus this gcd-and-sum criterion proves LRC on every certified row; no randomness or independence assumption is required.

Even more exactly, let B_ij be the union of its obstructed pair cells on [0,1]. A global collision cell contains a safe time iff it lies outside the union of the B_ij. This is a finite arrangement certificate, with only pair obstruction labels. A global counterexample would require their union to cover all noncollision times; a sum ≥1 neither proves nor disproves this.

## 3. Initial speeds: the union bound is an exact Farey identity

Take speeds 1,...,n−1. If g≥2, the reduced sum is ≤n−1, hence K=0. If g=1 the sum is <2n; K=1 exactly when a+b>n, and otherwise zero, so the sum of pair obstruction masses is

S_n = sum_{1≤a,b≤n−1, gcd(a,b)=1, a+b>n} 1/(ab).

The inequality a+b>n is exactly the adjacency condition for coprime denominator pairs in the Farey sequence F_n (ordered pair, with the unique adjacent fractions of those denominators). The total width of F_n gaps is 1. Removing the ordered pairs with one denominator n gives

S_n=1−(2/n) sum_{1≤a<n, gcd(a,n)=1} 1/a <1.

This proves the initial row by the collision-cell criterion. In fact it is a sharp union bound: a bad pair cell has d=1 or a+b−1, so it is exactly a Farey gap in F_(n−1) whose endpoints have sum of denominators >n. Such global cells have precisely one bad unordered pair, whose two speeds own their endpoints. The other gaps of F_(n−1) have endpoint denominator sum n and contain precisely one newly inserted F_n fraction k/n, gcd(k,n)=1. Every such collision cell is feasible (at k/n the phases are a permutation of the grid), while the pair mass of all other cells already covers them. The feasible-cell measure is exactly (2/n)Σ_{gcd(a,n)=1}1/a, even though the actual safe-time set of the initial row has measure zero. This reconciles the archived tight witness with a positive certificate budget. The distinction between a cell containing a witness and its safe-time length is fundamental.

## 4. Exact verification and a near-initial application

A reduced pair replay for n=3..12, original 1≤u<v≤25 (3000 cases), verified the determinant permutation, scaled intersection lengths, measured forbidden cell count, and closed mass formula using integer arithmetic. The following code reproduces that check.

```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a;
let tests=0;
for(let n=3;n<=12;n++)for(let aa=1;aa<=24;aa++)
for(let bb=aa+1;bb<=25;bb++){
 let g=gcd(aa,bb),a=aa/g,b=bb/g,L=a*b,W=new Set([0,L]);
 for(let k=1;k<a;k++)W.add(k*b);
 for(let k=1;k<b;k++)W.add(k*a);
 let w=[...W].sort((a,b)=>a-b),bad=0,mass=0,det=new Set();
 for(let z=0;z<w.length-1;z++){
  let u=w[z],v=w[z+1],i=Math.floor(u/b),j=Math.floor(u/a),
      d=(j+1)*a-i*b;
  det.add(d);
  if(v-u!==Math.min(d,a,b,a+b-d))throw Error("length");
  let lhs=Math.max((i*n+1)*b,(j*n+1)*a),
      rhs=Math.min(((i+1)*n-1)*b,((j+1)*n-1)*a);
  if(lhs>rhs){bad++;mass+=v-u}
 }
 let K=Math.ceil((a+b)/n)-1,m=Math.min(a,b),s=Math.min(K,m);
 if(det.size!==a+b-1||bad!==2*K||
    mass!==2*(s*(s+1)/2+(K-s)*m))throw Error("formula");
 tests++;
}
console.log(tests); // 3000
```

One additional exact rational test: remove one speed j from 1,...,n−1 and insert an integer x∈[n,2n]. The number of rows certified by strict sum<1 (not necessarily all safe rows) is:
| n | certified | tested |
|---:|---:|---:|
| 3 | 8 | 8 |
| 4 | 12 | 15 |
| 5 | 22 | 24 |
| 6 | 25 | 35 |
| 7 | 43 | 48 |
| 8 | 51 | 63 |
| 9 | 69 | 80 |
| 10 | 66 | 99 |
| 11 | 110 | 120 |
| 12 | 81 | 143 |
| 13 | 157 | 168 |
| 14 | 122 | 195 |
| 15 | 179 | 224 |
| 16 | 175 | 255 |
| 17 | 272 | 288 |
| 18 | 156 | 323 |
| 19 | 334 | 360 |
| 20 | 235 | 399 |

The sum is evaluated as an exact rational over integer numerators L(L+1)+2(K−L)m and denominators ab; no time search is needed to certify these rows. Uncertified rows are not asserted counterexamples.

Archive lenses: [S510 named Farey clock](https://github.com/eliottcassidy2000/each-problem/commit/6a8cfd7ab127168910f587ea648d5029848827e8), [S511c exact wall compiler](https://github.com/eliottcassidy2000/each-problem/commit/55ffec881461b246418452e1b1e7ad0d7e06c84c), [S514 universal coarse pressure potential](https://github.com/eliottcassidy2000/each-problem/commit/72c66ae2df53db06af0b31769583eda25c808af0). The [phase fence](https://github.com/eliottcassidy2000/each-problem/commit/4f3bc3cac957f7421e5448585d04d5dd9915a01e) also retains the common fast phase; here the exact pair labels cover collision cells rather than instantaneous points. The open global challenge is to show all such bad-pair interval covers fail, possibly by extracting forced intersections between bad-pair labels where the sum exceeds 1. No unrestricted proof is claimed.
