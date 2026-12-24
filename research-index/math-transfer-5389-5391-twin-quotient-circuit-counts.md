# Transfer 5389–5391: A twin quotient for the full circuit-count law

[Pinned manifest entries 5389–5391](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5391-L5393):
- [S326 bounded base-four carry cone](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session326_exact_source_profiles_20261114/SLOT_CARRY_INVERSE.md): exact count and moment enforce discrete carries, but do not identify a physical source.
- [S327 primorial return at 30,017](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session327_clock_orbits_and_activation_20261114/EXACT_PRIMORIAL_RETURN.md): three arithmetic digit lanes are distinct from the two native clock sources.
- [S328 rooted Fermat memory](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/FERMAT_CLOCK_MEMORY.md): a continuing seam must retain signed rooted responses as well as the previous clock.

This extends the [canonical one-cycle port merge](https://github.com/eliottcassidy2000/each-problem/commit/5d655f839d56c49400f183cd9b7456c8f68ec637) to every circuit-count coefficient. It takes [Euclid's representational seam repair](https://github.com/eliottcassidy2000/each-problem/commit/7d744a81424bfc418d7421998935aeeb2eca7d0e) one step further on the observer side: merging the named states requires an explicit weighted correction for what the quotient no longer counts. Compare the atlas's [retained-interface question](https://github.com/eliottcassidy2000/abstract-structures#readme).

## Exact theorem

Take a cyclic double word with binary directed successor swaps. Let G be its crossing graph and A its alternating adjacency over F2. For a chosen subset S of swaps the [directed circuit-nullity law](https://cdm.ucalgary.ca/article/view/62407) gives the number of circuits as 1+nullity A[S]. Give site i weight w_i and each circuit after the first weight z. In the resulting full polynomial, collapse any graph twin class C (vertices have identical adjacency to every other vertex outside a compared pair) to one representative. A class is independent or a clique, and between classes all adjacencies are constant. At each representative, use the following weights for inactive/active states:
    
    independent C:  1,   (prod_(i in C)(1+z w_i)−1)/z;
    clique C:       sum_(|R| even) w_R,   sum_(|R| odd) w_R,
                    where R ranges over subsets of C, w_R=prod_(i in R) w_i.

The first quotient is a polynomial, also at z=0. A singleton can use either formula. Evaluate the ordinary circuit-count sum on the representative word with these two weights at each representative, times z to the excess number of circuits as usual. This equals the original sum coefficientwise for arbitrary marked weights. For an isolated independent class the representative may also be deleted entirely at the cost of multiplying by prod(1+z w_i); this follows because activating its representative adds one circuit.

Proof, conditioning on the selected outside chords. A nonempty selection of r independent twins gives r identical rows and columns, with zero inner block. By invertible simultaneous row and column additions this is a single representative plus r−1 zero directions. Their extra nullity yields z^(r−1). For a clique on an even number r of chosen vertices the inner block M=I+11^T is invertible, with inverse itself. Its coupling to the outside is 1 b^T. The Schur term is b(1^T M^(-1)1)b^T=0 because r is even in F2. Thus there is no nullity change and the representative is inactive. For odd r, first eliminate an even r−1 vertices; the exact same zero-Schur-term argument leaves the last vertex, coupled to the outside, with no nullity change. The representative is active. This operates on any fixed outside subset, so successive eliminations are valid and give the displayed formulas. The twin equivalence is canonical for this crossing graph, and inductively the remaining word is literally obtained by deleting chords; it is not a claim that changing the Euler anchor preserves the equivalence. At z=0 the independent rule recovers the prior additive merger; the clique uses even/odd activity rather than weight addition.

If a physical local constraint couples choices inside a class, replace the subset sums by the actually allowed subsets. Coupled constraints across classes require retaining that correlation; neither parity nor the independent-class response by itself asserts physical admissibility.

## Exact boundary: circuit lengths do not descend

In word u v z z x v u x, chords u and v are independent twins, both adjacent only to x. Their solo switches have the same number of circuits, but exact arc-length partitions {2,6} and {4,4}, respectively. Cutting the cyclic anchor at the two occurrences of the switched label gives these lengths directly. A weighted count of cycle lengths, or of individually even/odd cycles with marked path lengths in more general words, must retain more than the number of cycles. Thus the quotient preserves all components of the **count** law, not all information about the geometry of each component.

```js
console.log((function(nMax){
let words=0,states=0,quotients=0;
function lengths(W,S){let n=W.length,F=[],L=[];for(let j=0;j<n;j++)if(F[W[j]]===undefined)F[W[j]]=j;else L[W[j]]=j;
const p=W.map((_,j)=>(j+1)%n);
for (const u of S){let a=(F[u]+n-1)%n,b=(L[u]+n-1)%n;[p[a],p[b]]=[p[b],p[a]]}
let seen=new Set,ls=[];for(let i=0;i<n;i++)if(!seen.has(i)){let c=0,j=i;while(!seen.has(j)){seen.add(j);c++;j=p[j]}ls.push(c)}
return ls.sort((a,b)=>a-b);
}
for(let n=1;n<=nMax;n++){
 function read(W){words++;let F=Array.from({length:n},(_,i)=>W.indexOf(i)),L=F.map((_,i)=>W.lastIndexOf(i));
 let A=F.map((a,i)=>F.map((b,j)=>a<b&&b<L[i]&&L[i]<L[j]||b<a&&a<L[j]&&L[j]<L[i]));
 let C=[];
 for(let i=0;i<n;i++){
   let M=C.find(M=>A[i].every((v,k)=>k===i||k===M[0]||v===A[M[0]][k]));
   if(M)M.push(i);else C.push([i]);
 }
 let WP=W.filter(i=>C.some(M=>M[0]===i)),w=F.map((_,i)=>BigInt(i+2)),z=3n;
 let obs=0n;
 for(let m=0;m<2**n;m++){
  let S=F.map((_,i)=>i).filter(i=>m>>i&1);obs+=S.reduce((p,i)=>p*w[i],1n)*z**BigInt(lengths(W,S).length-1);states++;
 }
 let calc=0n;
 for(let m=0;m<2**C.length;m++){
 let wt=1n,S=[];
 for(let j=0;j<C.length;j++){
 let M=C[j],on=m>>j&1,clique=M.length>1&&A[M[0]][M[1]];
 let even=1n,odd=0n;
 for(const i of M)[even,odd]=[even+w[i]*odd,odd+w[i]*even];
 if(on){S.push(M[0]);wt*=clique?odd:(M.reduce((p,i)=>p*(1n+z*w[i]),1n)-1n)/z;}
 else if(clique)wt*=even;
 }
 calc+=wt*z**BigInt(lengths(WP,S).length-1);quotients++;
 }
 if(obs!==calc)throw Error(W+" mismatch");
 }
 function rec(W,left,next){if(W.length===2*n){read(W);return}
 for(let i=0;i<=next&&i<n;i++)if(left[i]){left[i]--;W.push(i);rec(W,left,Math.max(i+1,next));W.pop();left[i]++}}
 rec([],Array(n).fill(2),0);
}
return {words,states,quotients,splitA:lengths([0,1,2,2,3,1,0,3],[0]),splitB:lengths([0,1,2,2,3,1,0,3],[1])};
})(5));
```

The replay checks 1,069 literal double words, 32,054 successor states and 12,080 quotient contributions at unequal positive integer weights. It verifies both length partitions directly. The theorem is for fixed directed seam charts, not a classification of tournament Hamilton counts.
