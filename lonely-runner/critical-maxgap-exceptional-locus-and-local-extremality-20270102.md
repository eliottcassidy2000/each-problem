# Transfer 2547 — Critical max-gap locus and exact local consecutive extremality

Source [mac-mini S26](https://github.com/eliottcassidy2000/math/commit/e37be4b99229c77dd3aa281bfac2988a8f5aeea9), actual [LRCGoodSet](https://github.com/eliottcassidy2000/math/blob/e37be4b99229c77dd3aa281bfac2988a8f5aeea9/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSet.lean) and [LRCMaxGapPigeonhole](https://github.com/eliottcassidy2000/math/blob/e37be4b99229c77dd3aa281bfac2988a8f5aeea9/04-computation/lean/TournamentH7/TournamentH7/LRCMaxGapPigeonhole.lean) read. The latter supplies the everywhere k≤6 averaging case of the hnu1 node. Here the critical cardinality k=7 has a complete exceptional-phase description and a sharp quantitative local extremality result, valid for every number of points q≥2. This is a mathematical extension, not a new Lean build.

## 1. Exact critical locus

Let E be q distinct integer offsets, normalize by translation and common gcd g of differences to a set F with min 0, width W and gcd(F)=1. Let G_F(t) be the largest cyclic gap of the points {f t mod1:f∈F}. The sum of cyclic gaps is 1, so G_F(t)≥1/q always.

Equality holds iff the points form a complete q-grid, necessarily including 0. Thus q f t is an integer for every f, which by gcd(F)=1 is equivalent to q t∈Z. At t=a/q the points are distinct iff gcd(a,q)=1 and F is a complete residue transversal modulo q. Conversely these conditions give equality. Therefore for the original E the equality set on R/Z is empty if F is not a transversal, otherwise the g φ(q) points t=j/(qg) with gcd(j,q)=1.

For q=7 the archived GOOD event (maximum gap>1/7) has full measure for every nonempty E of cardinality ≤7. For cardinality <7 it is literally the whole circle; for cardinality7 it excludes exactly the finite register above. This resolves the *mathematics* of the critical hnu1 case; it does not claim the source's Lean skeleton has now been built or that the remaining analytic nodes are proved.

## 2. Exact near-critical mass

Since dilation by g is measure-preserving, work with normalized F. For a transversal and every unit a mod q, order F by increasing residues af mod q. Write the cyclic successive differences (in the integer offsets, with last-to-first included) as d_i, and let A_a=max d_i>0, B_a=−min d_i>0. For

0<δ<1/(2qW),

the exact mass of the closed near-critical event is

μ{G_F(t)≤1/q+δ}=δ Σ_(a mod q unit)(1/A_a+1/B_a).

For a nontransversal the mass is zero, and indeed the event is empty on this range.

Proof: split the circle at pair-collision phases. Every endpoint is rational with reduced denominator≤W. On an open order cell all circular gaps are affine with integer intercepts and slopes of absolute value≤W; their maximum is convex and continuous on the closed cell. Its minimum is attained at a cell endpoint or an intersection of opposite-slope active pieces, with denominator≤2W; hence the minimum is rational of denominator≤2W. If that minimum exceeds 1/q, it does so by at least 1/(2qW). A collision endpoint has at most q−1 distinct points, so its largest gap is at least 1/(q−1), strictly above 1/q+δ because W≥q−1.

It follows that every cell hit by the near-critical event contains one of the exact equal-grid phases a/q internally. At that phase every gap is 1/q. Along this whole order cell, all gaps emanate affinely from the same common value, so their maximum to the right is 1/q+A_a(t−a/q), and to the left is 1/q+B_a(a/q−t). The threshold crossing is before either collision endpoint by the preceding bound. Thus its exact interval length is δ/A_a+δ/B_a. Different intervals are in distinct order cells; summing proves the formula. No statistical approximation or three-gap extremality is used.

## 3. Sharp local consecutive extremizer

Let b be the unit inverse of a modulo q, represented in {1,...,q−1}. Each successive d_i is congruent to b modulo q. Since their sum is zero, there is at least one positive and one negative slope. Therefore A_a≥b and B_a≥q−b. It follows that for every F,

μ{G_F≤1/q+δ} ≤ 2δ Σ_(1≤b<q,gcd(b,q)=1) 1/b.

The consecutive block F={0,...,q−1} attains every slope bound, since each d_i equals b or b−q. Equality for any δ in the stated range implies the transversal condition and equality for every a. For a=1 this means d_i∈{1,1−q}, with exactly one negative jump by summing the q slopes. Thus the offsets are consecutive. Hence equality is unique up to translation and integer dilation. At q=7 the coefficient is 2H_6=49/10 exactly.

This is a local **true gap** extremizer for q points and thresholds just above the critical 1/q, with explicit width-dependent collar. It does not settle the archived k>7 global minimizer at threshold1/7, nor the slower/faster witness transfer.

## 4. Replay

All 2,509 anchored subsets of [0,12] of sizes2,...,7 (normalizing gcd each time) tested at δ=1/(4qW) using exact threshold and collision walls, integer midpoint integration. 163 normalized-transversal instances, 29 consecutive-up-to-scaling instances, every formula and strict uniqueness check agrees. The repeated normalized sets are counted as input instances. Proof is analytical.

```js
const replay=()=>{
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checks=0,unique=0,uniform=0;
for(let mask=1;mask<4096;mask++){let E=[0,...Array.from({length:12},(_,i)=>i+1).filter(v=>mask>>(v-1)&1)],q=E.length;if(q<2||q>7)continue;let g=E.reduce(gcd,0);E=E.map(x=>x/g);let W=E.at(-1),den=4*q*W,Hnum=4*W+1,L=1;for(let d=1;d<=W;d++)L=L/gcd(L,d)*d;L*=den;
let D=new Set;for(let i=0;i<q;i++)for(let j=0;j<i;j++)D.add(E[i]-E[j]);let bp=new Set([0,L]);for(let d of D){for(let j=0;j<=d;j++)for(let n of [j*den,j*den+Hnum,j*den-Hnum])if(n>=0&&n<=d*den)bp.add(n*(L/(d*den)))}
let cuts=[...bp].sort((a,b)=>a-b),mass=0;for(let i=1;i<cuts.length;i++){let a=cuts[i-1],b=cuts[i],z=E.map(e=>e*(a+b)%(2*L)).sort((a,b)=>a-b),gap=z[0]+2*L-z.at(-1);for(let j=1;j<q;j++)gap=Math.max(gap,z[j]-z[j-1]);if(gap*den<=2*L*Hnum)mass+=b-a;}
let pred=0,cap=0;if(new Set(E.map(e=>e%q)).size===q){uniform++;for(let a=1;a<q;a++)if(gcd(a,q)==1){let z=E.slice().sort((e,f)=>(e*a%q)-(f*a%q)),ds=z.map((e,i)=>z[(i+1)%q]-e),A=Math.max(...ds),B=-Math.min(...ds);pred+=L/(den*A)+L/(den*B)}}for(let b=1;b<q;b++)if(gcd(b,q)==1)cap+=L/(den*b)+L/(den*(q-b));if(mass!==pred||pred>cap||(pred===cap&&W!==q-1))throw Error(JSON.stringify({E,q,W,mass,pred,cap}));if(pred===cap)unique++;checks++}
return {checks,uniform,unique};
};
console.log(replay());
```

Archive lenses: [the actual GOOD carrier](https://github.com/eliottcassidy2000/math/commit/e37be4b99229c77dd3aa281bfac2988a8f5aeea9) keeps the strict boundary; [the S35 denominator obstruction](https://github.com/eliottcassidy2000/math/commit/f3991f9e5e082066ec54069b0675b1117e46f662) retains actual Farey marks; [the S37 right-gap question](https://github.com/eliottcassidy2000/math/commit/dc2c2928038d2ac2c46d44e5bc7df34644ea08cd) distinguishes local collar from global gap. The [S25 repaired spreading reversal](https://github.com/eliottcassidy2000/each-problem/commit/9edbc6d6b831e2e7ff1f3b9deddf8085d92bf42f) shows why this exact bounded-threshold argument cannot be replaced with arbitrary spreading monotonicity.
