# Petersen resistance: two deleted edges must be disjoint

[Source S90cl](https://github.com/eliottcassidy2000/math/commit/fb733f8a9895165481b3f06dc2cf14ea24f2e0cb) links snarks and primes, but no P vs NP separation follows. Here an actual local obstruction and port count for Petersen=KG(5,2).

In every proper three-edge-coloring of a subcubic graph of even order, the number of vertices missing any specified color is even: that color is a matching with twice as many covered endpoints as edges. Since the Petersen graph is not three-edge-colorable, removing just one edge cannot allow a coloring: its two endpoints would have to miss the same color, restoring the edge. Removing two adjacent edges also cannot: the common endpoint has two distinct missing colors, and the two remaining endpoints must each miss one of these, each color once, by parity. Restoring the two edges would color Petersen. Thus a minimal two-deletion repair must use disjoint edges.

**Exact finite deck.** Every disjoint pair of deleted Petersen edges admits precisely 24 proper three-colorings with named colors. Their four ports have two distinct colors occurring twice, each pair of ends of a deleted edge has different missing colors, and the two possible cross pairings each occur 12 times. Restoring the original two edges is forbidden, while reconnecting the same-color cross pairs works for that half-bank (subject to graph simplicity). There are 30 adjacent and 75 disjoint unordered pairs; of the latter 15 have no cross edge among their endpoints, 60 have one.

Reproducible exact enumeration:
```js
let V=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)V.push([i,j]);
let E=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(V[i].every(x=>!V[j].includes(x)))E.push([i,j]);
let adj=0,dis=0;
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++){
 let B=E.filter((e,k)=>k!==i&&k!==j),m=Array(10).fill(0),n=0,s=0;
 function visit(k){if(k===B.length){n++;let [a,b,c,d]=[...E[i],...E[j]].map(v=>7^m[v]);if(a===b||c===d)throw Error("restorable");if(a===c&&b===d)s++;else if(a!==d||b!==c)throw Error("other");return}
 let [a,b]=B[k];for(let c of [1,2,4])if(!((m[a]|m[b])&c)){m[a]|=c;m[b]|=c;visit(k+1);m[a]^=c;m[b]^=c}}
 visit(0);if(E[i].some(x=>E[j].includes(x))){adj++;if(n)throw Error("adjacent")}else{dis++;if(n!==24||s!==12)throw Error("disjoint")}
}
if(adj!==30||dis!==75)throw Error("count");
```
This is a finite exact four-port snark repair theorem, directly using physical matching constraints as in the marked two-hole tables. It is not a theorem about the complexity of general edge coloring, arbitrary snarks, or primality.