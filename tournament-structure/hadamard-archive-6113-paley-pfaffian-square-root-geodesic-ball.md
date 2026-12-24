# A square-root Paley geodesic ball certified by the bordered Pfaffian

2026-12-24, transfer 6113. [Source sparse Paley flip rank and shell-two Pfaffian](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley_sparse_flip_rank_nemenyi_20261210/README.md). The source uses a defining-prime rank to certify directed odd cycles and the Pfaffian for two flips. Here a direct uniform expansion extends its Pfaffian shell separation to *all* sufficiently sparse flip sets, including even cycles and arbitrary overlaps.

## Theorem
Let q be a prime power congruent to 3 mod4, P the Paley tournament, K a positive integer with q>16K²+4K. Every tournament obtained by reversing exactly k distinct arcs of P, 0<=k<=K, has distance exactly k from P in the isomorphism quotient and in the quotient merged with converse. Moreover the open intervals
[
(1-2k/q-1/q,\ 1-2k/q+1/q)
]
separate all these shells through the absolute normalized bordered Pfaffian. This includes every even directed cycle of length within the stated window. No assertion about the largest distance beyond this ball or arbitrary graph pairs follows.

## Proof by a uniform matching expansion

Let B be the integer bordered skew matrix of the source, B²=-qI. Choose the orientation signs s_e in upper-entry order. An edit adds F_e=-2s_e to that upper entry, and its negative to the lower one. The Pfaffian is separately linear in each such pair, and only vertex-disjoint selections of edited edges can occur together in an expansion. The Pfaffian cofactor identity after dividing by Pf B gives coefficient Pf((-B^{-1})_U) in the order of the selected endpoint pairs. Since -B^{-1}=B/q, every j-edit coefficient has magnitude at most (2j-1)!!/q^j, by expansion of the 2j by 2j skew minor. Each singleton term is exactly -2/q.

Write R_k=Pf(B+F)/Pf B. For k>0,
[
|R_k-(1-2k/q)|\le\sum_{j\ge2}\binom{k}{j}(2/q)^j(2j-1)!!
\le\sum_{j\ge2}(4k/q)^j
=\frac{16k²}{q(q-4k)}<1/q.
]
The middle inequality uses (2j-1)!!/j!=binom(2j,j)/2^j<=2^j. Our hypothesis gives the strict final inequality and positivity of every ratio. k=0 has ratio exactly one. Hence the absolute ratios occupy disjoint open intervals indexed by k.

Permutation of finite vertices fixes the infinity coordinate and changes the Pfaffian only by sign, as does taking converse up to the diagonal-sign conjugation with -B described in the source. Thus the absolute ratio is an invariant of either quotient. If a shorter k'<k flip path existed, carry the labels through that path starting at P and cancel every pair of repeat flips. Its endpoint would be represented by a set of at most k' distinct edits, contradicting the disjoint Pfaffian intervals. The specified k edits attain distance k. This proves the theorem without an assumption on degree preservation, parity of cycle length or the edit support size.

## Exact replay
For q=83,163,283,431 and respective K=2,3,4,5, 560 seeded distinct-edge sets check the matching Pfaffian expansion against the exact small determinant lemma det(B+F)/det B=det(qI-B_U F_U)/q^|U|. The same integer calculation verifies the remainder bound.

```js
function det(A){let a=A.map(x=>x.slice()),n=a.length,s=1n,prev=1n;for(let k=0;k<n-1;k++){let j=a.findIndex((r,i)=>i>=k&&r[k]!==0n);if(j<0)return 0n;if(j!==k){[a[k],a[j]]=[a[j],a[k]];s=-s}let p=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)a[i][j]=(a[i][j]*p-a[i][k]*a[k][j])/prev;for(let i=k+1;i<n;i++)a[i][k]=0n;prev=p}return s*a[n-1][n-1]}
function pf(A){if(!A.length)return 1n;let s=0n;for(let j=1;j<A.length;j++)s+=BigInt(j%2?1:-1)*A[0][j]*pf(A.filter((_,i)=>i!==0&&i!==j).map(r=>r.filter((_,i)=>i!==0&&i!==j)));return s}
let seed=1234567;function rng(q){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%q}
let checks=0;
for(let [q,K] of [[83,2],[163,3],[283,4],[431,5]]){
 let squares=new Set;for(let i=1;i<q;i++)squares.add(i*i%q);let S=(i,j)=>i===j?0n:squares.has((j-i+q)%q)?1n:-1n;
 for(let k=1;k<=K;k++)for(let tr=0;tr<40;tr++){
  let edits=[];while(edits.length<k){let i=rng(q),j=rng(q);if(i===j)continue;if(i>j)[i,j]=[j,i];if(!edits.some(e=>e[0]===i&&e[1]===j))edits.push([i,j])}
  let U=[...new Set(edits.flat())].sort((a,b)=>a-b),B=U.map(i=>U.map(j=>S(i,j))),F=U.map(i=>U.map(j=>edits.some(e=>e[0]===Math.min(i,j)&&e[1]===Math.max(i,j))?-2n*S(i,j):0n)),u=U.length,Q=BigInt(q);
  let A=B.map((row,i)=>row.map((_,j)=>(i===j?Q:0n)-row.reduce((s,b,k)=>s+b*F[k][j],0n))),num=det(A),eps=0n;
  for(let mask=0;mask<1<<k;mask++){let sel=edits.filter((_,i)=>mask>>i&1),ids=sel.flat();if(new Set(ids).size!==ids.length)continue;let b=ids.map(i=>ids.map(j=>S(i,j))),prod=sel.reduce((x,[i,j])=>x*(-2n*S(i,j)),1n);eps+=prod*pf(b)*Q**BigInt(k-sel.length)}
  if(num*Q**BigInt(2*k)!==eps*eps*Q**BigInt(u))throw Error([q,k]);
  let e=eps*Q-(Q-2n*BigInt(k))*Q**BigInt(k),abs=e<0n?-e:e;
  if(abs*(Q-4n*BigInt(k))>16n*BigInt(k*k)*Q**BigInt(k))throw Error("bound");
  checks++
 }
}
if(checks!==560)throw Error(checks)
```

Three archive lenses: [flip-rank covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [Pfaffian rigidity](https://github.com/eliottcassidy2000/math/commit/6d0f46265c), [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). The peer's [bordered determinant OU observer](https://github.com/eliottcassidy2000/each-problem/commit/a7789bb97424377dcd5a2b4959bc42eab294ce64) separates the intensity from the single holomorphic rate. Here the leading Pfaffian term is isolated from the higher disjoint-edit weights by a uniform bound. Not a proof of global Paley flip covering or maximum Hamilton counts.
