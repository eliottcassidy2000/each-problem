# S216 transfer: exact nested interval obstruction and multi-bin run ceiling

**PROVED**, with exact finite coefficient certificates. No global Chan–Pak exclusion.

## 1. Inherited eleven-value menu

From [S216 interval](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/interval/PROOF.md) and [S216 star](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/star/PROOF.md), take the eleven strong rooted cores G_d, d=-7,-5,...,13, with H(G_d[U])=36 Q_U(2)+d H(U). Here Q_U(t) counts t labeled paths spanning U, allowing empty paths; F_U(j) counts j ordered nonempty paths. Thus H=F(1), Q_U(t)=sum_j binom(t,j)F_U(j).

The strong outputs need not be transitive. Applying the same menu again to a previous output is physically legal but the prior proof only guarantees spacing 2H(U), not adjacent odd values. We test its literal double nesting, retaining all the needed profile coefficients.

## 2. All-color run support

Let G be any rooted tournament v, A its outneighbors, B its inneighbors, and nu the maximum matching size of the directed A->B cross graph. For t>=1 write

    Q_(G[U])(t)=sum_(j>=0) c_(t,j) F_U(j).

Each of the t labeled exterior words has an ordered list of gaps (including both ends; the empty word has one gap). In each gap, an empty choice is allowed at an end or when its two exterior neighbors form a directed edge; a nonempty U-run is allowed when predecessor->v->successor, with absent endpoint conditions omitted. Enumerating permutations, cutting them into t possibly empty exterior words, and multiplying the gap polynomials e+fz gives c_(t,j). The bijection is unique because module runs are maximal within each color. For nonempty U the F_U(0) term is zero.

Then c_(t,j)>0 for exactly 0<=j<=t+nu. Indeed, if q<=t colors contain module runs, there are j-q disjoint intervening outside paths from A to B. Each owns one cross arc, and these form a matching, so j<=t+nu. Conversely, for j<=t begin with j distinct singleton clones in distinct colors. For j>t choose a matching of size j-t; use its disjoint edges between j-t+1 clones in the first color and put one clone in each other color. Insert all remaining outside vertices into a nonempty path by the ordinary tournament insertion lemma, without removing any existing separator (for j=0 simply use a path cover of the exterior). The resulting cover has exactly j marked runs. This witnesses a skeleton on TT_j. This direct positive multi-bin proof agrees with the inherited [S197 Laurent shift bandwidth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/path-polynomials/CONSEQUENCES.md); we do not claim that bandwidth as new.

Consequently the highest Newton index for a chain of rooted contexts with matching sizes nu_1,...,nu_l is exactly t+sum nu_i in the induced symbolic evaluation operator: each layer has a positive highest coefficient in the Q basis (Newton inversion does not alter the coefficient of the highest index), and lower indices cannot catch up. Thus repeated two-run wrappers successively increase the necessary profile jet. This is a formal coefficient statement, not an assertion of minimal distinguishable physical profiles at every fixed seed order.

## 3. Full second-read bank for eleven cores

For each original G_d the matching number is one, so Q2 reads exactly F1,F2,F3. Using the literal rows and root below, the exact gap coefficients (c1,c2,c3) are:

| d | root | outgoing bit rows | (c1,c2,c3) |
|---:|---:|---|---|
| -7 | 0 | 4,5,88,19,35,15,59 | 1036, 1082, 366 |
| -5 | 5 | 2,12,25,97,11,23,55 | 1052, 1078, 354 |
| -3 | 0 | 2,96,11,19,7,29,61 | 1068, 1038, 330 |
| -1 | 4 | 2,4,9,163,15,87,31,119 | 1976, 1870, 570 |
| 1 | 3 | 2,4,161,7,15,91,31,123 | 2128, 2018, 630 |
| 3 | 0 | 2,12,9,113,39,71,23 | 1080, 1008, 288 |
| 5 | 0 | 2,12,25,81,35,15,55 | 1108, 1022, 290 |
| 7 | 3 | 2,4,97,7,15,91,155,63 | 2176, 1988, 588 |
| 9 | 4 | 2,4,9,99,15,87,151,63 | 2064, 1884, 532 |
| 11 | 3 | 2,4,49,7,43,203,31,95 | 2216, 1984, 560 |
| 13 | 0 | 2,8,3,53,71,151,47,95 | 2128, 1748, 444 |

In particular all eleven c3 are different. This is information absent from the common H leading coefficient 36.

A reproducible evaluation of this table: for every permutation p of the exterior vertices and every split i=0..|p|, form the one-word gap poly for p[0:i] and p[i:]; multiply and add. The three columns are degrees 1,2,3. The same enumeration with just one word gives (d+72,36) at degrees1,2. The maximum is three by Section2, not an assumption from the table. Independent literal subset-DP checks of both reads on each core with singletons, TT2, TT3, C3, and a strong4 seed give 55 matches; Q2 is the sum of subset H products. This correctness uses the all-order skeleton bijection, not finite interpolation.

## 4. Exact sharp gap of double nesting

Put U=TT_k, k>=1. Its F1=1, F2=2^k-2, F3=3^k-3*2^k+3. For the double nested physical tournament G_e[G_d[TT_k]], its count is EXACTLY

    H_(d,e)(k)=A_d 3^k+B_(d,e) 2^k+C_(d,e),
    A_d=36 c3(d),
    B_(d,e)=36[c2(d)-3c3(d)+e],
    C_(d,e)=36[c1(d)-2c2(d)+3c3(d)]+ed.

For every k>=5 ALL 121 values are distinct and their minimum distance is exactly

    72*2^k-14.

For k=3,4 the minimum is respectively 44,220 (all distinct). Thus no adjacent odd pair exists at any same-scale k>=3 in this precise nested bank. At k=1,2 the menu has repetitions and one pair at distance two in the sorted list.

Proof: within a fixed d the e spacing is exactly 2H(G_d[TT_k])=72*2^k+2d, minimized at d=-7. For different d, order the pair by A with A_y>A_x. Its difference minus the proposed minimum is

    a 3^k+b 2^k+c,
    a=A_y-A_x>0,
    b=B_y-B_x-72,
    c=C_y-C_x+14.

All 6655 cross-inner pairs satisfy a*3^7 > max(0,-b)*2^7+max(0,-c) by the displayed integer table. This strict inequality propagates for k>=7 because the left side triples while the two terms on the right at most double. The remaining k=5,6 have exact minimum 2290 and 4594 by direct sorted enumeration. For k=3,4 the same exact sort yields 44 and 220. Thus for every k>=5 the internal d=-7 pair supplies equality and no cross-inner pair improves it. Reproducible integer checker:

```js
const tab = [[-7,1036,1082,366],[-5,1052,1078,354],[-3,1068,1038,330],[-1,1976,1870,570],[1,2128,2018,630],[3,1080,1008,288],[5,1108,1022,290],[7,2176,1988,588],[9,2064,1884,532],[11,2216,1984,560],[13,2128,1748,444]];
const E=tab.map(x=>x[0]), R=[];
for (const [d,c1,c2,c3] of tab) for(const e of E)
  R.push({d,e,A:36*c3,B:36*(c2-3*c3+e),C:36*(c1-2*c2+3*c3)+d*e});
let count=0;
for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){
  let x=R[i],y=R[j];if(x.d===y.d)continue;if(x.A>y.A)[x,y]=[y,x];
  let a=y.A-x.A,b=y.B-x.B-72,c=y.C-x.C+14;
  if(BigInt(a)*3n**7n<=BigInt(Math.max(0,-b))*2n**7n+BigInt(Math.max(0,-c)))throw Error("tail");
  count++;
}
if(count!==6655)throw Error("pair count");
for(let k=1;k<=6;k++){
 const values=R.map(r=>BigInt(r.A)*3n**BigInt(k)+BigInt(r.B)*2n**BigInt(k)+BigInt(r.C)).sort((a,b)=>a<b?-1:a>b?1:0);
 let min=values.slice(1).reduce((m,y,i)=>m===null||y-values[i]<m?y-values[i]:m,null);
 if(min!==[0n,0n,44n,220n,2290n,4594n][k-1])throw Error("prefix");
}
```

This does not rule out nesting with different scales k, other contexts, repairing old arcs, or target-dependent rebuilding. It proves that a particular tempting *same-scale* repeated interval menu loses its adjacency, with sharp expanding spacing rather than a heuristic no-go.

## 5. Connections

- [S215 fixed caps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/fixed-caps/PROOF.md) distinguishes fixed profiles from growing jets.
- S216's star matching rank supplies the physical third clock upon a second cover, rather than inventing a scalar recursion.
- [S216 exact inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/inverse/PROOF.md) retains saturated hidden coordinates because later continuations can expose them; the c3 difference here is an explicit example of an extra required coordinate.
- Euler's [order-six cap collision](https://github.com/eliottcassidy2000/each-problem/commit/52bc4fdbc5ec2dc0266f362a34c1027bb06aa09d) is the complementary inverse obstruction: equal H and Q2 can no longer read all profiles in that larger alphabet. Our previous S215 two-read inverse was scoped to seeds through five; the nested star likewise exposes the next named coefficient.

The successful path for three-core arithmetic remains a selection theorem, not a repeated use of the eleven fixed offsets.
