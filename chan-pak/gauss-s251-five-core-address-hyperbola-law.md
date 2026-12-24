# S251: Two-term hyperbola law for positive fixed-core flank addresses
2026-12-24. This counts physical compiler addresses, not distinct Hamilton values. Sources [S251](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S251.md) and [arbitrary core two-flank formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/ternary/PROOF.md).

For a fixed actual colored core, write its source formula on positive addresses A,B as
    H(A,B)=L AB+i A+o B+d(g(A)+g(B))+R(A mod2,B mod2),
where d=H(C)>0, L=d+k_+>0, i=i_+≥0, o=o_+≥0, and R takes four fixed values (including the constant −d). The inherited recurrence is g(0)=g(1)=1, g(2q+1)=g(q), g(2q)=g(q)+q+(q mod2) for q≥1.

## The theorem
Let N(X) count positive integer address pairs with H≤X. For every fixed colored core,
    N(X) = (X/L) log X + C X + o(X),
where
    C=(2γ−1−log L)/L−Σ_(a≥1) δ_o(a)−Σ_(b≥1) δ_i(b),
    δ_v(a)=1/(La)−(1/d) log(1+d/(La+v)).
Both correction sums converge absolutely. Equivalently
    C=−(1+log L)/L
      −(1/d) log[ Γ(1+(o+d)/L) Γ(1+(i+d)/L)
                     / (Γ(1+o/L) Γ(1+i/L)) ].
No uniformity over growing core order is asserted. Uniform-contact cuts are included for A,B≥1, but axes A=0 or B=0 are excluded and repetitive leading-zero paddings are not counted.

## Step 1: fixed-flank asymptotic
For B≥1 let t=floor(log2 B) and z_j be bit j (j=0 least significant). Unwind g:
    g(B)=1+Σ_{j=0}^{t−1}(1−z_j)(floor(B/2^(j+1))+(floor(B/2^(j+1)) mod2)).
Hence g(B)/B differs by O((1+log B)/B) from Σ_(j≥0)(1−z_j)2^(−j−1), with z_j=0 beyond the leading bit. In any macroscopic interval B/X∈[a,b] with b>a≥0, the finitely many low bits are equidistributed by periodicity. Truncating after h bits gives uniform approximation error ≤2^(−h); the above error tends uniformly to zero away from B=0. Thus B/X and g(B)/B have independent limiting uniform distributions on [a,b] and [0,1]. Equivalently, the joint scaled counting measures X^−1 Σ_B δ_(B/X,g(B)/B) converge on bounded positive intervals to Lebesgue product measure. This does not require any random model for g.

For fixed A=a≥1, H(a,B)=(La+o+d g(B)/B)B+O_a(1). Since La+o>0, the target H≤X bounds B/X, and its limiting set has a boundary of Lebesgue measure zero. Therefore
    #{B≥1:H(a,B)≤X}/X → ∫_0^1 [La+o+dt]^−1 dt
                                =(1/d)log(1+d/(La+o)).
The same statement in the column swaps o with i. Each δ_v(a) is the main-order loss against the reference product LaB≤X, is nonnegative, and is O(a^−2).

## Step 2: finitely many small flanks plus a uniform tail tariff
Because 1≤g(B)≤B+O(log B) and d,i,o are nonnegative, there is a constant K with
    L AB−K ≤ H(A,B) ≤ L AB+K(A+B+1).
Compare against the positive hyperbola count D(X)=#{A,B≥1:LAB≤X}. Any address gained beyond this hyperbola has LAB between X and X+K. Its number is O(sqrt X) by choosing the smaller factor and noting at most O(1) larger integers in the width-K/L product interval. On the other side, consider lost addresses with min(A,B)>M and take A≤B (swap the roles for the other half). Then A≤sqrt(X/L); only B satisfying
    (X−K(A+1))/(LA+K) < B ≤ X/(LA)
can be lost. For each such A the number is O(X/A²+1), with constants depending only on the fixed core. Summing gives O(X/M+sqrt X). Thus the limiting density difference between D and N comes entirely from the finite rows/columns A≤M or B≤M, up to an error O(1/M) after division by X. Their overlap is finite. Apply Step 1, then let M→∞. This gives
    (D(X)−N(X))/X → Σ δ_o(a)+Σ δ_i(b).
The elementary Dirichlet hyperbola identity yields D(X)=(X/L)log X + ((2γ−1−log L)/L)X+O(sqrt X), proving the theorem. Summing log ratios with Γ(z+1)=zΓ(z) and the elementary asymptotic Γ(M+a)/Γ(M+b)∼M^(a−b) gives the equivalent gamma expression.

## Check: singleton core, empty selected core set
Here d=1,L=2,i=1,o=0 and H=g(A)+g(B)−1+2AB+A+(A mod2). The gamma factors cancel, so
    N(X) = (X/2)(log X−log 2−1)+o(X).
Exact address counts for X=1000,10000,100000,1000000 are 2594,37552,491032,6061393. Accordingly N(X)/X−(log X)/2 tends toward −(1+log 2)/2≈−0.84657359 (the four observed values are −0.85987764,−0.84997019,−0.84614273,−0.84636228). These are counts of addresses, not distinct outputs.
```js
let G=[1,1];for(let b=2;b<=1000000;b++){let q=b>>1;G[b]=G[q]+(b%2?0:q+(q%2))}
for(let X of [1000,10000,100000,1000000]){
 let count=0;for(let A=1;A<=X/2;A++)for(let B=1;B<=X/(2*A);B++)
 if(G[A]+G[B]-1+2*A*B+A+(A%2)<=X)count++;
 console.log(X,count,count/X-Math.log(X)/2);
}
```

## Connections
The theorem supplies a quantitative reason that five-core address supply is ample on average (Θ(X log X)), yet says nothing about the sparse complement of attained integers. The logarithmic term comes from the two independent numeric flanks, the linear term from the small-flank boundary distribution. [S167 octonion transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S167.md) distinguishes composite covers from a common quotient; [S169 quadratic guard collision lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S169.md) keeps the collision-test lattice independent of the existence of an actual lift; [S131 Zeckendorf carry gates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S131.md) suggest the concrete complementary low-bit reversal register. Peer [Shannon's joint height and prime wheel](https://github.com/eliottcassidy2000/each-problem/commit/da4517fa2493bd4a1aea641d10a6ddc8344626c0) likewise keeps a continuous ratio and a separate arithmetic digit register. The present theorem handles unconditional address mass and its boundary correction; it gives no uniform estimate for a single target fibre or the five-core covering conjecture.
