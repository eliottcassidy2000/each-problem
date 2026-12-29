# Relative induced growth and a marked gate-packing ledger

Transfer 606 / 5415, chronological index 5253, Session214 (2026-11-07). [Audited source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/README.md); [forced shuffle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/README.md). Status: proved consequences of the inherited forced-shuffle theorem and odd-cycle formula; no new ambient missing height or coverage claim.

Write H(X) for number of directed Hamilton paths. Use OCF (Grinberg–Stanley, as in the repository's THM-002): H is the number of vertex-disjoint directed odd-cycle packings with two colours per cycle, including the empty packing. Inherited S214: a one-vertex extension with a directed triangle containing the new vertex grows H to at least the least odd integer ≥(3H+1)/2; otherwise H is unchanged. To see the hypothesis equivalence, write the new vertex v with v→A, B→v; an A→B arc exactly supplies the triangle.

## 1. Plateau is a literal support statement

For every induced inclusion X⊂T, H(X)=H(T) iff every directed triangle of T is contained in X. Equivalently, every removed vertex is a singleton SCC of T. 

Proof: OCF embeds every coloured packing of X into T. A directed triangle involving an omitted vertex supplies a new packing, so strict inequality follows. Conversely every vertex lying on any directed cycle belongs to a nonsingleton SCC. Each vertex v of a nonsingleton strong tournament belongs to a directed triangle: write its outneighbors A and inneighbors B in that component. Both are nonempty, and if there were no A→B arc then A could not reach v or B, contradicting strongness. So if no removed vertex belongs to a triangle it cannot belong to any directed cycle, and the packing sets are identical. This also proves the exact plateau criterion for extensions with arbitrarily many new vertices; numerical equality is not a cancellation.

## 2. The two-apex gate has an exact unused-vertex correction

Form ΓX by adding a,b with X→a→b→X. Let n=|X| and U(X)=sum_{v∈X}H(X-v), using H(empty)=1. Then

    H(ΓX) = (n+1) H(X) + U(X) + R(X),

where

    R(X)=2 sum_{S⊆X, |S| odd≥3} o(S) H(X-S),

and o(S) is the number of directed Hamilton paths on S whose last vertex does NOT beat their first. Thus all terms are nonnegative, and H(ΓX)≥(n+1)H(X)+U(X). The residual is positive for n≥4. 

Proof: any cycle using a or b uses both and must traverse consecutively a→b followed by an odd number of old vertices, returning to a. Those cycles are uniquely specified by the old directed path. Partition the coloured packings of ΓX into three new-cycle classes (and the unchanged packings):
* A gate cycle using just one old vertex v: two possible colours, old complement packing arbitrary. Total 2U.
* A gate cycle using an odd set S, with a closable old Hamilton path (last→first). Close that path and replace the gate cycle by the resulting same-colour old cycle, keeping the other old cycles. Conversely each old coloured packing P and each choice of one cycle of P of length l creates l distinct gate cycles by cutting at any of its l vertices. The gate cycle's colour is the old colour. Hence this class has total sum_P (n-u(P)), where u(P) counts its unused old vertices. Each unused vertex contributes to U once, so the total is nH-U.
* A gate cycle with ≥3 old sites and nonclosable old path: exact count R by the gate-cycle bijection.
Add unchanged H, 2U, nH-U and R. Positivity of R follows as soon as there is a transitive triple; its increasing Hamilton path cannot close. Every tournament of order ≥4 contains one (some vertex has two outneighbors or two inneighbors); n=3 cyclic is an exception, and n=2 has no odd S≥3. **Correct scope:** R>0 for n≥4 and for the transitive order-three tournament; R=0 at n=1,2 and for C3. No strict positivity is needed in the bounds below.

The partition is on *named actual packing cycles*. It is finer than the existing scalar gate identity H(ΓX)=H(X)+2 sum_{|S| odd} H(X[S])H(X-S). The new expression resolves a physical packing statistic of X (number of unoccupied vertices) and an open-end residue. In particular the gate adds at least n times the old count before the unused-vertex premium.

## 3. Relative strong-order bound

For t odd positive let f(t) be the least odd integer ≥(3t+1)/2. If Y is a strong induced subtournament of a strong T with |Y|≥3, then

    H(T) ≥ f^{|T|-|Y|}(H(Y)) ≥ (3/2)^{|T|-|Y|}(H(Y)+1)-1.

Here the superscript means iteration, not exponent. In particular a large inherited Hamilton-rich core cannot be padded at unit cost inside a strongly connected output: |T|-|Y| ≤ log_{3/2}((H(T)+1)/(H(Y)+1)). This is relative to a specified induced core, rather than an absolute minimum-order result.

Proof: grow the current strong set X by the following ear rule until it equals T. If a remaining vertex has edges both from and to X, add it. The extension is strong and has a directed triangle through the new vertex because strongness of X forces an arc from its outgoing shore to its incoming shore. S214 gives H→≥f(H). If no such vertex exists, all remaining vertices either dominate X (A) or are dominated by X (B). Both sets must be nonempty by strongness of T, and some b∈B beats a∈A; otherwise B could never reach the rest. Add these two vertices, which creates ΓX (rename the two apices in gate order). The preceding gate estimate gives H→≥(n+1)H≥4H. Since f(t)≤(3t+3)/2, f(f(t))≤(9t+15)/4≤4t for odd t≥3. So each pair step pays at least two iterations. Monotonicity of f and induction give the result. For the real bound, f(t)+1≥(3/2)(t+1).

This argument is not an assumption that all strong extensions have a one-at-a-time strong ordering: a gate can require a two-vertex ear. Nor does it purport to improve the absolute Busch bound for small cores. The new result is a relative, named-core growth constraint. It is not a representation algorithm for arbitrary odd counts.

## 4. Finite independent controls

All labelled tournaments through order 6, all nonempty proper induced subsets: 2,063,284 plateau comparisons. For strongly connected parent and strong subsets of size ≥3, 398,488 relative comparisons. For n≤5, 1,099 literal gate comparisons using a direct subset path DP, independently of OCF. Minimum observed H(ΓX)/H(X) at n=1..5: 3,5,5,37/5,41/5. (These minima are finite only.) Each gate satisfies the lower bound (n+1)H+U.

Reproduction (exact Javascript integer operations at these sizes):
```js
function board(n,bits){let a=Array(n).fill(0),t=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,t++)if(bits>>t&1)a[i]|=1<<j;else a[j]|=1<<i;return a}
function H(a){let n=a.length,M=1<<n,D=Array.from({length:M},()=>Array(n).fill(0)),h=Array(M).fill(0);h[0]=1;for(let i=0;i<n;i++)D[1<<i][i]=1;for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(D[s][i]){h[s]+=D[s][i];let q=a[i]&~s;while(q){let b=q&-q;q-=b;D[s|b][31-Math.clz32(b)]+=D[s][i]}}return h}
function strong(a,s){for(let i=0;i<a.length;i++)if(s>>i&1){let r=1<<i;while(true){let t=r;for(let j=0;j<a.length;j++)if(r>>j&1)t|=a[j]&s;if(r===t)break;r=t}if(r!==s)return false}return true}
function f(h){let x=Math.ceil((3*h+1)/2);return x%2?x:x+1}
let gateChecks=0,strongChecks=0,plateauChecks=0;
for(let n=1;n<=6;n++){let N=1<<n,S=N-1,limit=1<<(n*(n-1)/2);for(let b=0;b<limit;b++){
 let a=board(n,b),h=H(a);
 if(n<=5){let g=a.map(x=>x|(1<<n));g.push(1<<(n+1),S);let gg=H(g).at(-1),pred=(n+1)*h[S];for(let i=0;i<n;i++)pred+=h[S^(1<<i)];if(gg<pred)throw Error("gate");gateChecks++}
 let A=strong(a,S),cy=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let t=(a[i]>>j&1)+(a[j]>>k&1)+(a[k]>>i&1);if(t===0||t===3)cy|=(1<<i)|(1<<j)|(1<<k)}
 for(let s=1;s<S;s++){if((h[s]===h[S])!==((cy&~s)===0))throw Error("plateau");plateauChecks++;
  let m=s.toString(2).replace(/0/g,"").length;if(A&&m>=3&&strong(a,s)){let p=h[s];for(let j=m;j<n;j++)p=f(p);if(h[S]<p)throw Error("relative");strongChecks++}}
}}
console.log({gateChecks,strongChecks,plateauChecks})
```

## 5. Three archive lenses and peer

* [Microcosmic marked gate resolvent](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/microcosm_gate_doubling_resolvent_20261106.md): retain a gate-axis boundary state, rather than just H.
* [Source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76): plateau uses singleton SCCs; strong completion removes that free resource.
* [Physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81): packing support consumes literal vertices, so count both occupied and unused sites.
* [Peer's 2-strong unique top-pack family](https://github.com/eliottcassidy2000/each-problem/commit/cc1e28c59f3edd9267bb9178e2fa63967cdd489c) prices return ports by their capacity, not just count. Here a two-ear gate merges one whole old cycle into a new one rather than demanding disjoint access to an unused point.

Transfer receipt: 606 contiguous, index 5253. Chan–Pak remains open.
