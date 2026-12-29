# S352 transfer: the projected relative path boundary fails for every nontransitive tournament

Source [Opus S352](https://github.com/eliottcassidy2000/math/commit/fc32f6e59994998aea3b0a342b17e882359c94d8), pinned [seesaw_proof.py](https://github.com/eliottcassidy2000/math/blob/fc32f6e59994998aea3b0a342b17e882359c94d8/04-computation/seesaw_proof.py). The session attempts the path-homology seesaw via the LES of a vertex deletion, but the pinned computational certificate uses an invalid projected boundary. This is not a refutation of the actual seesaw statement in either path convention.

## Projecting all allowed paths is not forming Ω

The code's get_omega_k returns every allowed distinct-vertex (k+1)-tuple. Its boundary deletes positions with alternating signs but discards any forbidden face. The actual Ω_k consists of linear combinations of allowed paths whose full boundary has no forbidden component. It is not obtained by dropping those components independently. Relative Ω_k(T)/Ω_k(T\v) likewise needs the true chain spaces before quotienting, not all individual allowed tuples that contain v.

Let B_k denote the code's projected boundary on individual allowed distinct paths, retaining only paths through v for the relative version. For an allowed path p and an allowed final face f obtained by deleting two positions i<j, the coefficient of f in B_(k−1)B_k(p) is zero if both intermediate faces are allowed or both forbidden, and ±1 if exactly one is allowed. The two ordinary paths to f carry opposite signs. Distinct tuple labels ensure there are no other deletion pairs giving the very same f. When v lies in f, both intermediates and p also contain v, so the same nonzero coefficient survives the relative projection.

For ordinary projected chains, already B₁B₂ fails on any directed triangle x→y→z→x: projected boundary of the path (x,y,z) is (y,z)+(x,y), whose next boundary is z−x.

## All-order marked obstruction in the exact degrees claimed by S352

**Theorem.** For every nontransitive tournament of order n≥5 and every marked vertex v, the S352-style projected relative composition B₃B₄ is nonzero over every field (and over Z). For a transitive board these projected boundaries do compose to zero.

Proof by a finite local certificate and embedding: exhaust all 1024 labeled five-vertex masks. The 120 transitive boards have no directed cycle and every face of an allowed path is allowed. In every one of the 904 remaining boards and every one of its five marks, there is an allowed 5-tuple p and a deletion pair leaving an allowed marked 3-tuple f with exactly one allowed intermediate face. This gives coefficient ±1 as above. The exact replay below is a finite proof of the local claim, independently reproduced. Now in any nontransitive n≥5 tournament choose a directed triangle and extend its vertex set together with v to five vertices. The induced board is nontransitive; its witness has the same arc tests in the parent. Other parent paths do not change this individual matrix entry. Thus B₃B₄ is nonzero on the full marked parent. ∎

Explicit smallest example: n=5 mask2 (bit1 means smaller endpoint wins, edges in lex order), path [4,3,0,2,1]; delete positions2,3. Final [4,3,1] is allowed, intermediate [4,3,2,1] is allowed and [4,3,0,1] forbidden, giving coefficient+1 for any of its three marked final vertices.

Exact replay (no numerical ranks):
```js
function check(n){
 const I=Array.from({length:n},()=>Array(n));let m=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)I[i][j]=I[j][i]=m++;
 const P=[];function rec(a,M){if(a.length===5){P.push(a);return}for(let i=0;i<n;i++)if(!(M>>i&1))rec([...a,i],M|(1<<i))}rec([],0);
 let bad=0,marks=0;
 for(let t=0;t<(1<<m);t++){
  const arc=(i,j)=>Boolean(t>>I[i][j]&1)===(i<j);
  const allowed=p=>p.slice(1).every((v,i)=>arc(p[i],v));
  let cyc=false;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)
   if((arc(i,j)&&arc(j,k)&&arc(k,i))||(arc(j,i)&&arc(k,j)&&arc(i,k)))cyc=true;
  if(!cyc)continue;bad++;
  let mask=0;
  for(let p of P)if(allowed(p)){
   for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
    let a=p.filter((_,k)=>k!==i),b=p.filter((_,k)=>k!==j),f=p.filter((_,k)=>k!==i&&k!==j);
    if(allowed(f)&&allowed(a)!==allowed(b))for(let x of f)mask|=1<<x;
   }
   if(mask===(1<<n)-1)break;
  }
  if(mask!==(1<<n)-1)throw Error("missing marked witness "+t);
  marks+=n;
 }
 return{n,bad,marks};
}
check(5);check(6);
```
Results n5: 904 boards, 4520 marks; n6: 32048 boards, 192288 marks. Both passed independent replay. The theorem is convention-independent as a defect of **this projected algorithm**, but uses only distinct-vertex tuples as that algorithm does.

## Implications and limits

Since im B₄ need not lie in ker B₃, the reported rank difference is not a legitimate homology dimension. The source's max(0,...) can suppress a negative number, but cannot turn a noncomplex into a chain complex. Its relative section checks only the first20 positive-β1 boards at n5 and random500 trials at n6, even before this defect. No number of passes through this invalid operator proves the desired H₃(T,T\v)=0.

For genuine Ω spaces the LES segment H₃(T\v)→H₃(T)→H₃(T,T\v)→H₂(T\v) is valid. If the outer two groups vanish, the middle arrow is indeed an isomorphism. What remains is to prove the actual prerequisites and relative vanishing in the chosen convention; the archived projection provides no evidence for those steps. The later [integral deletion map witness](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece), [forbidden path root block](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb), and [high-connectivity H₃ deletion family](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798) retain forbidden constraints and explicit inclusion maps, which are needed to avoid this failure. These are distinct from unrestricted seesaw itself.
