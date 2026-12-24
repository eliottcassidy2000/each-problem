# S245: primitive physical cube has an exact Cantor limit and scalar-growth phase

Archive [S245](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S245.md), [THM-5117](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5117-physical-cut-switches-reversal-cancellation-and-primitive-sparse-cubes.md), [full interface proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session245_physical_spectrum_20261110/interfaces/PROOF.md). Pass 145, 2026-12-24 UTC.

The source constructs a physically strong k-module cube with coefficient gcd 2, 2^k distinct counts and exact minimum difference 50*37^(k-2) for k>=2. We derive its scalar growth across all lengths, and a quantitative fractal limit with nonconstant log-periodic phase.

## All lengths are disjoint

Use the archived modules (h13 cell followed by k-1 h37 cells, unselected sink on each). Their common coordinates are h_1=13,A_1=64, h_(j+1)=37h_j, A_(j+1)=704A_j+192h_j. After adding the final protected closure the count is H=h+2A-T. The raw T recurrence is

    T_1 in {6,8},
    T_(j+1)=37T_j+G A_j+L h_j,
    (G,L) in {(102,12),(96,32)}.

The selected endpoint coordinate E=0 kills the remaining cross term, so every displayed state is physical. Nonnegativity and induction give 0<=T_j<=A_j: base immediate; the next T is <=139A_j+32h_j <= A_(j+1). Since h_j<=A_j, every output lies in [A_j+h_j,2A_j+h_j] subset [A_j,3A_j]. Because A_(j+1)>=704 A_j, counts at different k can never coincide.

Put r=37/704, b=2496/667, a=64+b. Then

    A_k=a*704^(k-1)-b*37^(k-1),
    64*704^(k-1)<=A_k<=a*704^(k-1).

Thus the number of **distinct** integers of this entire infinite family at most X grows as Theta(X^d), d=log 2/log 704=0.10571459685... . The upper bound uses disjoint cubes of all admissible smaller lengths; the lower includes every cube whose maximum is <=X. No ambiguous representations or overlaps have been discounted.

## Exact normalized limiting support

Normalize H_k by 704^(k-1). The minimum uses T_1=8 and (G,L)=(102,12) in each later cell; the coefficient signs in THM-5117 certify this choice. Let

    alpha=a*(2-102/667)=125.12489182695...,
    sigma=6a/704=0.57734768979...,
    beta=a*(2-96/667)=125.73426630013... .

At the minimum, solve its scalar affine recurrence:

    T_k=8*37^(k-1)
       +102a*(704^(k-1)-37^(k-1))/667
       +(156-102b)(k-1)*37^(k-2).

Consequently the normalized minimum equals alpha+O(k r^(k-1)). In fact the leading error is -(156-102b)(k-1)r^(k-1)/37, with nonzero coefficient, so the absolute error is Theta(k r^(k-1)) as k→infinity.

For i>=2 the normalized positive coefficient is

    c_i/704^(k-1) = sigma r^(k-i) - (6b+260)/704 * r^(k-2).

This follows by substituting the closed A_(i-1),h_(i-1) into the archived c_i=37^(k-i)(6A_(i-1)-20h_(i-1)). The first negative coefficient, reoriented so it is a positive switch from the minimum, has normalized size 2r^(k-1). Hence the uniform normalized count measure converges to the law of

    Z=alpha+sigma Σ_(j>=0) B_j r^j,

where B_j are independent fair bits. One can couple each finite later bit with the leading k-1 infinite bits in reverse module order, and the initial bit with any independent fair bit. The minimum error, sum of coefficient errors and omitted geometric tail all total O(k r^(k-1)). This proves a Wasserstein-infinity upper bound of that order and the same Hausdorff upper bound for supports (for every point of either support there is a point of the other within the bound). The minimum offset supplies the matching Hausdorff lower bound.

The limiting support is a strongly separated two-map Cantor set with ratio r=37/704; maximum alpha+sigma/(1-r)=beta. Its Hausdorff and box dimensions coincide:

    delta=log 2/log(704/37)=0.23529532164... .

For completeness, length-l cylinders are disjoint scaled copies of the full set, diameter sigma*r^l/(1-r), and the gap between consecutive level-l cylinders is at least sigma*(1-2r)r^(l-1)/(1-r). Thus a ball of length proportional to r^l meets uniformly boundedly many cylinders (each mass 2^-l). This proves the upper mass estimate O(t^delta) for every interval of length t, and covering plus the mass distribution argument gives both dimension formulas. No external fractal theorem is required.

## Nonconstant phase for the actual distinct-count function

Let F be the CDF of Z, and C(X) count distinct scalar outputs <=X across all k>=1. Uniformly for 64<=w<704*64,

    C(704^(k-1) w)
       = 2^k (1+F(w)) - 2 + O(k^delta).

Indeed all k-1 earlier cubes have max <=3a*704^(k-2)<64*704^(k-1); no later cube enters because the next min is >=64*704^k. Their total contribution is exactly 2^k-2. The current cube, by the coupling above and the uniform interval mass estimate, differs from 2^k F(w) by O(2^k (k r^(k-1))^delta)=O(k^delta), since r^delta=1/2. The resulting normalized phase is 2(1+F(w))/w^d. It is nonconstant already on the plateau 64<=w<alpha. These are exact asymptotic scalar counts of the whole archived sequence of primitive cubes, in contrast to a parameter-count upper bound for a noninjective grammar.

## Exact finite recurrence controls

```js
let checks=0;
for(let k=1;k<=16;k++){
 const all=[];
 for(let mask=0;mask<2**k;mask++){
   let h=13n,A=64n,T=(mask&1)?8n:6n;
   for(let i=1;i<k;i++){
     const bit=(mask>>i)&1;
     T=A*(bit?96n:102n)+37n*T+h*(bit?32n:12n);
     A=704n*A+192n*h; h*=37n;
   }
   const H=h+2n*A-T;
   if(H<A+h||H>2n*A+h)throw Error("band");
   all.push(H);checks++;
 }
 all.sort((a,b)=>a<b?-1:a>b?1:0);
 if(new Set(all).size!==2**k)throw Error("collision");
 if(k>=2){
   let g=all[1]-all[0];
   for(let j=2;j<all.length;j++)if(all[j]-all[j-1]<g)g=all[j]-all[j-1];
   if(g!==50n*37n**BigInt(k-2))throw Error("spacing");
 }
}
console.log(checks); // 131070
```

This uses the independently audited physical interface recurrence, not a new literal adjacency DP at order 113. At k=1..5 normalized minima are 133,125.859375,125.18034325,125.12869172,125.12513808; normalized maxima 135,126.140625,125.75138615,125.73494338,125.73429018, converging to the displayed endpoints.

## Structural dictionary and scope

S245 primitive scalar lattice versus exact positive spacing meets S238 [golden word phase](https://github.com/eliottcassidy2000/each-problem/commit/b45aca585e10ff4522b2fdab368be76782a89290) and S244 [two-index hyperbola](https://github.com/eliottcassidy2000/each-problem/commit/585ced1eac111b1ee2249151934f3c3311a93912): here the entire count family is injective, sparse, and fractal, while the two-index bank has abundant representations but unknown occupancy. Cauchy's [changing-reservoir chain mass](https://github.com/eliottcassidy2000/each-problem/commit/bc12eea2970cc44c8de8cef4f89e5ec5bdecf503) distinguishes another infinite architecture (positive bounded representation density). The exact ratio 37/704 emerges from physical integer interface growth and is not a claim about arbitrary tournament symmetries. Scalar gcd 2 does not establish any unrestricted approximation or completeness. Chan–Pak remains open.
