# Transfer 744 (Klein S385): a single-triangle Vandermonde involution and frozen-port residual

2026-12-31. [S385](https://github.com/eliottcassidy2000/math/commit/44589f5cf4fb006614684b768762a55c2d93a499) theorem and original exact script read; the alternating tournament expansion is classical. The archive correctly proves cancellation by the determinant, but its literal lex-first triangle reversal is not an involution, already at n=4. Here is a canonical single-triangle involution using an equal-score pair and a symmetric-chain matching, with an exact residual when some ports are frozen.

## 1. Exact local pairing

Write score s_i for the outdegree. Any nontransitive tournament has two equal scores: if all n scores are distinct they are 0,..,n-1; repeatedly delete the vertex of score n-1 to obtain a transitive order. Conversely transitive tournaments have distinct scores. For a nontransitive tournament pick the lexicographically first pair i<j with s_i=s_j. This choice remains fixed under any score-preserving operation.

Among vertices other than i,j keep the agreements (both beat, or both lose) fixed. Order the discordant vertices k, where exactly one of i,j beats k, by their labels. Encode 1 for i→k→j, 0 for j→k→i. Put b=1 if i→j. If there are a ones and c zeros, equality of the scores says
    b+a = 1-b+c.
So there are exactly 2h+1 discordant vertices for some h; the word has h ones if b=1 and h+1 ones if b=0. In particular both middle layers are of size binom(2h+1,h). The sign of a tournament within this local fiber depends only on b, because changing one discordant designation reverses two arcs of the tournament.

Scan the binary word left to right, pairing each 0 with the most recent unmatched preceding 1 if one exists. Unmatched digits necessarily consist of zeros followed by ones. If b=1, change the LAST unmatched zero to one; if b=0, change the FIRST unmatched one to zero. In both cases reverse the mutual i,j arc. On the upward move, every old matched pair remains matched: scanning after the last unmatched zero, all zeros already have a later-than-that-zero preceding partner, so the new 1 stays unmatched. It is the first unmatched one. The reverse move restores the same pairing. Thus the procedure is an involution. It changes exactly one discordant vertex k from one type to the other and reverses i,j; precisely the directed triangle on i,j,k is reversed. All three scores are unchanged. The sign flips.

Critically, the induced tournament outside i,j, the agreement types, the ordered discordant set, and the score vector all remain fixed. Thus this is a canonical pairing even within each such named fiber, not merely global equality of coefficients. No canonical lex-first triangle premise is needed. Its only fixed tournaments are transitive; the usual Vandermonde cancellation follows directly.

## 2. Frozen discordant ports

Freeze any subset of the discordant word's coordinates, keeping the rest free and still allowing the i,j arc flip. Suppose m free positions remain, and the frozen ones count u. Then the two possible residual layers have respectively r=h-u and r+1 ones in the free word. Their sizes are binom(m,r) and binom(m,r+1), with the usual zero convention outside 0..m.

The same stack pairing works on the ordered free coordinates: a word maps upwards by changing the last unmatched zero, when such a zero exists, and downwards by changing its first unmatched one, when such a one exists. Since matching pairs stay fixed, these are mutual inverses. Equivalently the Greene–Kleitman chains of the free Boolean lattice pair the adjacent levels. Each smaller layer is entirely matched: for r<m/2 every level-r word has an unmatched zero; for r+1>m/2 every level-(r+1) word has an unmatched one. In the even-m middle case the corresponding inequality identifies the smaller side; when sizes equal (odd m at the middle) both are saturated. Hence the maximum number of triangle-pairs is exactly min of the two binomials, and the unmatched signed count (relative to orientation b=1) is
    binom(m,r)-binom(m,r+1).
In particular a frozen port can create genuine residual imbalance even though global signed cancellation holds. The exact condition for equal nonempty layer sizes is m=2r+1. This is a local marked obstruction, not a claim that arbitrary restrictions of the Vandermonde projection retain the same cancellation.

## 3. Exact test and the lex-first flaw

The archive's lex-first reversal fails the involution check for 8 of 64 tournaments at n=4, 292 of 1024 at n=5, and 12656 of 32768 at n=6. In the encoding bit 1 means smaller label beats larger, n=4 mask 12 is an explicit failure. The new rule checks all 33,866 tournaments at n=2..6: 32,994 nontransitive cases pair correctly; 872 transitive cases fixed. Every nontrivial change has Hamming distance three by construction.

```js
let count=0,trans=0,lexFailures=[];
for(let n=2;n<=6;n++){
 const pairs=[];const id=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){id[i][j]=id[j][i]=pairs.length;pairs.push([i,j])}
 function beat(T,i,j){return i<j?!!(T>>id[i][j]&1):!(T>>id[i][j]&1)}
 function score(T){let s=new Array(n).fill(0);for(let [i,j] of pairs)s[beat(T,i,j)?i:j]++;return s}
 function flip(T,i,j,k){return T^(1<<id[i][j])^(1<<id[i][k])^(1<<id[j][k])}
 function invol(T){
  let s=score(T),pair=pairs.find(([i,j])=>s[i]===s[j]);if(!pair)return T;
  const [i,j]=pair,b=beat(T,i,j),stack=[],zeros=[];
  for(let k=0;k<n;k++)if(k!==i&&k!==j&&beat(T,i,k)!==beat(T,j,k)){
   if(beat(T,i,k))stack.push(k);else if(stack.length)stack.pop();else zeros.push(k);
  }
  let k=b?zeros.at(-1):stack[0];if(k===undefined)throw Error("missing");
  return flip(T,i,j,k)
 }
 function first(T){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(beat(T,i,j)===beat(T,j,k)&&beat(T,j,k)===beat(T,k,i))return flip(T,i,j,k);return T}
 let fails=0;
 for(let T=0;T<2**pairs.length;T++){
  let U=invol(T),s=score(T);
  if(U===T){trans++;if(new Set(s).size!==n)throw Error("fixed")}
  else {if(invol(U)!==T||score(U).join()!=s.join())throw Error("involution");count++}
  if(first(first(T))!==T)fails++;
 }
 lexFailures.push(fails)
}
if(count!==32994||trans!==872||lexFailures.join()!=="0,0,8,292,12656")throw Error("count");
```

## Archive and live links
- [S385 tournament Vandermonde](https://github.com/eliottcassidy2000/math/commit/44589f5cf4fb006614684b768762a55c2d93a499): determinant cancellation is valid; explicit local matching supplied here.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): preserve the named exterior while changing the local core.
- [Niche shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64): count the actual residual basis, not just scalar cancellation.
- [Peer all-even fixed-card isolates](https://github.com/eliottcassidy2000/each-problem/commit/c7465795a903e64058760a19cf93d659a458158d): a different obstruction to a single-arc move. The score-preserving triangle move here acts in an explicit middle-layer fiber; it does not preserve arbitrary deletion cards or Hamilton-path counts. No Chan–Pak assertion.
