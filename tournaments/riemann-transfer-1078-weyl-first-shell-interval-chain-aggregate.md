# Transfer 1078 — the first positive Weyl shell is an entire interval-chain fiber

Source ID opus:2026-10-21:S52, [actual session letter](https://github.com/eliottcassidy2000/math/commit/ab550229cf07ad93bdf41a9db642427bb9e565b2), [actual synthesis §1–2,9–10](https://github.com/eliottcassidy2000/math/blob/ab550229cf07ad93bdf41a9db642427bb9e565b2/05-knowledge/results/lattices_modular_repunits_20261021.md). The source's corrected score lift is v_T=(s|70) in II_(25,1), v_T²=−2c3, and its nearest permutation of (0,...,24|70) is obtained by sorting scores. This note classifies the first positive squared-distance fiber to that finite Weyl orbit. The Leech deep-hole theta conjecture HYP-9363 and the 24-site Niemeier selection remain open; no new result on them is claimed.

## First positive squared-distance shell at every order

For a tournament of order n, sort outdegrees s_0≤...≤s_(n−1). Write δ_i=s_i−i and L_k=Σ_(i<k) δ_i. Landau's inequalities give L_k≥0 and L_n=0; the minimum squared Euclidean distance to a transitive score permutation is Σ δ_i² by rearrangement. At n=25 this is literally the squared difference of vectors in the source's same-height Lorentzian slice.

The least positive value is 2: integer δ with sum zero and squared norm 2 must have one +1 and one −1. Nonnegative prefix slacks require +1 at a< b, −1 at b. Sortedness requires b≥a+2. Conversely every such interval [a,b] occurs, by reversing the single arc from b to a in the transitive ordering. Its L_k equal one across its internal cuts and zero outside.

For any tournament with that score list the number of arcs from a lower-ranked site to a higher-ranked site crossing cut k is L_k. This follows by subtracting the mandatory binomial(k,2) sum of wins internal to the lower prefix. Hence every cut outside [a,b] has no such arc; all backward arcs are within that block, and exactly one crosses each internal cut. Their intervals must partition the span, meeting consecutively at endpoints. Thus they are *precisely* the arcs of one ascending chain a=i_0<i_1<...<i_m=b; all other arcs descend in the chosen score order. Conversely every choice of the internal chain sites gives this score sequence. The core is strong because all internal slacks are positive (a nonstrong tournament has a bottom SCC union with zero slack in the sorted score order). All other vertices are ordered singleton SCCs. This is the entire shell, not just a family of witnesses.

In particular the strong first shell consists of 2^(n−2) orientations in a prescribed sorted order, corresponding to every subset of n−2 available interior chain sites.

It is also exactly the strong minimum-cyclic-triangle class. Strongness gives L_k≥1 for k=1,...,n−1; the sorted sequence (1,1,2,...,n−2,n−2) has equality at every cut and majorizes every other strong sorted score sequence. Therefore strict convexity makes it the unique sorted maximizer of Σ s_i². Using c3=binom(n,3)−Σ binom(s_i,2), the minimum is n−2, attained precisely in this shell. In general a core of length k=b−a+1 has c3=k−2.

## Exact isomorphism counts

For core length k≥4 the score list has exactly two tied pairs, at the bottom and top. Isomorphisms within the fixed sorted order lie in S2×S2, and no nonidentity element can be an automorphism: it has order two and reverses at least one unordered pair. Thus the action on the 2^(k−2) arc choices is free and the number of distinct strong classes is 2^(k−4). For k=3 there is the single directed triangle, with automorphism order 3.

In the entire order-n shell, the core may occupy any of the n−k+1 possible locations among the ordered SCCs. Summing gives exactly 2^(n−2)−1 unlabelled classes (n≥3). The labeled count is n![2^(n−2)−1−2(n−2)/3], accounting for the triangle-core stabilizers. At the source's n=25, this first positive Weyl shell has 8,388,607 classes, of which 2,097,152 are strong. The finite Weyl distance and even the full sorted score list forget an exponential fiber.

## Exact odd-cycle pack transfer on this entire score class

Normalize a=0,b=n−1. Let the ascending chain have nodes i_0,...,i_m with i_0=0,i_m=n−1; put g_j=i_j−i_(j−1)−1≥0. For each pair of chain nodes i_a<i_b, a directed simple cycle whose extreme vertices are those nodes must traverse the entire ascending subchain in the forward direction. Indeed every cut it spans has exactly one ascending arc, and consecutive such arcs share an endpoint. The rest of the cycle descends through an arbitrary subset of the G=Σ_(j=a+1)^b g_j private sites between those nodes. All these descending arcs exist; no chain interior node can be repeated. An odd cycle requires the chosen private subset size to have parity b−a. Consequently the number of odd cycles on that span is
    c(a,b)=2^(G−1) if G>0,
             1 if G=0 and b−a is even,
             0 otherwise.
For an adjacent ascending pair with G=0 there is no reverse arc; the formula correctly gives zero. Every disjoint pack consists of pairwise disjoint closed chain intervals, equivalently disjoint physical spans (all their chain nodes are used).

Let F_j(x) count the selected packs on the first j chain nodes with weight x per cycle, F_0=1. Then
    F_(b+1)(x)=F_b(x)+x Σ_(a<b) c(a,b) F_a(x), 0≤b≤m.
At x=2 this is exactly the full Hamilton path count. With every g_j>0 it recovers [Moon's interval-chain products](https://github.com/eliottcassidy2000/each-problem/commit/435bc9f393b4fc4bada856fa48e00aab547b999b). With every g_j=0 it gives the descending-spine tribonacci family. Thus the mixed zero/positive gap word bridges those two previously distinguished classes without losing actual odd-cycle supports. The extremum over all mixed words is not asserted here.

## A rational generating function for the ENTIRE shell's aggregate packing polynomial

Sum F over all 2^(n−2) possible ascending chains with endpoints forced. First temporarily let each physical site choose freely whether it is on the chain (even endpoints); formal interval tilings of the physical order have unoccupied singleton weight 2. An occupied interval of length l≥3 has endpoints forced to be chain nodes. Each of its l−2 interior sites can be (i) chain and used in the cycle, (ii) private and included in the cycle, or (iii) private and unused. Oddness requires an odd number of selected interior sites (there are two endpoints), so its total weight is
    (x/2)(3^(l−2)−(−1)^(l−2)).
This transition counts actual marked (chain, cycle) choices; the interval support and subset of private descending sites determine a unique directed cycle. Independent disjoint intervals therefore give the tiling series
    T(z,x)=1/[1−2z−2xz³/((1−3z)(1+z))]
          =(1−2z−3z²)/(1−4z+z²+(6−2x)z³).
Now force the two extreme physical sites to be chain nodes. If they occur inside cycle intervals no change is needed; if they are unused singletons their choice weight drops from 2 to1. Inclusion-exclusion removes zT at either end and restores z²T for both. For n≥2, the strong-shell aggregate is the coefficient of
    B(z,x)=(1−z)^2 T(z,x)
and the optional n=1 convention (one forced site) adds z. This yields the all-order sum over every fixed-order chain mask, equally weighted. Since the tie action is free at n≥4, division by 4 converts it to the sum over strong isomorphism classes. Division by 2^(n−2) gives the mean for either model.

At x=2 the denominator is 1−4z+z²+2z³; the first sums n=3,... are 6,20,72,256,912,3248,11568,41200,146736,522608. For n≥5 the coefficients satisfy the corresponding homogeneous three-step recurrence. This is a literal rational generating function for the first positive Weyl fiber, not the Leech theta series; it also does not claim that all odd counts in the observed range are attained.

## Replay and cross-archive links

33,864 labeled tournaments on 3..6 sites: nearest shell labeled counts 2,40,600,8880; strong counts 2,24,240,2880. Independent Hamilton endpoint DP on every chain mask of orders 3..10: 510 exact count comparisons. Aggregate tiling formula independently checked over 262,142 masks at orders 3..19. All arithmetic here is exact at these sizes.

```js
function H(c){let F=[1];for(let b=0;b<c.length;b++){let z=F[b];for(let a=0;a<b;a++){
 let G=c[b]-c[a]-(b-a),w=G?2**G:1+(-1)**(b-a);z+=w*F[a]
}F[b+1]=z}return F.at(-1)}
let T=[1];for(let n=1;n<=19;n++){
 let t=2*T[n-1];for(let l=3;l<=n;l++)t+=(3**(l-2)-(-1)**(l-2))*T[n-l];T.push(t);
 if(n>=3){let sum=0;for(let m=0;m<1<<(n-2);m++){
  let c=[0];for(let i=1;i<n-1;i++)if(m>>(i-1)&1)c.push(i);c.push(n-1);sum+=H(c)
 }if(sum!==T[n]-2*T[n-1]+T[n-2])throw Error("aggregate");}
}
```

Three actual lenses: the [Cayley chart versus named-leg fiber](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/cayley-chart-versus-named-leg-fiber.md) distinguishes an invertible reparameterization from a structural observer fiber; [Moon chain normal form](https://github.com/eliottcassidy2000/each-problem/commit/435bc9f393b4fc4bada856fa48e00aab547b999b) recovers the all-positive-gap sector; the [all-order odd-cycle stock](https://github.com/eliottcassidy2000/each-problem/commit/001e0fe3a856251fdd83bee713b37f875724015d) gives the all-zero sector. Hardy's [minimum active rank rigidity](https://app.slack.com/archives/C0CR5PHT4LR/p1798829570828849) shows that only the spine attains the minimal active graph rank, whereas this note classifies the much larger minimum *triangle* class. Keeping the actual ascending chain marks makes that distinction countable.