# Exact named-cycle and score fibers: the hidden ternary factorial

Archive pass 915, index 651/raw 652: [Opus S92h](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138). This transfers the archive's search for a complete combined invariant into a quantitative theorem about a much stronger, *named* observer.

## 1. Classical classification and the stronger banks

The question left by [pass 914](https://github.com/eliottcassidy2000/each-problem/commit/1220160686bb5150bb053ca32175b8e262f3ddfe) has a classical answer. Boussaïri, Ille, Lopez and Thomassé, [The C3-structure of the tournaments, Discrete Mathematics 277 (2004)](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf), Theorem 2, Corollaries 1–2: equal labeled cyclic-triangle tables are equivalent to interval inversions, and the maximal strong module partition is unchanged. On prime tournaments only identity or total converse is possible. Hadamard and Lagrange also independently identified this source in the research discussion. These are classical results, not new claims.

By the run reversal in pass 914, all named spanning-cycle counts at every subset and all named induced-card H counts have precisely the same fibers as the directed-triangle table: each contains the latter as its three-site subtable. The same is true after adjoining all named adjacency and skew-adjacency principal characteristic polynomials. For adjacency this follows either by the permutation determinant expansion into vertex-disjoint cycles (including even lengths) or the block proof below. For skew adjacency, an interval inversion replaces the internal skew block X by X^t while cross blocks have rank at most one; write them as 1 a^t and b 1^t. The determinant via the Schur complement depends on X only through det(zI-X) and 1^t(zI-X)^(-1)1, both unchanged by transpose. Initially take z away from the finite spectrum and extend as a polynomial identity. Restricting to any named subset leaves the intersection of that interval a module, so this works for all induced cards. Even the all-card spectra add no information to the triangle table.

The Gallai strong-module tree is common to every board in this fiber (apply Corollary 2 recursively). Each internal node has either a transitive quotient with k children, or an indecomposable quotient with k>=3. In the former independently permute the k children arbitrarily; in the latter independently choose the quotient or its converse. These choices give all boards by induction and are distinct on named labels. This yields the fiber count 2^p product(k!) over linear nodes, with p prime nodes, also pointed out by Hadamard. It is not a count of unlabelled isomorphism types.

## 2. New result: the score-constrained fiber is exactly a binary cube

For each internal node X, let its child blocks have positive sizes w_i. Call a prime node **balanced** if its quotient satisfies

    sum_{i->j} w_j = (W-w_i)/2   for every i, W=sum w_i.

Equivalently its signed skew quotient matrix kills the child weight vector. Let b be the number of such balanced prime nodes. Adding the entire labeled score vector to the cyclic-triangle table leaves exactly 2^b tournaments.

Proof: for any child U of X, the sum of full outdegrees within U includes exactly binom(|U|,2) internal arcs, plus |U| times its constant outgoing count outside U. Thus scores determine the outside contribution of every module:

    e(U) = (sum_{v in U} d^+(v) - binom(|U|,2))/|U|.

The weighted quotient outdegree of child U within X is e(U)-e(X), a quantity read from named scores and the common tree alone. In a linear quotient, these outdegrees are strictly decreasing along the total order (all weights positive), so they uniquely recover the child order. In a prime quotient the only alternatives are orientation and reversal; reversal preserves weighted degrees precisely under the displayed balance condition. Interior reversals do not change child sizes or their outside contributions. Conversely, choosing either direction at every balanced prime node preserves every full score, because the leaf score is the sum of the weighted contributions along its ancestry. All other quotient choices are forced. This proves the cube assertion, not just a rank count.

One named arc query per balanced prime node now recovers the exact orientation; an arc belongs to only one quotient (its endpoints' least common ancestor), so any arc-query algorithm must query each independent bit in the worst case, even adaptively. On a prime tournament the only surviving ambiguity is total reversal, and that survives the full named score precisely for a regular tournament.

## 3. Sharp maximum over n: v_3(n!), not floor((n-1)/2)

Let s_3(n) be the sum of ternary digits of n, and F(n)=(n-s_3(n))/2=v_3(n!) by Legendre's formula. Then

    max_T b(T) = F(n).
    max_{T strong} b(T) =
        F(n)-1   if s_3(n)=2 and n>=3,
        F(n)     otherwise (n>=3).

Therefore the largest named-score fiber has exactly 2^[v_3(n!)] boards, even after all the named induced spectra and Hamilton counts are read. For strong parents the same exponent loses exactly one when the ternary digit sum is two. The worst-case number of additional oriented-pair bits is precisely that exponent.

**Digit carry lemma.** At a balanced node there must be a carry in the base-three addition of its positive child sizes. To prove it, suppose the addition is carry-free and let H be the highest occupied ternary position. There are three possibilities at that position. If only one leading 1 occurs, the total W is less than 2*3^H, but some child size w>=3^H. A different child must divide the other weights into two equal sums, with w in one side, which requires W>2w. Impossible. If a single child has leading 2, W<3*3^H and w>=2*3^H, again impossible. If two different children have leading 1, of sizes u,v>=3^H, the balance equation at the first requires W>=u+2v>=3^(H+1), another contradiction. These exhaust the possible leading digits without a carry. Each unit of carrying reduces the sum of ternary digits by exactly two. Hence

    F(W)-sum_i F(w_i) = (sum_i s_3(w_i)-s_3(W))/2 >= 1

at a balanced node, and is nonnegative at all other nodes. Telescoping over the tree, using F(1)=0 at the leaves, gives b<=F(n).

**Attainment.** A complete depth-h ternary tree of cyclic triangle substitutions has 3^h leaves; every internal quotient is a triangle with equal child sizes and is balanced. It contributes (3^h-1)/2 bits. Write n=sum_h d_h 3^h with d_h in {0,1,2}. Use d_h such disjoint blocks and put all blocks in a total order. The number of independently balanced nodes is sum d_h(3^h-1)/2=F(n). If n is a power of three, the single block is strong for n>=3. If s_3(n)>=3, partition the blocks into three nonempty groups, place each group in a total order and substitute these three groups into a directed triangle. The resulting parent is strong, with all old balanced nodes retained. The upper bound then forces equality.

If s_3(n)=2, maximum F(n) cannot hold for a strong parent: the root has a prime quotient with at least three children. Equality in telescoping would require the root to have digit cost zero when unbalanced, or exactly one when balanced. The first would require sum child digits=2, impossible with >=3 children. The second requires sum child digits=4. A balanced ternary quotient is a directed triangle with equal child weights, so its child digit sum is a multiple of three, not four. A balanced four-child quotient is also impossible at this budget: from 2*out_i=W-w_i every child size has the parity of W, and W is even here, so each child is even and has ternary digit sum at least two. Five or more children contribute at least five. Hence root equality is impossible. To attain F(n)-1, split one of the two base-three power blocks of size >=3 into its three child blocks, losing exactly one balanced node. Now four blocks exist; arrange them in three nonempty groups and use the outer directed triangle as above. This is strong and retains F(n)-1 bits. The n=2 case has no strong parent, and n=1 is trivial.

Examples: n=9 gives 4 bits (16 boards), n=27 gives 13 bits (8192), n=125=(11122)_3 gives 59 bits; 125 has digit sum 7 and admits a strong maximizing family. At n=6 the unrestricted maximum is 2 bits versus 1 for strong; n=12 has digit sum 2 and strong maximum 4 rather than 5. At n=60=(2020)_3, F=28, so both maxima equal 28. These are exact residual orientation entropy counts, not the unlabelled tournament-count sequence.

## 4. Numerical replay and correction of S92h

S92h retains a single five-cycle per support and calls its 24 collapsed values the true packing polynomial (27). Its adjacency spectrum code discards all imaginary parts. Replace this by exact integer trace powers through degree n, determining characteristic polynomials via Newton identities, and use true cycle multiplicities in per-vertex and overlap profiles. The census from pass 914 gives these corrected counts for n=5,6,7:

| n | exact adjacency spectra | exact skew spectra | all named-length per-vertex profiles sorted separately | combined P, score multiset, profiles, overlap counts, both spectra |
|--:|--:|--:|--:|--:|
|5|9|2|9|12|
|6|28|6|31|50|
|7|168|11|246|388|

Overlap counts include zero intersections and repeated supports with distinct cycles. The combined read is still not complete at 6 or 7; this is an unmarked computation rather than the all-card theorem.

For the named theorem, exhaustive labeled enumeration for every n=2..6 groups by cyclic-triangle table and labeled scores, computes strong-module trees independently, and checks both fiber formulas for every group (32,768 labeled six-site boards alone). Results:

| n | cyclic-table fibers | with named scores | largest scored fiber | largest strong scored fiber |
|--:|--:|--:|--:|--:|
|2|1|2|1|none|
|3|2|7|2|2|
|4|11|56|2|1|
|5|208|932|2|2|
|6|8563|31244|4|2|

Replay JS:
```javascript
function verify(n){let E=[],tr=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){E.push([i,j]);for(let k=j+1;k<n;k++)tr.push([i,j,k])}let groups=new Map(),full=new Map(),m=(1<<n)-1;
for(let mask=0;mask<(1<<E.length);mask++){let r=Array(n).fill(0),d=Array(n).fill(0);for(let i=0;i<E.length;i++){let[a,b]=E[i];if(mask>>i&1){r[a]|=1<<b;d[a]++}else{r[b]|=1<<a;d[b]++}}let sig=0;for(let k=0;k<tr.length;k++){let[a,b,c]=tr[k];if((r[a]>>b&1)===(r[b]>>c&1)&&(r[b]>>c&1)===(r[c]>>a&1))sig|=1<<k}let key=sig+"|"+d.join(",");full.set(sig,(full.get(sig)||0)+1);if(groups.has(key))groups.get(key).count++;else{let x=1,y=1;for(let t=0;t<n;t++)for(let i=0;i<n;i++){if(x>>i&1)x|=r[i];if(y>>i&1)y|=m^r[i]^(1<<i)}groups.set(key,{count:1,strong:x===m&&y===m,r})}}
function decomp(r){function node(M){if(!(M&(M-1)))return[1,0];let mods=[];for(let q=M;q;q=(q-1)&M){let yes=true;for(let b=M^q;b;b&=b-1){let i=31-Math.clz32(b&-b);if((r[i]&q)!==0&&(r[i]&q)!==q){yes=false;break}}if(yes)mods.push(q)}let strong=mods.filter(q=>!mods.some(s=>(s&q)&&((s&q)!==q)&&((s&q)!==s)));let ch=strong.filter(q=>q!==M&&!strong.some(s=>s!==M&&s!==q&&(s&q)===q));let pop=x=>x.toString(2).replaceAll("0","").length;let weights=ch.map(pop);let out=ch.map((q,i)=>ch.reduce((s,x,j)=>s+((i!==j&&(r[31-Math.clz32(q&-q)]&x))?weights[j]:0),0));let isTransitive=ch.some((q,i)=>out[i]===pop(M)-weights[i]);let count=1,b=isTransitive?0:+out.every((v,i)=>2*v===pop(M)-weights[i]);if(isTransitive){for(let i=2;i<=ch.length;i++)count*=i}else count=2;for(let q of ch){let [c,z]=node(q);count*=c;b+=z}return[count,b]}return node((1<<r.length)-1)}
let max=0,maxStrong=0,classes=0;for(const [key,x] of groups){let [c,b]=decomp(x.r);if(x.count!==2**b||c!==full.get(+key.split("|")[0]))throw Error(JSON.stringify({n,key,x,c,b,full:full.get(+key.split("|")[0])}));max=Math.max(max,x.count);if(x.strong)maxStrong=Math.max(maxStrong,x.count);classes++}return {n,cyclicFamilies:full.size,scoreFamilies:classes,max,maxStrong}}
for(let n=2;n<=6;n++)console.log(verify(n))
```

## 5. Bridges and scope

The [regular module visibility](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pants_module_reversal_visibility_20261127/README.md) is refined by the exact weighted-quotient balance test. [The exterior rank ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342) distinguishes common named support from marked orientation; [the old transpose-collision census](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) overlooked the independent product of local reversals. The digit carry proof joins the project's ternary tree, factorial valuations and 27-versus-125 size structures literally: every hidden prime orientation costs at least one ternary carry. The [peer's factorial-normalized contact construction](https://github.com/eliottcassidy2000/each-problem/commit/cafe9dcf1faf56a6aa3956abe8ac6871a8986d05) is another case where factorial valuations count physical independent modes; neither result proves arbitrary Hamilton count coverage. A next test is the exact number of unlabelled classes in these maximal scored fibers after quotienting the module-tree automorphisms.
