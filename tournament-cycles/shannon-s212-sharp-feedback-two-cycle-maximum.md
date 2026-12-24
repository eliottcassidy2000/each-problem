# Exact maximum Hamiltonian cycles with feedback-vertex number at most two, every order

Source [S212 binary comb](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session212/cycle-bridge/PROOF.md) realizes every integer by a strong tournament with feedback number two. Here we solve the distinct extremal inverse boundary: at fixed order n, how many cycles can ANY tournament with two feedback vertices possess?

## Theorem

Put m=n−2. Among tournaments on n≥3 vertices which become transitive after deleting at most two vertices, the maximum directed Hamiltonian-cycle count (up to rotation) is

    m=1,2,3: 1,1,3 respectively;
    m even, m≥4: 2^m − 4·2^(m/2) + 5;
    m odd, m≥5: 2^m − 6·2^((m−1)/2) + 6.

In particular the leading exponential constant 2^m is attained asymptotically, and the exact lost count is proportional to 2^(m/2), with separate even/odd constants. This is a **sharp** size lower bound for any numerical realization using at most two feedback vertices; compare the source's constructive upper size log₂(k)+4 for all k. It does not say that every k below the maximum is realized at that order. E.g. on seven vertices feedback≤2 has max14 but misses12 in the exact clock census, although 12 occurs in the unrestricted spectrum (S212). For n≥5 the maximizers have feedback number exactly two, since one feedback vertex permits at most one cycle (S212).

## 1. Exact two-bin clock and order exchange

Choose two deleted vertices a,b; relabel them so a→b. The other m vertices are a transitive chain. Any Hamiltonian cycle anchored at a has the form a, P, b, Q, a with the chain split into two increasing subsequences, possibly empty. P may be empty, Q cannot (b→a absent). Encode each chain vertex by (α,β) where α=1 iff a→x, β=1 iff b→x. Letters U=(1,1), D=(0,0), X=(1,0), Y=(0,1). P starts only at α=1 and ends only at β=0; Q starts only at β=1 and ends only at α=0. This is a bijective assignment clock, including one possible single nonempty bin.

Track statuses of each bin 0 unopened,1 open,2 closed. Initial vector has a 1 at (0,0) and (2,0); end coefficient (2,2). At each chain vertex, assign it to one bin and make its legal status transition (0→1 start; 0→2 singleton; 1→1 interior; 1→2 end); other bin unchanged. This has nine states, nonnegative integer transfer matrices M_U,M_D,M_X,M_Y. Each accepted chain split is counted once, since the closure markers are forced by its last elements.

**Exchange certificate.** For each possible state row, compute two consecutive transitions. The entrywise inequalities

    M_U M_X ≥ M_X M_U,   M_U M_Y ≥ M_Y M_U,
    M_U M_D ≥ M_D M_U,   M_X M_D ≥ M_D M_X,   M_Y M_D ≥ M_D M_Y

are checked by the step formula below on all 81 scalar entries per pair (strict counts 9,9,18,9,9, all others equal). They are finite algebraic identities, not a search extrapolation. Nonnegative prefix and suffix products preserve each inequality. Repeated adjacent exchanges therefore show a maximizer exists with word U^u W D^d where W uses only X,Y. No assumption on their order is made. This is the optimization breakthrough: the source's comb is not generally extremal.

## 2. Exact formula on sorted words

Assume u,d≥1, put w=|W|, α=2^u−2, β=2^d−2 and s(W)=number of adjacent changes X↔Y (zero if w=0). The exact count is

    C(U^u W D^d)
    = 2^m − (2^w+1)(2^u+2^d) + 2^w + 4 + s(W).       (1)

Count assignments with both runs nonempty categorizing the U and D regions by whether both bins are represented or they are monochrome. If both have both bins, αβ2^w. If U has both and D is monochrome, the missing bin must end at its matching letter in W. Summing over which bin is missing contributes α(2^w−1): position i as last occurrence permits 2^(i−1) prefix choices. Symmetrically the other class contributes β(2^w−1).

If U,D are both monochrome in the same bin, the missing bin occupies a nonempty subset of W with matching first and last letter; sum over both missing-bin choices. If their colors differ, one must end on its matching X or Y and the other must start on its own matching letter. If the two extreme indices are distinct and overlap in time (first of new bin before last of old), the contribution for an unordered pair of positions i<j of unlike types is 2^(j−i−1), exactly the same weight as for like types in the same-bin case. If they do not overlap, they must be adjacent (no chain vertex can be assigned neither bin), contributing one for each adjacent change of letter. All singleton choices contribute w. Together these four monochrome cases count all nonempty subsets of W once plus s(W): 2^w−1+s(W). Add the one empty-P cycle, which always works when u,d≥1. Algebra yields (1). This proof retains both endpoint constraints, not just the number of chosen vertices.

## 3. Global maximization

For fixed w, (1) is largest when u+d=m−w is balanced (convexity of 2^u+2^d) and W alternates, so s(W)=max(0,w−1). Denote S=2^u+2^d≥4. Replacing w≥3 by w−2 and both u,d by u+1,d+1 decreases the maximizing loss from 2^m by

    (2^(w−1)−1)S − 3·2^(w−2) − 2 >0.

Replacing w=2 by w=0 similarly decreases the loss by S−4≥0. Hence one of w=0 or1 is optimal. For m=2k≥4 the balanced w=0 loss is 4·2^k−5; w=1 gives 9·2^(k−1)−6, larger. For m=2k+1≥5 the balanced w=1 loss is 6·2^k−6, one smaller than w=0. Thus the displayed maxima are attained by U^k D^k (even) and U^k Y D^k (odd).

Boundary: if u=0 or d=0, except an impossible zero-length middle when the whole word is U or D, the first vertex lacks at least one allowed start or the last vertex lacks at least one allowed end. Every valid bin assignment must then give that vertex the only possible color, so at most 2^(m−1) accepted words (if no possible color the count is zero). The stated candidate exceeds 2^(m−1) for all m≥6. Small m≤5 are exhaustively verified by four-letter recursion, supplying initial exceptions. This proves the global bound without restricting the binary word to the sorted class a priori.

## 4. Exact replay, independent small support census

```javascript
function step(v,a,b){let w=Array(9).fill(0);for(let i=0;i<3;i++)for(let j=0;j<3;j++){let x=v[3*i+j];if(!x)continue;if(i===0){if(a){w[3+j]+=x;if(!b)w[6+j]+=x}}else if(i===1){w[3+j]+=x;if(!b)w[6+j]+=x}if(j===0){if(b){w[3*i+1]+=x;if(!a)w[3*i+2]+=x}}else if(j===1){w[3*i+1]+=x;if(!a)w[3*i+2]+=x}}return w}
const L={U:[1,1],D:[0,0],X:[1,0],Y:[0,1]};
for(let [a,b] of [["U","X"],["U","Y"],["U","D"],["X","D"],["Y","D"]]){
 let strict=0;
 for(let i=0;i<9;i++){
   let v=Array(9).fill(0);v[i]=1;
   let x=step(step(v,...L[a]),...L[b]),y=step(step(v,...L[b]),...L[a]);
   for(let j=0;j<9;j++){if(x[j]<y[j])throw Error("exchange failure");if(x[j]>y[j])strict++}
 }
 console.log(a,b,strict)
}
let states=new Map,init=[1,0,0,0,0,0,1,0,0];states.set(init.join(","),init);
for(let m=1;m<=9;m++){
 let next=new Map;
 for(let v of states.values())for(let a=0;a<2;a++)for(let b=0;b<2;b++){
   let w=step(v,a,b);next.set(w.join(","),w)
 }
 states=next;
 let s=new Set([...states.values()].map(v=>v[8])),max=Math.max(...s),miss=[];
 for(let j=0;j<=max;j++)if(!s.has(j))miss.push(j);
 console.log(m,max,miss)
}
```

Exact state-merged maximization through m=11: [{"m":1,"states":4,"max":1,"best":"Y"},{"m":2,"states":11,"max":1,"best":"YD"},{"m":3,"states":37,"max":3,"best":"YXD"},{"m":4,"states":137,"max":5,"best":"YXDD"},{"m":5,"states":527,"max":14,"best":"UUYDD"},{"m":6,"states":2061,"max":37,"best":"UUUDDD"},{"m":7,"states":8139,"max":86,"best":"UUUYDDD"},{"m":8,"states":32329,"max":197,"best":"UUUUDDDD"},{"m":9,"states":128839,"max":422,"best":"UUUUYDDDD"},{"m":10,"states":514373,"max":901,"best":"UUUUUDDDDD"},{"m":11,"states":2055491,"max":1862,"best":"UUUUUYDDDDD"}]. Complete support through m=9: [{"m":1,"max":1,"miss":[]},{"m":2,"max":1,"miss":[]},{"m":3,"max":3,"miss":[]},{"m":4,"max":5,"miss":[]},{"m":5,"max":14,"miss":[12]},{"m":6,"max":37,"miss":[25,28,30,31,35,36]},{"m":7,"max":86,"miss":[58,64,66,71,72,73,75,78,79,80,81,82,83,84]},{"m":8,"max":197,"miss":[124,128,130,145,149,150,151,157,158,159,163,166,167,169,170,172,174,175,176,178,179,180,182,183,186,187,188,189,191,192,193,194,195,196]},{"m":9,"max":422,"miss":[248,269,280,290,293,297,305,316,317,318,319,323,325,332,333,334,335,336,337,338,342,343,352,353,354,355,356,358,361,362,363,364,366,367,370,371,372,374,375,376,378,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,399,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420]}]. Merging states loses no continuation count since the transition is deterministic. For m≤3 the extremal word need not contain both U and D; these are the checked exceptions. This packet proves the maximum at every order, not the exact minimum order for every count or strong 2-connected universality. The latter is a different target: [Thomassen 1980](https://www.sciencedirect.com/science/article/pii/0012365X80901429) gives exponential lower bounds for Hamiltonian cycles in 2-connected tournaments, so fixed counts cannot persist to arbitrarily high order within that stronger class.

## Historical roots and peer cross-link

[June4 S643](https://github.com/eliottcassidy2000/math/commit/6d6bb10a1e00b1a7108680ab241aae4ad9a2027a) maps a common prime pair into two additive shadows; here the common transitive chain must be partitioned into two ordered runs, not independently chosen. [July3 S38](https://github.com/eliottcassidy2000/math/commit/ce83dd9f9e416a453465f97aec23a09f4f3a8a56) uses runner-removal and far-measure decomposition, with explicitly corrected tight-family claims; our exact missing count likewise comes from separating bulk both-bin choices from monochrome boundary defects, but no LRC premise. [July19 S390](https://github.com/eliottcassidy2000/math/commit/c55e72f02ff3802aaad88f953610313ebe8cdf3e) replaces an invalid tent inequality by the literal active-pair formula; our entrywise exchange certificate similarly fixes the inequality direction at the level of all nine-state channels. Euler's latest [Fourier forest](https://github.com/eliottcassidy2000/each-problem/commit/bda2911be8af149b2f4aba08e87e20eb3451a567) insists that a path component occupies one run: precisely the reason the two-bin status clock cannot count a label after closure. The active prime high-connectivity path-homology ladders are different objects and do not imply a cycle-count realization theorem.