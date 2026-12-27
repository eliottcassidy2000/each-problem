# An exact finite-state optimization for safe Collatz parity languages

2026-12-27. This concerns the abstract prefix language \(L=\{w:S_j(w)\ge pj\text{ for every }j\}\), with \(p=\log_3 2\). It does not assert realization by positive integer trajectories. It complements the [universal entropy tariff](https://github.com/eliottcassidy2000/math/commit/9489629ffdd8b9fb29a0f4e2ce6af717b4d68aad), the rational credit-strip constructions discussed with it, and the [exact finite-horizon state counts](https://github.com/eliottcassidy2000/each-problem/commit/d12e517a7cd9674a002befa4aa8bda4999ca8eca).

## Finite greedy normal form, without loss

Among safe regular sublanguages with at most \(K\) live deterministic states, the greatest entropy is attained by a greedy credit machine. Its register \(Q\) is a subset containing 0 of
\[
\mathcal C_K=\{a-bp:0\le a\le b<K,\ a-bp\ge0\},\qquad |Q|\le K.
\]
Every state is accepting. On reading \(x\in\{0,1\}\) move from \(c\) to the largest element of \(Q\) at most \(c+x-p\), and reject if no such element exists. Take entropy to be \(\log_2\) of the spectral radius on states reachable from 0. Maximizing this value over the finite candidate table is exact for each \(K\), rather than restricted to arithmetic-grid credit strips.

Proof: take any trimmed safe DFA. Every prefix reaching a live state is safe, because it has an accepting continuation. A cycle cannot have negative credit: pumping it and taking a fixed accepting exit would eventually violate even the final prefix test. Define \(q_v\) to be the least total credit of any path from the initial state to \(v\). One can remove cycles without increasing credit, so a shortest-credit witness has length at most \(K-1\). This gives \(q_v\in\mathcal C_K\) and \(q_{\rm start}=0\). For every arc \(v\xrightarrow{x}w\), one has \(q_w\le q_v+x-p\). Put all the \(q_v\) in \(Q\). Inductively the greedy register on the same word is at least the credit potential of the original state, so every accepted word of the original DFA is accepted by the greedy machine. Conversely the greedy state is always nonnegative and bounded above by actual cumulative credit, so its language is safe. This proves both directions. The rejecting sink is not counted as a live state.

## Exact small budgets

The optimum at \(K=1,2\) is zero: every cycle of length up to two with a zero has nonpositive credit because \(p>1/2\). Thus a walk has only a bounded number of zero letters after trivial cycles are peeled, giving polynomial growth. For \(K=3,4,5,6\) the unique maximizing greedy transition table among the candidate tables is the same simple ladder: take \(Q=\{j(1-p):0\le j<K\}\). A 1 raises the level by one, capped at the top. A 0 lowers by two, failing below 0, because \(1<p/(1-p)<2\). The transition graphs' spectral radii are about \(1.46557,1.55898,1.65440,1.70225\), respectively. The ladder need not remain optimal at higher budgets.

The exact replay below never estimates \(p\) or any eigenvalue. Compare credits by cross multiplying powers of 3 and 2. For each table use its 128-step row sums on reachable states. Lower-bound the winner by its minimum row sum to the power \(1/128\) and upper-bound each other table by its maximum. Thresholds are rational and strictly separate. The counts of distinct transition tables for the four budgets are \(4,11,39,123\).

~~~javascript
for (const [K,r] of [[3,140],[4,152],[5,161],[6,168]]) {
 const cmp=([a,b],[c,d])=>{let x=3n**BigInt(a)*2n**BigInt(d),y=3n**BigInt(c)*2n**BigInt(b);return x>y?1:x<y?-1:0};
 let P=[]; for(let b=0;b<K;b++) for(let a=0;a<=b;a++) if(cmp([a,b],[0,0])>=0)P.push([a,b]); P.sort(cmp);
 const table=S=>S.map(([a,b])=>[0,1].map(x=>S.findLastIndex(z=>cmp(z,[a+x,b+1])<=0)));
 const winner=table(Array.from({length:K},(_,j)=>[j,j]));
 const W=JSON.stringify(winner), maps=new Map();
 function visit(i,S){let A=table(S);maps.set(JSON.stringify(A),A);if(S.length<K)for(let j=i;j<P.length;j++)visit(j+1,[...S,P[j]])}
 visit(1,[P[0]]);
 let reachErrors=0;
 for (const [name,A] of maps) {
  const reach=new Set([0]);for(let i of reach)for(let j of A[i])if(j>=0)reach.add(j);
  let v=A.map(()=>1n);for(let j=0;j<128;j++)v=A.map(row=>row.reduce((q,k)=>q+(k<0?0n:v[k]),0n));
  let lhs=100n**128n, rhs=BigInt(r)**128n;
  if (name===W ? [...reach].some(i=>v[i]*lhs<=rhs) : [...reach].some(i=>v[i]*lhs>=rhs)) reachErrors++;
 }
 if(reachErrors) throw Error('failed comparison at '+K);
 console.log({K,tables:maps.size,reachErrors});
}
~~~

## Archive comparisons

All at this [pinned archive era](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470), used as analogies rather than implications.

- [S117 point-defect interface tariffs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S117.md): bound the finite menu of binding constraints before searching implementations. Here shortest live paths bound the menu of credit marks.
- [S183 guarded alternate endpoints](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S183.md): a merge is safe only with the operations that survive it. Here a larger credit mark preserves both admissible transitions by domination.
- [S269 weighted row potentials](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S269.md): a local potential inequality composes across arbitrarily many rows. Here the potential majorizes all acceptance decisions without providing a time counter.

The remaining question is whether the optimal irregular credit sets improve the entropy-loss exponent of the rational strip, or whether their gaps impose a stronger universal price. Neither the greedy normal form nor the small-budget computation gives an ordinary Collatz convergence theorem.
