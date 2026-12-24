# S227: unique return vertex and full graft-image interval

**PROVED, all orders.** Given an actual rooted strongly connected tournament, every inverse of the S225/S227 single-root graft has the SAME old root; all possible gadgets form an exact suffix interval. In particular there is a quadratic-time recognizer for all gadget sizes at once, and a unique recursive peeling for strong gadgets. This is a graph-level result, not state-space or scalar coverage.

Archive roots:
- [S227 graph-image hostile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session227_chan_pak_constructions_20261108/graft_images/PROOF.md), where two six-site rooted boards with the same physical state and inverse differ in graph-image membership.
- [S227 exact strongness and terminal faces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session227_chan_pak_constructions_20261108/boundary_escape/PROOF.md), where the marked endpoint of a two-site gadget controls escape.
- [S227 scalar-switch propagation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session227_chan_pak_constructions_20261108/adaptive_arithmetic/PROOF.md), where state congruence does not recover graph identity.
- Related peer: [Fermat's moving-root register rewrite](https://github.com/eliottcassidy2000/each-problem/commit/cf3efa257e53e143b714a816e70db3f02f5f588d). It gives equal register maps but different physical degree multisets. Our new rule recovers exact graph boundaries under the narrower single-return graft convention.

## 1. Intrinsic old-root test

Let T be strong, |V|=n>=3, with new root r. A valid inverse decomposition consists of a nonempty gadget B containing r, old root a outside B, and old nonroot set A0=V\(B union {a}), nonempty, with all B->a and A0->B. The predecessor is the induced tournament A=T[V\B] rooted at a, and the gadget is T[B] rooted at r.

Every such a is a sink in the induced out-neighborhood N+(r). Indeed every other out-neighbor of r must belong to B (all old nonroots beat r); all of B beats a. A tournament has at most one sink. Therefore the candidate a is unique and can be found using only the induced out-neighborhood of r. If there is no sink there is no inverse.

For that candidate a, let W=V\{a}, let O=N+(a) (inside W), and define

    B_max = W \ Anc_{T[W]}(O),
    B_min = Desc_{T[W]}({r}),

where ancestors/descendants include the named sets, so paths of length zero are allowed.

A subset B of W is a valid gadget iff it contains r, avoids O, and is successor-closed in T[W]. Indeed avoiding O is exactly B->a, and successor-closure is exactly (W\B)->B in a tournament. The largest successor-closed set avoiding O is B_max: a vertex outside it has a path to O, whereas a vertex inside has no edge into its complement. B_min is the smallest successor-closed set containing r. Hence there are no valid gadgets if r not in B_max; otherwise the entire set is exactly the successor-closed sets satisfying B_min subset B subset B_max.

Because T is strong, O is nonempty and B_max is not all W. Thus all nonempty allowed B leave a nonempty old nonroot set. The predecessor root reaches all old vertices by S226's exact strongness criterion, or directly because a simple path from a to another old vertex cannot visit B: its only exit from B would repeat a.

## 2. Exact suffix ambiguity, strong-gadget decoding

The SCCs of T-a are totally ordered C_1 -> ... -> C_k. Successor-closed subsets are precisely terminal unions of whole SCCs. Suppose B_max=C_j union ... union C_k and r belongs to C_i with i>=j. Then the full list of gadget inverse sets is

    C_t union ... union C_k,       j<=t<=i.

Their number is i-j+1, and they are strictly nested. No alternative old root or incomparable gadget cut is possible. Computing the induced out-neighborhood sink, SCCs, and first/last qualifying index takes O(n^2) operations on the adjacency matrix. The output can be represented by the ordered SCC list without enumerating exponentially many subsets.

There is a strongly connected gadget iff r lies in C_k and C_k subset B_max; in that case the unique strong gadget is C_k, including the singleton convention. Its labeled rooted induced graph and predecessor are both uniquely recovered. Iterating this inverse gives a canonical sequence for every construction using strong gadgets, until no such inverse exists. A seed that is itself peelable can of course be further decomposed; uniqueness refers to the complete peeling or to a prescribed terminal seed condition. It does not claim that nonstrong gadgets, arbitrary rerootings or all tournament operations have unique histories.

At most n-2 gadgets are possible. Equality holds precisely when the predecessor of the maximal B is an edge a->u and B is a transitive (n-2)-tournament with r its sink: then every terminal suffix of B is valid. The proof is that n-2 different choices require at least n-2 SCCs in B_max, at least one vertex per SCC, and r in the last; since |B_max|<=n-2, all these inequalities are equalities. Hence exactly (n-1)! labeled rooted tournaments attain the maximal ambiguity for every n>=3: choose a, choose u, order the remaining n-3 gadget vertices before r.

## 3. All-order labeled census

Let s(k) count strong labelled tournaments on k vertices, with s(1)=1 and s(2)=0. These counts can be computed recursively by total tournaments and the unique ordered SCC decomposition. For k>=1 define

    A(k)=sum_{k1+...+k_l=k, ki>=1}
        k!/(prod ki!) * prod s(ki) * w(k1,...,k_l),

with w=2^k-1 when l=1 and w=(2^k1-1)(2^k_l-1)2^(k-k1-k_l) for l>=2.

This counts rooted predecessors with k nonroot vertices whose root a reaches all and whose maximal B is as specified. For the former, a must beat at least one vertex of the FIRST SCC of A-a (then it reaches everything). For the latter, a must beat at least one vertex of the LAST SCC of A-a: otherwise that SCC could be moved into the maximal gadget, since it beats a and all remaining SCCs beat it. Conversely a hit in the last SCC prevents adding any terminal old SCC. Middle contacts are arbitrary. This gives w exactly.

For b>=t>=1 put

    G(b,t)=sum_{b1+...+b_l=b, l>=t}
        (b-1)!/((b_t-1)! prod_{i!=t} b_i!) * prod s(b_i).

This counts gadget tournaments of size b whose fixed root is in the tth SCC. Since B is maximal, its tth SCC has exactly t possible suffixes containing the root.

Then the number of strong labeled n-tournaments at a fixed root with exactly t inverse decompositions is

    R(n,t)=(n-1) sum_{b=t}^{n-2} binom(n-2,b-1) A(n-b-1) G(b,t).

Choose the unique a, then the remaining labels of the maximal B, the precursor, and the gadget. Every term makes a strong T by S226; maximality is ensured by the last-SCC hit. Uniqueness of a and B_max proves no overcount. Unrecognized strong boards equal s(n)-sum_t R(n,t).

Through order 6 the exact rows t=1,...,n-2 are:

|n|s(n)|R row|
|--:|--:|:--|
|3|2|2|
|4|24|12,6|
|5|544|176,48,24|
|6|22320|4360,920,240,120|

## 4. Exact replay

The following literal control compares all candidate subsets to the ancestor formula on all 33,864 labeled boards of orders 3 through 6, fixed root 0. There are 22,890 strong boards, 5,908 recognizable boards and 1,358 boards with multiple inverse sizes. No distinct old-root candidate occurs. Maximum n-2 is attained at every order.

```js
let total=0,strong=0,recognized=0,ambiguous=0;
for(let n=3;n<=6;n++){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let full=(1<<n)-1,hist=Array(n-1).fill(0);
function reach(A,s,mask){let prev=-1;while(s!==prev){prev=s;for(let i=0;i<n;i++)if(s>>i&1)s|=A[i]&mask}return s}
for(let m=0;m<1<<pairs.length;m++){let A=new Uint32Array(n),rev=new Uint32Array(n);pairs.forEach(([i,j],k)=>{let [u,v]=m>>k&1?[i,j]:[j,i];A[u]|=1<<v;rev[v]|=1<<u});total++;if(![...A].every((_,i)=>reach(A,1<<i,full)===full))continue;strong++;
let brute=[];for(let B=1;B<full;B+=2){let out=full^B;if((out&(out-1))===0)continue;let a=-1,ok=true;for(let i=0;i<n;i++)if(B>>i&1){let wins=A[i]&out;if(!wins||(wins&(wins-1))||(a!==-1&&wins!==a)){ok=false;break}a=wins}if(ok)brute.push([a,B])}
let pred=[],ac=0;for(let a=0;a<n;a++)if(A[0]>>a&1){let mask=full^(1<<a),max=mask^reach(rev,A[a],mask);if(!(max&1))continue;ac++;if(A[a]&A[0])throw Error('old root not sink');let min=reach(A,1,mask);for(let B=1;B<=max;B+=2)if((B&min)===min&&(B&max)===B&&reach(A,B,mask)===B)pred.push([1<<a,B])}
let canon=x=>x.map(z=>z.join(",")).sort().join(";");if(ac>1||canon(brute)!==canon(pred))throw Error('decomposition mismatch');hist[brute.length]++;if(brute.length)recognized++;if(brute.length>1)ambiguous++;
}console.log(n,hist)}
console.log({total,strong,recognized,ambiguous});
```

The enumeration equation was independently evaluated with ordered-composition sums and matched these positive-count rows. For example at n=6 masks [2,32,3,7,15,29] have four allowed gadget sets (bitmask 1,5,13,29) all with old root 1. The strong singleton gadget is the unique minimal strong inverse. This complements the S227 equal-state collision and the S226 exact integral guard: exact graph membership uses the root-neighborhood and SCC marks.

**Scope.** No claim on the unrooted count spectrum, physical numerical-state inversion, or all possible tournament construction operations.
