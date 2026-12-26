# Guarded Hamilton counts defeat positional moments and short pattern counts jointly

This strengthens the [Thue–Morse positional-moment separator](https://app.slack.com/archives/C0CR5PHT4LR/p1798272939681389), inspired by the [shift-ledger collision](https://github.com/eliottcassidy2000/absolute-shtuka/commit/bb16e3cc0af5c4b75d06338390e96b6ffdb695f5). It uses the [guarded self-converse two-apex compiler](https://github.com/eliottcassidy2000/each-problem/commit/467575378533affdbe615cb3edea68ac54b9d3be), apex arc b→a and left guards p=1010, q=0000.

For any fixed integers R,L, there exist same-order strong self-converse boards in a single **named** score fiber whose free contact words have the same positional moments through degree R **and** identical contiguous factor counts for every length at most L, but whose Hamilton counts differ modulo 11. The bounded factor statement is on the physical binary contact word (and likewise on the paired contact labels), not the whole graph's induced-subtournament deck.

### The two marked rotations

Write T_k for the length 2^k zero-start Thue–Morse word, and S_k for its complement. Take the macro word T_4 (length 16), and compare its cyclic shifts starting at positions 0 and 6 (zero-based). Both cuts have predecessor 0 and successor 0. Expand each macro 0 into T_k and each macro 1 into S_k. Use the resulting word for the free p bits, with q the bitwise complement. Choose k=1 mod20.

Every macro block is balanced and the two expanded words have equal one-position power sums through degree k−1: at each aligned block, T_k and S_k have these same moments by the generating product ∏_(j<k)(1−z^(2^j)), and shifting a block preserves equality by the binomial formula. Therefore all named scores agree. Each factor of length ≤2^k either lies in one block or crosses one block seam. The two rotations have the same macro single counts and adjacent pair counts, since the omitted cyclic pair is 00 both times. Hence all short factor counts coincide. Both boundary blocks coincide literally, so appending the fixed guards and the reflected free half also preserves the short paired-contact counts.

### The unbounded certificate

Let P_k and Q_k be the products of the 18-state mixed transfer matrices along T_k and S_k for apex order a,b. Their pairs evolve by (P,Q)→(PQ,QP). The other apex order exchanges P and Q. Modulo 11, the following exact check proves (P_1,Q_1)=(P_21,Q_21); hence the products repeat along k=1 mod20. Reversal of T_k or S_k swaps the symbols for odd k, so the reflected half is evaluated by the same products with this rule at all such k. At k=1 the two announced rotations give H≡3 and 5 mod11. The initial checks therefore prove the separator for arbitrarily large bounds R,L, by choosing k>R and 2^k≥L. It is stronger than just equal one-letter moments, and independent of the adjacent-sorting theorem: those two proofs need not compare the same addresses.

```js

const n=18, Id=()=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
function T(a,b){return Array.from({length:n},(_,s)=>{let R=Array(n).fill(0),u=s/6|0,v=s%6/2|0,w=s%2;R[(1+a)*6+v*2+w]++;if(v||a)R[u*6+(1+b)*2+w]++;if(w||b)R[u*6+v*2+1]++;return R;});}
function mm(a,b,M){return a.map(r=>b[0].map((_,j)=>r.reduce((s,x,i)=>s+x*b[i][j],0)%M));}
function prod(s,M){let A=Id();for(let a of s)A=mm(A,T(a,1-a),M);return A;}
function mp(A,e,M){let B=Id();for(;e;e=Math.floor(e/2),A=mm(A,A,M))if(e%2)B=mm(B,A,M);return B;}
const GU=[[1,0],[0,0],[1,0],[0,0]];
function H(C,D,M){return [C,D].reduce((v,X,b)=>{let G=b?GU.map(([p,q])=>[q,p]):GU;
let L=[Id()[0]],R=Array.from({length:n},(_,i)=>[+((i/6|0)<2&&((i%6/2|0)===1||b&&(i%6/2|0)===0))]);
for(let [p,q] of G){L=mm(L,T(p,q),M);R=mm(T(1-q,1-p),R,M);}
return (v+mm(mm(L,X,M),R,M)[0][0])%M;},0)}

let P=T(0,1),Q=T(1,0),saved;
for(let d=1;d<=21;d++){
  [P,Q]=[mm(P,Q,11),mm(Q,P,11)];
  if(d===1)saved=JSON.stringify([P,Q]);
}
if(JSON.stringify([P,Q])!==saved)throw Error("matrix period");
const W=Array.from({length:16},(_,i)=>(i.toString(2).match(/1/g)||[]).length%2);
function calc(j){
 const macro=W.slice(j).concat(W.slice(0,j));
 const p=macro.flatMap(a=>[a,1-a]); // representative microlevel k=1
 const free=p.concat(p.slice().reverse());
 return H(prod(free,11),prod(free.map(x=>1-x),11),11);
}
if(calc(0)!==3||calc(6)!==5)throw Error("bad residues");

```

Archive lenses: [integral third-fold walls](https://github.com/eliottcassidy2000/math/commit/f10198c5fa188bb69730b3e7efecb4bc7ccb1d87) motivate aligning true block cuts before applying a local test; [single cyclic seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0) separates equal cyclic data from the omitted literal edge; [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95) distinguishes invariant profiles from the extremal scalar. This does not establish injectivity on incomparable addresses, a global shtuka comparison, or Chan–Pak attainment.
