# Exact census and Bayes ambiguity of Plasma target-link classes

Read [clock_mixtures.tex lines 201–400](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/clock_mixtures.tex#L201-L400), following the prior L1–200 pass: branch-lattice mass test, irrational rotation obstruction to two visit orders, ordinary doubling links, finite linear independence at odd targets and the beginning of the genuine countable-mixture failure. The target-link theorem at lines 88–128 is used as stated, not independently established here. This note extends its elementary link geometry with a full finite census and statistical decoding ceiling.

For positive units n prime to three put an edge v→2v unless v≡2 or 8 mod9, with the special edge 2→4 retained. For a given fixed clock and phase, the source theorem identifies equality of target laws exactly with membership in the same link class.

## Full classes

Without the special edge, minimum representatives are exactly the residues 1,5,7,11,13,17,4,16 mod18 (positive representatives 1 through 18). Indeed an odd unit is minimal, and an even unit is minimal exactly when its half is 2 or8 mod9. The length m of its chain is one plus the number of consecutive allowed doubling steps. Since the residue cycle is 1,2,4,8,7,5, the multiplicities among these eight root residues by m=1,2,3,4 are (2,3,1,2). The exceptional edge merges {1,2} and {4,8}, removing just one minimal representative (4) and creating one size-four class.

Thus exact distinct classes touching [1,X] equal the count of integers ≤X in those eight residue classes, minus 1 if X≥4. This is 4X/9+O(1), and the complete-class size distribution for uniformly chosen minimal representatives ≤X tends to (2,3,1,2)/8. That is not the size-biased distribution for uniformly sampled targets.

For a uniform unit n≤X, v2(n)=t has limiting probability 2^(-t-1), and the odd part has a uniform independent residue among the six units mod9, by elementary congruence counting for each fixed t, with a geometric tail. The table counts among six residues where the full chain containing n has size j=1,2,3,4:

    t=0      2 2 1 1
    t=1      0 3 1 2
    t=2      0 2 1 3
    t≥3      0 2 0 4

Beyond t≥3 the lower chain boundary is no farther than four index positions, so the cycle determines the row. Hence full class size for a uniform target tends to (8,18,7,15)/48.

## Finite-range observation and exact reconstruction ceiling

When the unknown target is uniform among units ≤X, the observer must count only the members in that range. For a full class rooted at r of length m, exactly j<m members remain iff X/2^j<r≤X/2^(j−1), while all m remain iff r≤X/2^(m−1). Each condition is a count of one root residue class mod18, expressible by floors; add the special merge correction for the intervals of {1,2} and {4,8}.

The numbers of visible classes of size j therefore are

    j=1: 5X/18+O(1)
    j=2: X/8+O(1)
    j=3: X/36+O(1)
    j=4: X/72+O(1).

They sum to 4X/9+O(1), and their size-weighted sum is 2X/3+O(1). For a uniform target, the visible-class size law tends to (5/12,3/8,1/8,1/12). This differs materially from the full-class distribution because large targets' upper doublings often leave the prior window.

Even an oracle giving the exact observation law F at known clock and phase cannot resolve two members of a link class. Conversely by the source target theorem that oracle determines the exact class. Within the visible class the posterior is uniform. Thus the optimal exact-target success probability is (number of visible classes)/(number of units), tending to **2/3**. Conditional entropy tends to **13/24+(log2 3)/8 bits**. This is an oracle ceiling for any actual sample-based decoder; it is not an assertion that a finite sample achieves it. Restricting to odd targets gives class size one, consistent with the source. No new Collatz convergence or density-of-convergence claim.

## Finite replay
All X=1,...,2000 verified by direct walk to minimal classes versus the residue-floor count.

```js
function root(n){while(n%2===0&&(n/2===2||![2,8].includes((n/2)%9)))n/=2;return n}
function pred(X){let out=[0,0,0,0];for(let r=1;r<=18;r++){if(!([1,5,7,11,13,17,4,16].includes(r)))continue;let m=1,n=r;while(![2,8].includes(n%9)){m++;n*=2}const N=(T)=>Math.max(0,Math.floor((T-r)/18)+1);
for(let j=1;j<=m;j++){let hi=Math.floor(X/2**(j-1)),lo=j===m?0:Math.floor(X/2**j);out[j-1]+=N(hi)-N(lo)}}
if(X>=4){let a=Math.min(2,1+Math.floor(Math.log2(X/1))),b=Math.min(2,1+Math.floor(Math.log2(X/4))),c=Math.min(4,1+Math.floor(Math.log2(X)));out[a-1]--;out[b-1]--;out[c-1]++}return out}
let checks=0;for(let X=1;X<=2000;X++){let map=new Map;for(let n=1;n<=X;n++)if(n%3)map.set(root(n),(map.get(root(n))||0)+1);let c=[0,0,0,0];for(let v of map.values())c[v-1]++;if(c.join()!=pred(X).join())throw Error(X+":"+c+" != "+pred(X));checks++}console.log(checks);
```

Archive lenses: [single marked donor chain](https://github.com/eliottcassidy2000/math/commit/39e619dc2c309386421c513567f9378facb057ca) distinguishes a repeated register from full arithmetic wire capacity; [elliptic named quotient census](https://github.com/eliottcassidy2000/math/commit/307aa451d3244c2b33abc34616761621fd115cd5) keeps quotient symmetry and named field sign separate; [truncated Collatz seam tariff classes](https://github.com/eliottcassidy2000/math/commit/ac359574f59e7e567cd648f74bd505d5431090a1) distinguishes initial, seam and exit observations. Analogously the class root, entire doubling chain, and finite prior cut give three different counting laws. The recent peer [rounded image joint-residue collision theorem](https://github.com/eliottcassidy2000/each-problem/commit/45581c9b9544c9637d524d5258d1a16a9dc13466) offers a parallel distinction between visible marginal and full joint register. 
