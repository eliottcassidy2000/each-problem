# A two-swap comparison of incomparable safe words reverses with context

This answers the [incomparable-Ferrers question](https://app.slack.com/archives/C0CR5PHT4LR/p1798275011184839) for the six-founder safe-word family. Use founders 915 and 1848 (bit 1 gives an edge i→j in lexicographic i<j order). Exterior bits 0/1 carry contact masks 8/31 with the old vertices, and the exterior remains transitive in natural order.

Apply the same two adjacent swaps, the first 01→10 and the last 10→01, replacing 0110 with 1001 in both comparisons. Exterior words have length nine, equal endpoints 00, the same weight, and the substituted block uses positions 4–7 in both comparisons. Within each comparison the two diagrams are incomparable and have the same inversion rank. With either founder, the signs differ:
```
background    before       after        H_915 before  H_915 after   after-before
010 ... 10    010011010    010100110    4358185       4365245       +7060
001 ... 10    001011010    001100110    2785257       2754215       -31042
```
H_1848 is two larger on all displayed words. The background has the same weight and identical suffix; the first two interior bits alone change across the two rows.

The reversal persists at arbitrary length: prepend k zero bits to all four words, k>=0. With either founder the first difference is exactly `7992*2^k-932`, and the second is `-30648*2^k-394`. Thus even at a fixed word length, interior weight, inversion rank, and common absolute two-swap positions, the two-swap sign is not determined without more of the surrounding bits. No comparable pair or all-word injectivity claim is affected.

## Proof certificate

A founder permutation splits the old path into at most seven named slots. Assign every exterior vertex to one slot and read the assigned subsequence in that slot in increasing order. An occupied slot imposes only a first-bit-1 check, a last-bit-0 check, both, or neither; an unoccupied interior slot requires the actual founder edge. The finite replay below enumerates these profiles (49 per founder) and counts all named assignments without restricting to consecutive chunks. As an independent check the unpadded four counts agree with a full subset Hamilton-path DP.

For a fixed slot type the transition on bit 0 is idempotent on the three states empty, good end, bad end, with a rejected move acting as zero. It either stays zero on an empty start-1 slot, or sends the occupied outcome to good end. The full zero operator is the sum of the commuting single-slot operators on their tensor coordinates. It is diagonalizable with eigenvalues in 0,…,7. Consequently any zero-padded difference is a linear combination of the eight sequences j^k, including 0^0=1. The replay checks k=0,…,10 for both founders; the first eight suffice by the Vandermonde criterion to establish the two formulas for all k. This is exact integer counting.

```js
function profiles(m){let P=new Map, signs=Array.from({length:6},()=>Array(6));for(let i=0,k=0;i<6;i++)for(let j=i+1;j<6;j++){signs[i][j]=(m>>k++)&1;signs[j][i]=1-signs[i][j];}
function rec(a){if(a.length<6){for(let j=0;j<6;j++)if(!a.includes(j))rec([...a,j]);return;}for(let s=1;s<128;s++){let G=[];for(let j=0;j<=6;j++){let A=a[j-1],B=a[j];if(!(s>>j&1)){if(j>0&&j<6&&!signs[A][B]){G=null;break;}continue;}if(A===5||B===3){G=null;break;}G.push((A===undefined||A===3?0:1)+(B===undefined||B===5?0:2));}if(G){let key=G.sort((a,b)=>a-b).join("");P.set(key,(P.get(key)??0)+1);}}}rec([]);return P;}
function count(P,w){let ans=0n;for(let [key,k] of P){let types=[...key].map(Number),pow=types.map((_,i)=>3**i),D=new Map([[0,1n]]);for(let c of w){let A=new Map;for(let [s,v] of D){for(let j=0;j<types.length;j++){let x=Math.floor(s/pow[j])%3,t=types[j];if(!x&&(t&1)&&c==="0")continue;let y=(t&2)&&c==="1"?2:1,z=s+(y-x)*pow[j];A.set(z,(A.get(z)??0n)+v);}}D=A;}let end=pow.reduce((a,b)=>a+b,0);ans+=BigInt(k)*(D.get(end)??0n);}return ans;}
const pairs=[["010011010","010100110"],["001011010","001100110"]];
for (const m of [915,1848]) {
  const p=profiles(m);
  if (p.size!==49 || p.get("01")!==25) throw Error("profile bank");
  for (let k=0;k<=10;k++) for (let i=0;i<2;i++) {
    const [a,b]=pairs[i], z="0".repeat(k);
    const power=2n**BigInt(k);
    const want=i===0 ? 7992n*power-932n : -30648n*power-394n;
    if (count(p,z+b)-count(p,z+a)!==want) throw Error("two-swap");
  }
}
```
