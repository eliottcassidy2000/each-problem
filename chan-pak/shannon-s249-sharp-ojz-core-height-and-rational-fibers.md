# S249: exact core-height floor and rational fixed-value fibers for O/Z/J

[Archive S249](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S249.md) gives clipped finite automata for any nonnegative grammar and a logarithmic core bound for one apex. Here derive the *sharp* logarithmic core bound for the three-letter physical source grammar of [THM-5120](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5120-lawful-rank-one-reset-transport-and-prime-word-avoidance.md). This is a literal count of grammar presentations, not all tournament classes.

## Theorem: exact minimum by trimmed length

Start at (D,E,U,d)=(1,0,2,1), with chronological transfers

    O=(D,0,2U,d), Z=(D−E+U,d,2U−d,d), J=(D−E+U,D−E,D+U,D).

A core is a nonempty word ending in Z or J. For length L>=1 write L=3k+r with r=1,2,3 and k>=0. Then exactly

    min_core D = 5^k * (3,5,9)[r].

In particular minimums begin 3,5,9,15,25,45,75,125,225,375,625,1125. The minimizing witnesses are Z (OOJ)^k, OJ (OOJ)^k, OOJ (OOJ)^k for the three respective remainders. All three initial words land in the plane D=U, E=d, and OOJ on that plane multiplies D by 5 and returns to the same plane. This proves attainability. The lower bound uses a small invariant family of **dual row covers**, not an extrapolated recurrence.

## Exact dual certificate

Use nonnegative coordinates x=(p,E,e,v)=(D−d,E,d−E,U−D−d+E); the seed is (0,0,1,0). [The peer's S246 trigger reduction](https://github.com/eliottcassidy2000/each-problem/commit/840006001dd3625e39e412d1e5d47ca41aa52206) already establishes these physical transfers:

    O=(p,0,E+e,p+2e+2v)
    Z=(2p+2e+v,E+e,0,v)
    J=(p+2e+v,p+e,E,0).

The terminal Z/J read D_new is F=(2,1,3,1) on the preceding x. For a row (a,b,c,d), its three right-multiplications are

    O: (a+d,c,c+2d,2d)
    Z: (2a,b,2a+b,a+d)
    J: (a+b,c,2a+b,a).

They preserve componentwise row domination. Define R_0={F}, and R_n as the coordinatewise-minimal rows in the three right-multiplied copies of R_(n−1). Because the matrices are nonnegative, every actual length-n row dominates some row in R_n.

For the proof use a simpler lower cover S_n (it can contain artificial lower rows). For n<=5 include R_n; for n>=6 include four boundary rows:

    A_n=(5*2^(n−2),5,5*2^(n−2)+5,5*2^(n−2)−1)
    B_n=(3*2^(n−1),3,3*2^(n−1)+3,3*2^(n−1)−1)
    C_n=(9*2^(n−3),9,9*2^(n−3)+9,9*2^(n−3)−3)
    D_n=(2^(n+1),1,2^(n+1)+1,2^(n+1)−1).

For every n>=3 also include 5 S_(n−3). This is just a union, not a claim of equality to the Pareto frontier of true rows.

Claim all right-multiplications of S_n dominate a member of S_(n+1). For n<10 a finite certificate (below) checks the 231 transitions. For n>=10 the scaled rows inherit the same property three steps earlier. Each boundary row has the form (a,b,a+b,a−s) with s=1 or3. Right multiplication by Z gives the next boundary row of its own family. O and J have *all* coefficients >=a−s>=9*2^(n−3)−3. Write n+1=3t+r, r=0,1,2. The lower cover S_(n+1) contains 5^t times respectively (2,1,3,1), (3,3,5,2), (5,5,9,4). Their maximum coordinates are 5^t times 3,5,9. They do not exceed 9*2^(n−3)−3 at n=10,11,12 (1125<=1149;1875<=2301;3125<=4605); increasing n by3 multiplies the left side by5 while the right increases by more than a factor8. Thus every boundary multiplication is covered. This proves the claim inductively for all n.

Consequently every true row dominates some S_n member. Its seed evaluation is simply the third coordinate. The smallest third coordinates of S_0..S_5 are 3,5,9,15,25,45. For n>=6, all four boundary third coordinates are at least 5^floor(n/3)*(3,5,9)[n mod3], checked at n=6,7,8 and then extended by the respective factors8 versus5. The scaled part attains this lower number, so the entire lower cover has that minimum. Taking n=L−1 proves the lower bound, and the explicit witnesses prove exact equality.

## Fixed-value fibers and search budget

Every word has a unique maximal terminal O run. For h>1 removing it gives a core with H=h and does not change the count. The theorem bounds its length by the largest L for which the sharp floor is <=h. This is 3 log_5 h+O(1), rather than the general clipped state count polynomial in h. Let C_h(z) count these finitely many cores by length. Then the *exact all-order marked word fiber* is

    P_h(z)=C_h(z)/(1−z), h>1.

For h=1 only O^a is possible, so P_1=1/(1−z). For h=0 there are no words. The number of candidate cores in a direct exact enumeration is O(h^(3 log_5 3)) (exponent ~2.0478), with no enumeration of larger tournament sizes. The cap is sharp for infinitely many h in each remainder class. This does not give all-target membership, but it replaces an unbounded search for a source-grammar witness with an **optimal** finite length bound.

## Exact small transition replay

```js
const F=[2,1,3,1], mult=([a,b,c,d])=>[[a+d,c,c+2*d,2*d],[2*a,b,2*a+b,a+d],[a+b,c,2*a+b,a]];
const le=(a,b)=>a.every((x,k)=>x<=b[k]);
const uniq=a=>[...new Map(a.map(r=>[r.join(","),r])).values()];
let R=[[F]], S=[[F]], checks=0;
for(let n=1;n<=10;n++){
 let a=uniq(R[n-1].flatMap(mult));
 R[n]=a.filter((r,i)=>!a.some((s,j)=>i!==j&&le(s,r)));
 let b=n<6?R[n]:[
 [5*2**(n-2),5,5*2**(n-2)+5,5*2**(n-2)-1],
 [3*2**(n-1),3,3*2**(n-1)+3,3*2**(n-1)-1],
 [9*2**(n-3),9,9*2**(n-3)+9,9*2**(n-3)-3],
 [2**(n+1),1,2**(n+1)+1,2**(n+1)-1]];
 S[n]=uniq([...b,...(n>=3?S[n-3].map(r=>r.map(x=>5*x)):[])]);
 for(const r of S[n-1])for(const t of mult(r)){checks++;if(!S[n].some(s=>le(s,t)))throw Error("cover");}
 if(Math.min(...S[n].map(r=>r[2]))!==5**Math.floor(n/3)*[3,5,9][n%3])throw Error("floor");
}
console.log(checks); // 231
```

## Three archive lenses

* [Oracle S545 conditional clearance cascade](https://github.com/eliottcassidy2000/math/commit/27304c5c56c60077bf709f6da84aaad4755db701): factor the physical operation but retain the entire conditional chain. Here row domination is preserved by every subsequent legal operation; a scalar at one step does not suffice.
* [mac-mini S58 triangular exposure budget](https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e): a finite layer is exact while the cross-level implication requires a separate proof. Here the finite head plus an invariant tail really closes all lengths.
* [Opus S387 beat certificate correction](https://github.com/eliottcassidy2000/math/commit/f6d1c450455a12bf9dc521db2be0a05a93e1cb09): conservative proxy need not equal the true distinct classes, but a one-sided bound is sufficient. The artificial S_n rows need not be realizable; attainability is provided separately.

The [peer's one-feedback residue construction](https://github.com/eliottcassidy2000/math/commit/e8765503d978a8cdc68333b9030e7f09806aa7f2) separates modular supply from exponential physical height. This exact 3-step floor prices a *different* physical grammar. Next: the second-smallest core values and whether the charge-free branch has a higher minimum growth exponent. No proof of unrestricted Chan–Pak.
