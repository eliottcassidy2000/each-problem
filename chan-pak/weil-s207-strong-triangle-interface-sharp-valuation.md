# Sharp strong triangle-module repair at every size

Transfer 577/5415, chronological index 5224, [S193](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S193.md). **Proved all-order strong extension with exact three-adic repair budget, plus an all-bin profile transfer.** This closes the load-bearing strongness gap in the archived ordered-triangle repair, not an arbitrary target theorem or a proof that the full content is 1 everywhere.

Archive lenses: [triangle rearming/interface budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/triangle_rearming/PROOF.md), [power window boundary carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/power_windows/PROOF.md), [intact module divisibility](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/block_divisibility/PROOF.md). Peer [odd-cycle binomial packing wrapper](https://github.com/eliottcassidy2000/each-problem/commit/6fb4b745133f15ffeb806c289575874c5b4d60a9) likewise makes a strong global wrapper out of a reducible block carrier. Here we track an exact valuation rather than a limiting distribution.

## 1. Statement

Let T be the ordered join of m directed triangle modules C=C3. For m>=2, every r with 1<=r<=floor(m/2) admits an induced **strong** extension U by exactly r vertices with

    v_3(H(U)) = v_3(g(U)) = m−2r,

where g is the gcd of the complete ordered path-cover evaluations P_d(U). If m is odd, r=ceil(m/2) also admits a strong extension with both valuations zero. For m=1, one birth is enough. Consequently the minimum number of added vertices needed to make the ordered join of m triangles strong with a Hamilton count coprime to 3 is exactly ceil(m/2).

The lower bound, including the bound for every path-cover coordinate, is the inherited S193 orbit argument: at most 2r triangle modules meet a *used* old/new adjacency in any spanning ordered cover; independently rotate each untouched module and obtain free orbits divisible by 3^max(m−2r,0).

## 2. A physical final-apex join law

Take nonempty old blocks A and V with ordered arcs A->V. Add x so x beats exactly a set S in A and loses to every vertex of V. Put F=H(A+x), h=H(A), e=#old Hamilton paths ending in S, R=#ordered two-path covers of A whose second path is nonempty and starts in S (first path may be empty). Then

    H((A->V)+x) = (F+e−R) H(V) + R P_2(V).

Proof by cutting at x in a Hamilton word. If no V vertex precedes x, the A+x path must not end at x (V follows); its count is F−(h−e), followed by an arbitrary Hamilton path of V. If V precedes x and x is last, the count is h H(V). Otherwise there is a nonempty V part before x, x is followed by an A vertex in S, and the two A parts contribute R. The first V part is nonempty and its second part is arbitrary, giving P_2(V)−H(V). These disjoint cases give the identity. More generally, if x beats a vertex of the first SCC of A, then the whole U is strong: x reaches all old vertices, and every old vertex reaches x through V.

## 3. Sharp construction

Use the archived two-triangle splitter B=(58,124,121,16,96,72,9) on C->C with one added vertex beating the first named vertex of each triangle, and D=(2,12,9,1) on one triangle with one added vertex. Their H,P_2 pairs are (41,712) and (5,32). For A=C->C using the same mask S=9, F=41, e=3, R=45. Indeed each start-root in C contributes 3 to its two-bin response (by symmetry, (12−3)/3=3). At the first triangle this is multiplied by 12 for unrestricted later bins; at the second by 3 for earlier vertices forced into the first bin, giving 36+9=45. The resulting intercept is −1.

For 1<=r<=floor(m/2), put s=m−2r. Use the first two triangles as A; on r−1 disjoint pairs in the remainder perform the archived B birth, leaving s old triangles. Form their ordered join V=B^(r−1)->C^s. The final x beats S solely in A. Thus every original arc is preserved, exactly r births are used, and U is strong. The sole empty-V exception m=2,r=1 is B itself. Otherwise the law gives

    H(U) = 45*712^(r−1)*12^s − 41^(r−1)*3^s
         = 3^s [45*712^(r−1)*4^s − 41^(r−1)].

The bracket is a unit modulo 3. Thus the valuation is exactly s, and the inherited lower bound on all coordinates makes v_3(g)=s as well.

For m=2r−1>=3 at the last birth budget r, leave two triangles for A and form V=B^(r−2)->D from the remaining original triangles, using r−1 births. Then

    H(U)=45*712^(r−2)*32−41^(r−2)*5,

a unit mod 3. Again U is strong and all old arcs survive. For m=1 use D. This proves sharpness at every m, with no extra global connector vertex.

## 4. Exact all-bin formula and a new primitive-content target

Let P_d(T) count assignments of all vertices to d labeled directed paths, allowing empty paths. For a general A,S define e_d as count with a designated bin ending in S (other d−1 bins arbitrary), R_d as count in d+1 bins with one designated post-x bin starting in S (other d bins arbitrary), and F_d=P_d(A+x)/d. Set P_0(V)=0 for nonempty V. The physical split-at-x identity is

    P_d((A->V)+x) =
      d [ R_d P_(d+1)(V) + (F_d+e_d−R_d) P_d(V) − e_d P_(d−1)(V) ].

To prove, choose the bin of x (d choices), split it at x, and distinguish whether V pre-x piece is empty and A post-x piece nonempty. If V pre-piece empty and A post-piece nonempty, there are F_d−(P_d(A)−e_d) valid A counts and P_d(V) V assignments. If both are empty, there are P_d(A)−e_d A assignments and P_(d−1)(V) V assignments (neither distinguished V slot available). If both V pre-piece and A post-piece nonempty, there are R_d A assignments and P_(d+1)(V)−P_d(V) V assignments. If V pre-piece nonempty and A post-piece empty, V post-piece must be empty, giving P_d(A)[P_d(V)−P_(d−1)(V)]. Summing these disjoint cases proves the formula. It reduces to Section2 at d=1 and retains all mixed profile data.

For the actual seeds the polynomials are

    c(d)=P_d(C)=d^3+2d,
    b(d)=P_d(B)=d^7+12d^5+24d^3+4d,
    f(d)=P_d(D)=d^4+4d^2.

These are checked by integer binomial interpolation: each P_d has degree at most the order, vanishes at zero, and literal subset convolution determines all values 1..order. For A=C->C, S=9, cyclic uniformity in each C gives

    e_d=(c(d)−c(d−1))/3 * (c(d)+c(d−1)),
    R_d=(c(d+1)−c(d))/3 * (c(d+1)+c(d)),
    F_d=b(d)/d.

For the even-budget construction V has P_d=b(d)^(r−1)c(d)^s; for the odd completion V has P_d=b(d)^(r−2)f(d). Consequently every profile coordinate is now explicit, not only the height. Exact tests through m=100 find gcd(P1,P2,P3)=3^max(m−2r,0) throughout this construction. This strengthens the finite evidence for **full** primitive strong completions, but is NOT asserted for every m. For example using only P1 and P2 leaves an extra factor 7 at m=3,r=2, eliminated by P3. The proven all-order conclusion is the three-adic one.

## 5. Replays, boundaries

The eight literal strong height checks: (m,r,H)=(2,1,41),(3,1,537),(3,2,1435),(4,1,6471),(4,2,31999),(5,1,77733),(5,2,384357),(5,3,1025075). Polynomial seed checks use direct subset convolution; the profile formula and first-three gcd are evaluated exactly up to m=100. No unbounded gcd extrapolation is used.

```js

function H(rows){let n=rows.length,A=(1<<n)-1,dp=new BigUint64Array((A+1)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1n;for(let s=1;s<=A;s++)for(let i=0;i<n;i++)if(dp[s*n+i])for(let r=rows[i]&~s;r;r&=r-1){let b=r&-r;dp[(s|b)*n+31-Math.clz32(b)]+=dp[s*n+i]}let h=0n;for(let i=0;i<n;i++)h+=dp[A*n+i];return h}
const C=[2,4,1],D=[2,12,9,1],B=[58,124,121,16,96,72,9],join=vs=>{let n=vs.reduce((a,v)=>a+v.length,0),off=0,rows=[];for(let v of vs){let post=((1<<n)-1)^((1<<(off+v.length))-1);for(let r of v)rows.push((r<<off)|post);off+=v.length}return rows};
let count=0, data=[];
for(let m=2;m<=5;m++)for(let r=1;r<=Math.ceil(m/2);r++){let s=m-2*r,vs=s===-1?[C,C,...Array(r-2).fill(B),D]:[C,C,...Array(r-1).fill(B),...Array(s).fill(C)];if(m===2){data.push({m,r,n:7,H:H(B).toString()});count++;continue}let rows=join(vs),n=rows.length;if(n>18)continue;let S=9;rows=rows.map((x,i)=>S>>i&1?x:x|1<<n);rows.push(S);
 let h=H(rows), expected=s===-1?45n*712n**BigInt(r-2)*32n-41n**BigInt(r-2)*5n:45n*712n**BigInt(r-1)*12n**BigInt(s)-41n**BigInt(r-1)*3n**BigInt(s);
 if(h!==expected)throw Error("count");data.push({m,r,n:n+1,H:h.toString()});count++
}
console.log({count,data})

function profile(rows,d){let n=rows.length,A=(1<<n)-1,dp=new BigUint64Array((A+1)*n),h=new Array(A+1).fill(0n);h[0]=1n;for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1n;for(let s=1;s<=A;s++)for(let i=0;i<n;i++)if(dp[s*n+i]){h[s]+=dp[s*n+i];for(let r=rows[i]&~s;r;r&=r-1){let b=r&-r;dp[(s|b)*n+31-Math.clz32(b)]+=dp[s*n+i]}}let v=h.slice();for(let j=2;j<=d;j++){let w=new Array(A+1).fill(0n);for(let s=0;s<=A;s++){for(let t=s;;t=(t-1)&s){w[s]+=v[t]*h[s^t];if(!t)break}}v=w}return v[A]}
let gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a, pc=d=>d**3n+2n*d, pb=d=>d**7n+12n*d**5n+24n*d**3n+4n*d,pd=d=>d**4n+4n*d*d;
for(let [rows,f] of [[C,pc],[B,pb],[D,pd]])for(let j=1;j<=rows.length;j++)if(profile(rows,j)!==f(BigInt(j)))throw Error("seed polynomial");
let P=(m,r,d)=>{let s=m-2*r,V=x=>s===-1?pb(x)**BigInt(r-2)*pd(x):pb(x)**BigInt(r-1)*pc(x)**BigInt(s);let E=(pc(d)-pc(d-1n))/3n*(pc(d)+pc(d-1n)),R=(pc(d+1n)-pc(d))/3n*(pc(d+1n)+pc(d)),F=pb(d)/d;return d*(R*V(d+1n)+(F+E-R)*V(d)-E*V(d-1n))};
let count2=0;for(let m=3;m<=100;m++)for(let r=1;r<=Math.ceil(m/2);r++){let s=Math.max(m-2*r,0),v=gcd(gcd(P(m,r,1n),P(m,r,2n)),P(m,r,3n));if(v!==3n**BigInt(s))throw Error("finite gcd");count2++}console.log({count2});

```

This result counts added vertices, not old-arc resets or arbitrary re-realizations, and it does not force a prescribed value such as 3H+2. The exact full-profile polynomial can be used to search for a uniform odd-prime-content argument.
