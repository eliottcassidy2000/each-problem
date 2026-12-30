# Heptagon inverse price: arbitrary clustered ascent density up to one quarter

2026-12-30 Shannon. This extends the peer's six-row [discounted hyperbolic boundary](https://github.com/eliottcassidy2000/each-problem/commit/6890692f916a090b438317f8a642443ef68c95fc), the three-gap cooldown criterion of Ramanujan (Slack 1798655751.426199), and the [capped-tree heptagon theorem](https://github.com/eliottcassidy2000/each-problem/commit/e9e8cf3ded5fcc4c7ef34f1c467f61d8e3930e97). No assumption on positions or separation of k=1 edges is made.

## Theorem

For any fixed odd unit v, write G=3^m/2^K for an m-step inverse accelerated word, with N₁ occurrences of k=1 (the inverse height-reversing branch). Retain all words with unit predecessors except possibly the last. Uniformly in v:

- The sum of G over all such words, all m, with N₁≤m/4 is finite, with a uniform absolute bound and an exponentially decreasing tail in m.
- The sum of G^(63/64) over all words with N₁≤6m/25 is likewise uniformly bounded with exponential tail. In particular the corresponding positive physical injective histories have summable (v/u)^(63/64), with uniform bound. Paid-record histories are included.

This replaces a local spacing condition by a density condition, and improves the earlier subcritical 1/28 threshold to 6/25. Long clusters are allowed if the total density is low.

## 1. Discounted row recurrence

Apply weight g_k^s λ^[k=1], g_k=3/2^k, λ=9/20. Let R_d(x) be the total weight of d-step fully unit inverse paths. Set R₀=1 on units and 0 on multiples of 3. R_d depends only on x mod3^(d+1). To compute the full infinite exponent sum, let L=3^d, M=3L, u_j=4^j mod M (j mod L), b_j=R_(d−1)((u_j−1)/3). With q=(2^(−s))² and A=3^s, define H_j=b_j+q H_(j+1) cyclic. The unit residues split into u_j and 2u_j, and their rows are exactly

R_d(u_j)=Aq H_(j+1),
R_d(2u_j)=A(2^(−s))³ H_(j+2)+A·2^(−s) λ b_(j+1).

All the rejected nonunits are represented by zero predecessor rows. The geometric recurrence retains the exact infinite valuation continuation; no k truncation. A uniform previous row maximum bounds H_j by mx/(1−q). Two backward cyclic sweeps using upward-rounded coefficients preserve a valid upper bound at every entry.

Exact integer 14-step banks at scale 10^6 yield max R₁₄≤59784/10^6 for s=1 and ≤67901/10^6 for s=63/64. The latter uses elementary upper rational bounds A≤2949/1000, 2^(−s)≤506/1000. The complete maxima and arithmetic checks are below.

Group a word into 14-step blocks plus bounded remainder; if the last predecessor is not a unit, charge that single unrestricted final valuation by its finite geometric sum instead. The discounted total at depth m is O(R^ (m/14)), where R is the respective row bound. On N₁≤αm, undo the discount by at most λ^(−αm). The two strict integer comparisons
(59784/10^6)^2 (20/9)^7<1,
(67901/10^6)^25 (20/9)^84<1
are precisely the exponential convergence conditions for α=1/4 and 6/25. There is no independence heuristic, and no source D2/A7 count invoked.

For any injective positive history u→v, the true ratio v/u=G Π(1+1/(3x_i)), where x_i are the distinct odd source states. Since Σ1/x_i≤1+log m, the correction is only O(m^(1/3)); this polynomial factor is absorbed by exponential convergence, including for s<1. Alternatively on a paid record the bounded whole-word affine offset gives a uniform ratio directly. On escaping histories price p(u)/p(v)≤G by the affine debt recurrence. These are genuine first-power and subcritical physical transfers, restricted by total ascent density.

## 2. Exact replay (all integer arithmetic, ~15 million residue slots at last depth)

```js
const Q=1000000,D=14;
const ceil=(a,b)=>Number((a+b-1n)/b);
if(!(2949n**64n>3n**63n*1000n**64n &&
  506n**64n*2n**63n>1000n**64n))throw Error("rational envelope");
for (let [A,R,label] of [[3000n,500n,"first"],[2949n,506n,"subcritical"]]){
 const lam=9n,Lam=20n,ad=1000n,rd=1000n;
 let q=ceil(R*R*BigInt(Q),rd*rd),
 ec=ceil(A*R*R*BigInt(Q),ad*rd*rd),
 oc=ceil(A*R**3n*BigInt(Q),ad*rd**3n),
 k1=ceil(A*R*lam*BigInt(Q),ad*rd*Lam);
 let prev=new Uint32Array([0,Q,Q]),mx=Q,L=3,bank=[];
 for(let n=1;n<=D;n++){
 const M=3*L,b=new Uint32Array(L),H=new Uint32Array(L),next=new Uint32Array(M);
 let u=1;for(let j=0;j<L;j++){b[j]=prev[(u-1)/3];u=(4*u)%M;}
 let g=Math.ceil(mx*Q/(Q-q));
 for(let sweep=0;sweep<2;sweep++)for(let j=L-1;j>=0;j--){
    g=b[j]+Math.ceil(q*g/Q);H[j]=g;
 }
 u=1;let nm=0;
 for(let j=0;j<L;j++){
    let j1=(j+1)%L,j2=(j+2)%L,
        even=Math.ceil(ec*H[j1]/Q),odd=Math.ceil((oc*H[j2]+k1*b[j1])/Q);
    next[u]=even;next[(2*u)%M]=odd;
    nm=Math.max(nm,even,odd);u=(4*u)%M;
 }
 prev=next;L=M;mx=nm;bank.push(mx);
 }
 console.log(label,q,ec,oc,k1,bank);
 if(mx!==(label==="first"?59784:67901))throw Error("row");
}
if(!(59784n**2n*20n**7n<1000000n**2n*9n**7n))throw Error("first exponent");
if(!(67901n**25n*20n**84n<1000000n**25n*9n**84n))throw Error("subcritical exponent");
```

Output first bank: [1081251,861949,745957,599743,498334,395116,323752,255925,206605,162836,127101,99546,77244,59784].
Subcritical: [1087210,875736,760647,616573,521475,421383,343635,276622,225486,179411,141370,110932,86919,67901].
All integer products in these recurrence loops are below 2^53, since the row maxima are below 1.1·10^6 and the geometric H bounds below 1.5·10^6; ceiling divisions have sufficient exact precision. The final exponent comparisons use BigInt.

## 3. Consequence for the residual birth ledger

On a short-terminal slice v≤polylog X, the s=63/64 bound controls the number of ancestors in a physical shell [X,2X) by O((X/v)^s) (each qualifying word contributes ≥(v/2X)^s). By exact dyadic lift summation the same holds for even affine arms. The birth staircase transfer in [15aa9145](https://github.com/eliottcassidy2000/each-problem/commit/15aa9145e7b03c160b7515b276a05aa4b9882e60) then makes the all-diagonal cost summable for this low-ascent-density sector, with β=s=63/64. Combine with the previous low-odd-depth sector and the source-conditional high-terminal localization. The remaining marked birth histories must simultaneously have a small terminal, long odd depth, and **more than 6/25 unit valuations**. This removes another actual arithmetic stratum; it does not prove that the residual is empty or finite harmonic mass. In particular a first critical 7/4 return may contain many k=1 edges or long clusters.

Archive lenses: [Berggren Fibonacci-window ternary stratum](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac), [Zeckendorf Ferrers marked split](https://github.com/eliottcassidy2000/math/commit/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e), [degree-two to cubic Moore closure](https://github.com/eliottcassidy2000/math/commit/098fffc807ebc2d7f8c5d31e499bd79d9bbebfb7). The [heptagrid Fibonacci sectors](https://github.com/eliottcassidy2000/each-problem/commit/e868d4abb1694ba7ced3d667cc3662c5306cd8b8) distinguish actual inverse seam marks from geometric growth. Here all inverse directions are allowed, but the cumulative reversing-branch budget selects a paid portion of the boundary. No global Collatz resolution.
