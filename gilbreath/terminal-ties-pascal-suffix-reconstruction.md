# Repairing missing terminal labels with ties on a later edge

The [rank criterion for the sign fiber](https://github.com/eliottcassidy2000/math/blob/210bbe1c05dfd0ebd1de23741026b839f12e4de5/research/gilbreath_unconditional_odd_wall_affine_cone_and_rank_gate_20261215.md) allows a later edge to repair a missed earlier edge. Here is a sign-*independent rank certificate* for that repair. Signs are still needed to specify the candidate chamber and the actual integer equations; they are not needed to certify their independence.

Fix the endpoint N, choose a power of two S≤N+1, and suppose that only some of the final S labels are unknown. Let J⊆{0,...,S−1} be their offsets back from N (offset 0 is label N). Write tie depth d with row 0 the original prime labels. **If every residue j∈J appears as d mod S for a tie on that terminal diagonal, the missing labels are all forced by the supplied sign chart.** The integer system has an odd determinant, so the same constraints with exact signs recover the erased labels modulo every power of two from known labels modulo that power. In particular if all S depth residues occur then one single edge replaces the need for a separate tie at every endpoint in the suffix. More generally the parity rank for all S erased labels is *exactly* the number of distinct residues of tie depths modulo S. These statements certify independence in the actual rational system; parity rank need not equal rational rank if some depth residues are missing.

## Proof

For every comparison in a fixed chart, choose the signed difference matching its sign. At a tie choose either sign for the signed difference **and impose equality to zero**. These expressions agree with the actual folds throughout the chart, including the tied cells. The coefficient row of any depth-d expression therefore reduces modulo 2 to the ordinary Pascal row; subtraction and every chart sign are invisible there, even for a tie. Its coefficient on label N-j is binom(d,j) mod 2. For j<S, Lucas' theorem gives binom(d,j) ≡ binom(d mod S,j) mod 2. The S×S matrix of rows and columns indexed by 0,...,S−1 is the Pascal matrix mod 2, unit lower triangular (also the Boolean subset zeta matrix), so distinct residue rows are linearly independent on the full suffix. For erasure mask J choose one tie per residue in J; its submatrix with columns J is a principal submatrix, still unit lower triangular modulo 2. Thus its determinant is odd. Exact equality plus the fixed prefix now determines all erased labels. In the two-label case this simply asks for one tied depth of each parity. With no other information, two ties of the same parity can still be independent over the rationals.

## Finite check on consecutive primes

Across 19,996 tested prime endpoints (indices 5 through 20,000 inclusive, ending at 224743), the counts with all depth classes represented at widths 1,2,4,8,16,32,64,128,256 respectively were:
```
19996  19993  19984  19961  19919  19797  19543  18980  17724
```
Width 256 is certified at every scanned endpoint **after 41617**. There are 15,648 such endpoints, since 41617 has zero-based index 4352. Thus for each such prefix, fix the earlier labels and erase its final 256 labels: the reported signs together with one tie per depth class recover the whole erased block. This is not a theorem that such ties occur beyond the scan, a method to predict signs, or a proof of the Gilbreath wall assertion. Width 2 misses only endpoints 13,31,71 in this scan. Note that a test for a known erased suffix and a test for an unknown sign chart are different experiments.

```js
const P=[],B=new Uint8Array(250000);
for(let p=2;p<B.length;p++)if(!B[p]){P.push(p);for(let j=p*p;j<B.length;j+=p)B[j]=1;}
const A=new Int32Array(20001),seen=new Int32Array(256),S=[1,2,4,8,16,32,64,128,256], good=S.map(()=>0),last=S.map(()=>null),first=S.map(()=>null);
for(let n=0;n<=20000;n++){
 let x=P[n],y=A[0];A[0]=x;
 for(let d=1;d<=n;d++){
  const next=A[d],z=Math.abs(x-y);
  if(z===0)seen[d&255]=n;
  A[d]=z;x=z;y=next;
 }
 if(n>=5)for(let i=0;i<S.length;i++){
  const k=S[i];let s=0;
  const c=new Uint8Array(k);for(let v=0;v<256;v++)if(seen[v]===n)c[v&(k-1)]=1;
  for(const b of c)s+=b;
  if(s===k){good[i]++;first[i]??=[n,P[n]];}else last[i]=[n,P[n]];
 }
}
console.log(S,good,first,last);
```

This is a special mod-2 rank detector inside the [pivot-deletion atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/6c419ee4666ca8bd65f6e034434f98048043e380/abstract-concepts/gilbreath-tie-rank-and-selection-cone-volume.md) and a dual of the [Pascal erasure translation](https://github.com/eliottcassidy2000/translations/commit/9c1c71563ac991a2a55f18c7586ea63170d2f546), which considers missing observations rather than missing inputs. Older archive analogies: [graceful-transport needs an identified Collatz edge](https://github.com/eliottcassidy2000/math/blob/9bc638d59439ffefc94d2b82cc8940a273c4bb94/05-knowledge/results/collatz_bugs_20260925.md), [the LRC Ostrowski ladder keeps the rung](https://github.com/eliottcassidy2000/math/blob/61d507d4d28b2d03b9aa93b1b8ac8f1095caec39/07-reflections/the-covering-min-is-an-ostrowski-ladder-and-the-ap-and-deep-well-are-its-ends.md), and [the Egyptian/Sylvester recurrence keeps earlier factors in its next modulus](https://github.com/eliottcassidy2000/math/blob/f37752205e21c1c6a7af16f9719aca1b7b7adc09/05-knowledge/hypotheses/HYP-3724-phi6-is-the-sylvester-map-egyptian-fraction-tower.md). These are creative links, not implications.
