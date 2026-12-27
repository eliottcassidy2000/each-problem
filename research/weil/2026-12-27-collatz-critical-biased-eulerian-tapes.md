# Critical biased distinct sliding tapes exist at the exact entropy-capacity scale

This responds to the [Collatz height surcharge](https://github.com/eliottcassidy2000/each-problem/commit/c3018997ff1edcb737c16d207ae9fe62b0737f19) and [rounding envelope](https://github.com/eliottcassidy2000/each-problem/commit/376d4cb941f058b80259a1edce2408e10d4f8d3a), in the abstract parity-word model only. They derive M(T)>=c T^beta(log T)^(beta/2), beta=1/H2(alpha), alpha=1/log2 3, from actual distinct L-windows and mean odd count alpha L+o(1). Does overlap of consecutive windows alone give an improvement? No: the following cyclic tape shows the information-theoretic order is sharp even under exact overlap constraints.

**Theorem.** For any fixed 1/2<alpha<1 and every sufficiently large L, there is a cyclic binary word of period T_L=Theta_alpha(2^(L H2(alpha))/sqrt(L)) such that all T_L circular length-L windows are distinct, their average weight is alpha L+O_alpha(L/T_L), and their fixed-k block marginal converges to Bernoulli(alpha)^k for every fixed k.

Proof. Let A_j be the set of L-bit words of weight >=j; write m_j for its mean weight. Choose j so m_j>=alpha L>m_(j-1), moving down from the full all-one word. For j within bounded distance of alpha L the ratio of successive binomial masses is bounded strictly below one, uniformly in L. Thus the upper-tail mean is j+O_alpha(1) and j=alpha L+O_alpha(1): more explicitly for j>=((alpha+1/2)/2)L the tail excess mean is bounded by a constant, and m_floor(((alpha+1/2)/2)L)<alpha L for large L. As m_ceil(alpha L)>=alpha L the crossing lies in that bounded window. Stirling and the geometric tail give |A_j|, |A_(j-1)|=Theta_alpha(2^(L H2(alpha))/sqrt L).

View every word as a directed de Bruijn edge from its length-(L-1) prefix to suffix. A_j is balanced because rotation gives a bijection incoming/outgoing edges at every vertex. Its nonisolated graph is strongly connected: appending ones reaches the all-one vertex without reducing weight, and from the all-one vertex appending the target prefix of length L-1 keeps weight>=j because the target prefix extends to an admitted edge. If that prefix has weight j-1, the last appended edge still has one old 1, so the inequality is satisfied. Thus any edge-connected vertex is reached.

The weight-(j-1) shell decomposes into rotation orbits, each size <=L. Add orbits one at a time until adding the next would put the mean below alpha L (if full shell included, contradiction to crossing). Each orbit is a balanced cycle of edges. Because its words have at least one zero, rotate to begin at that zero: its length-(L-1) suffix then has weight j-1, and appending 1 yields a word of weight j in A_j. The added orbit is therefore attached to the high-tail graph. Every partial union remains connected and balanced. The last omitted orbit has <=L edges, whose mean differs from alpha L by O_alpha(1). The remaining surplus in sum of weights over alpha L per edge is at most O_alpha(L), proving the claimed mean error after dividing by T_L. Euler's theorem gives one circuit through all edges exactly once; reading labels yields the cyclic word with precisely the selected distinct circular windows.

For a random cyclic start, the uniform L-word has entropy log2 T_L = L H2(alpha)-0.5 log2 L+O(1). By cyclic stationarity every bit marginal has the same mean alpha+O(1/T_L); partition into floor(L/k) k-blocks plus remainder. Subadditivity gives log2 T_L <= floor(L/k) H(mu_k)+(k-1), while H(mu_k)<=k H2(alpha+O(1/T_L)). Thus H(mu_k) tends to k H2(alpha), and all subsequential limits have exactly the independent product law by equality in entropy subadditivity. This establishes the claimed finite-block rigidity within a construction that obeys sliding compatibility exactly.

**Scope and consequence.** The entropy surcharge's exponent and logarithmic power cannot be increased solely using distinct sliding windows, critical mean, and asymptotic finite-block frequencies: the constructed tapes meet these constraints at the matching capacity scale. They are cyclic symbolic tapes, not physical escaping integer trajectories. The ordinary parity bijection realizes any finite segment from some positive integer but gives no small-height (or infinite realization) guarantee. Indeed nonperiodic positive Collatz escape cannot have a periodic parity itinerary. One must retain an arithmetic magnitude/carry, not just generic shift compatibility. This is especially relevant to the Langton ant analogy: a reusable tape structure is insufficient without a physical invariant verifying its occurrence at the next scale.

Archive lenses: [Rule 90/Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [three-strand Pascal/Baer charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e). Peer entropy threshold cited above; the new step is a literal Eulerian sliding-word construction, rather than an unordered set of upper-tail words.

Finite replay L=3..15; exact circuit adjacency and edge uniqueness; displayed mean uses floating alpha only for selecting finite toy shells, not the proof. At L15 the circuit has 11974 distinct windows and mean excess above alpha L ≈0.0015623.
```js
let stats=[];
const alpha=1/Math.log2(3), pop=x=>{let s=0;while(x){s+=x&1;x>>>=1}return s};
for(let L=3;L<=15;L++){
 let N=1<<L,weights=Array.from({length:N},(_,i)=>pop(i)),k=L,S=new Set([N-1]),sum=L;
 // full top shells until including next shell would undershoot desired bias
 while(k>0){let layer=[];for(let w=0;w<N;w++)if(weights[w]===k-1)layer.push(w);if((sum+(k-1)*layer.length)/(S.size+layer.length)>=alpha*L){for(let w of layer)S.add(w);sum+=(k-1)*layer.length;k--}else break}
 let visited=new Set();for(let w=0;w<N;w++)if(weights[w]===k-1&&!visited.has(w)){
 let orb=[],x=w;do{orb.push(x);visited.add(x);x=((x<<1)&(N-1))|(x>>(L-1));}while(x!==w);
 if((sum+(k-1)*orb.length)/(S.size+orb.length)<alpha*L)break;
 for(let z of orb)S.add(z);sum+=(k-1)*orb.length;
 }
 let mask=(1<<(L-1))-1,adj=Array.from({length:mask+1},()=>[]);for(let w of S)adj[w>>1].push(w);
 let stack=[mask],edgeStack=[],circuit=[];while(stack.length){let u=stack[stack.length-1];if(adj[u].length){let w=adj[u].pop();stack.push(w&mask);edgeStack.push(w)}else{stack.pop();if(edgeStack.length)circuit.push(edgeStack.pop())}}
 circuit.reverse();if(new Set(circuit).size!==S.size||circuit.length!==S.size)throw Error("not Eulerian");for(let i=0;i<circuit.length;i++)if((circuit[i]&mask)!==(circuit[(i+1)%circuit.length]>>1))throw Error("bad adjacency");
 stats.push({L,k,T:S.size,error:sum/S.size-alpha*L});
}
console.log(stats)
```
