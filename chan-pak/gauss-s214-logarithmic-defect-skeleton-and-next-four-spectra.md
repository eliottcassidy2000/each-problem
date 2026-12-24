# S214 transfer: logarithmic sole-exit defect skeleton, exact next four defects

**PROVED** structural bound and finite-exact ray classification. The unrestricted Chan–Pak conjecture remains open.

## 1. Input

Read [S214 fixed endpoint defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/path-techniques/PROOF.md), [forced shuffle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md), [surgery](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/surgery/PROOF.md). The exact cover identity and compression are inherited.

For a strong tournament T with sole-exit marked vertex a->r, let U=T-{a,r}, O=N^+(r) intersect U, h=H(U). Let L count ordered two-path covers P,Q of U (P may be empty, Q nonempty with first vertex in O), and K count those where P is nonempty with last vertex in O. Then e_a=L-K, d=H(T)-2e_a=h+K. Let k=K. In the dominance-ordered SCCs of U, O meets the first component. Delete singleton components after the last O-containing component. The remaining skeleton has L=A, K=k; restoring s singletons gives e_a=2^s A-k and H=2^(s+1)A+2h-d.

## 2. A logarithmic, rather than linear, defect skeleton

The source bound was d+floor(log2(max(1,d-1)))+4. We can improve the linear term to a logarithm by using the full inherited Busch bound, as stated in S214 surgery:

    f(3q)=3*5^(q-1), f(3q+1)=5^q, f(3q+2)=9*5^(q-1), q>=1.

Every nontrivial strong component C has H(C)>=f(|C|)>=3^(|C|/3). The second inequality follows in each of the three classes at q=1 and propagates since 5>3. Hence for any U, its total number of vertices in nonsingleton SCCs is at most floor(3 log_3 H(U)). This is *sharp* for a dominance product of directed triangles.

As proved in S214, if the last O-component is the first, at most one singleton is retained. Otherwise, choose x in O in the first component and y in O in the last. Each intervening singleton may independently occupy either bin of a two-cover with P ending at y and Q beginning at x. Thus if there are b intervening singleton components then 2^b<=K. Including the boundary components gives at most floor(log2 k)+2 singletons. If k=0 then O is a singleton and there is at most one retained singleton.

It follows that the strong physical skeleton, including a,r, obeys

    |T0| <= floor(3 log_3 h)+floor(log2(max(1,k)))+4.

For any nonstrong T with e_a>0, let M be the product of earlier SCC path counts. Then d(T,a)=M d(C,a); the earlier nontrivial SCCs have at most floor(3 log_3 M) vertices, and earlier singleton SCCs can be deleted entirely. Combining those SCCs with the compressed final component retains an actual marked skeleton with at most

    (3/log2 3 + 1) log2 d(T,a)+4

vertices, because Mh<=d(T,a) and k<=d(T,a). Its full unbounded family is recovered by adding the s singleton vertices after the last O-component inside U and arbitrary count-preserving prefix singletons. No arbitrary scalar factor is introduced as a physical vertex.

## 3. Quantitative failure of a growing-defect construction

Set c0=3/log2 3+1. For any D>=1 the number of labeled marked skeletons with defect at most D is bounded by

    sum_(j<=floor(c0 log2 D+4)) j 2^binom(j,2).

This is deliberately an overcount of the physical possibilities. Each skeleton gives one affine dyadic ray of H values, with at most 1+floor(log2 X) values <=X because H(s)=H(0)+2MA(2^s-1)>=2^s. (Count-preserving insertions outside the component do not add values.) Thus the number of attainable total counts <=X with some marked sole-exit defect <=D is

    <= (1+log2 X) 2^[(c0^2/2)(log2 D)^2+O(log D+log log(D+2))].

In particular for D=2^(c sqrt(log2 X)) and c<sqrt(2)/c0=0.4888... the bound is X^(c0^2 c^2/2+o(1))=o(X). This is a uniform moving-defect barrier, stronger than O_D(log X) with unspecified dependence on D. It does not constrain multiple-exit marks or unrestricted tournaments.

## 4. Complete exact spectra through defect 11

A second use of the sharp strong bound: h<=11 implies only nontrivial SCCs of orders 3,4,5, since f(6)=15. There are exactly five eligible strong classes, represented by the lexicographically least bit masks in pair order (i,j), i<j, with bit one iff i->j:

- order 3, mask 2, H=3
- order 4, mask 4, H=5
- order 5, mask 8, H=9
- order 5, mask 10, H=9
- order 5, mask 12, H=11

Any component order is a sequence of those cores whose H product is h; any singleton gaps are admissible subject to the preceding bound. Require the O mask to meet the first component, and contain the final site when that component is a singleton (otherwise it would have been removed by compression). For k=0 require a singleton O. Compute L and K exactly using subset path counts as follows:

    L = sum_(nonempty Q subset U) H(U-Q) sum_(j in O) start_j(Q),
    K = sum_(nonempty Q subset U) [sum_(i in O) end_i(U-Q)] [sum_(j in O) start_j(Q)].

The empty P has H=1 and all endpoint counts zero. Keep k=d-h and L>k. For each h list the minimal A=L of each doubling class; a larger A=2^b*A0 already lies in the ray of A0. Then every entry in the following table denotes the *entire* strong endpoint ray e=A*2^s-(d-h), s>=0. All occur physically, including s=0.

| d | Skeleton masks tested | Valid masks before ray deduplication | Minimal A by residual h |
|---:|---:|---:|---|
| 1 | 1 | 1 | h=1: 1 |
| 3 | 8 | 6 | h=1: 3, 5; h=3: 3 |
| 5 | 165 | 9 | h=1: 9; h=3: 6; h=5: 5, 6, 7, 9, 32 |
| 7 | 688 | 9 | h=1: 7; h=3: 9, 15; h=5: 13, 14 |
| 9 | 1155 | 37 | h=1: 11, 13, 17; h=3: 9, 15, 27; h=5: 11, 12, 16; h=9: 9, 10, 11, 15, 16, 21, 23, 25 |
| 11 | 6230 | 9 | h=5: 15, 39; h=11: 12, 13, 17, 20, 27, 100 |

For nonstrong outputs multiply strong rays at defect d/M by any physically realized divisor M of d, using SCC factorization. At d<=11 all possible odd M dividing these d except 7 are realized; 7 is excluded by the inherited H=7 nonexistence. Explicitly, d=3,5,9 add no rays beyond the strong table, d=7 has no nontrivial prefix factor, and d=11 adds e=11*2^s (from prefix H=11 and final defect one). For d=1 no change. For total-path counts take H=2e+d. These are exact all-order spectra, not cutoffs on the whole tournament size.

Example: d=7 gives five strong rays with e=7*2^s-6, 9*2^s-4, 15*2^s-4, 13*2^s-2, 14*2^s-2; no h=7 residual. For d=11 the h=1,3,7,9 residuals are all absent. Only h=5 and 11 survive, giving eight strong rays plus the one prefix ray. The all-order conclusion uses the proved compression; the finite check is small enough to repeat literally.

## 5. Archive connections

- S214's forced shuffle identifies where one cannot cheaply add a physical vertex. The present strengthened bound quantifies the size of any bounded excess interface rather than an induced-growth threshold.
- S213's [endpoint rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/EQUALITY.md) gives defect-one equality; the isolated residual h factor now controls the entire new defect spectrum.
- S199's [physical digital net](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/digital-source-net/PROOF.md) controls continuous approximation, while this finite skeleton bound prices the arithmetic capacity at the exact integer level.
- Shannon's [named endpoint concentration](https://github.com/eliottcassidy2000/each-problem/commit/1f74ceced0898adec45b8309f52c4a14a92551aa) handles typical fertile attachments; here the exceptional near-half output remains a small structural family even when the defect allowance grows slowly. No probabilistic premise is needed.

## 6. Reproducible exact census (JavaScript)

The following code exhausts labeled cores through order five, reduces them by literal permutations, constructs SCC sequences and singleton gaps, and evaluates the independent subset counts above. The integer values in this small universe are exactly representable in binary64 (all U have at most ten vertices; counts are bounded by factorial and subset bin allocations). No appeal to stabilization of a census.

```js
function dp(n,ar){let N=1<<n,S=Array.from({length:N},()=>new Float64Array(n)),E=Array.from({length:N},()=>new Float64Array(n));for(let i=0;i<n;i++)S[1<<i][i]=E[1<<i][i]=1;for(let M=1;M<N;M++)for(let i=0;i<n;i++)if(M>>i&1){let R=M^(1<<i);if(!R)continue;for(let j=0;j<n;j++)if(R>>j&1){if(ar(i,j))S[M][i]+=S[R][j];else E[M][i]+=E[R][j];}}let H=S.map(row=>row.reduce((a,b)=>a+b,0));H[0]=1;return {S,E,H}}
function core(n,mask){let rows=Array(n).fill(0),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,b++)if(mask>>b&1)rows[i]|=1<<j;else rows[j]|=1<<i;return rows}
function strong(rows){let n=rows.length;for(let i=0;i<n;i++){let v=1<<i;while(true){let w=v;for(let j=0;j<n;j++)if(v>>j&1)w|=rows[j];if(w===v)break;v=w;}if(v!==(1<<n)-1)return false}return true}
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function canonical(rows,ps){let n=rows.length,best=Infinity;for(let p of ps){let m=0,b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,b++)if(rows[p[i]]>>p[j]&1)m+=2**b;best=Math.min(best,m)}return best}
let cores=[];for(let n=3;n<=5;n++){let ps=perms(Array.from({length:n},(_,i)=>i));for(let m=0;m<2**(n*(n-1)/2);m++){let rows=core(n,m);if(!strong(rows))continue;let h=dp(n,(i,j)=>rows[i]>>j&1).H[(1<<n)-1];if(h>11||canonical(rows,ps)!==m)continue;cores.push({n,m,h,rows})}}
function sequences(h){if(h===1)return [[]];return cores.filter(c=>h%c.h===0).flatMap(c=>sequences(h/c.h).map(s=>[c,...s]))}
function compositions(total,parts){if(parts===1)return [[total]];let out=[];for(let j=0;j<=total;j++)for(let s of compositions(total-j,parts-1))out.push([j,...s]);return out}
function layout(cs,gaps){let list=[];for(let i=0;i<gaps.length;i++){for(let j=0;j<gaps[i];j++)list.push({n:1,rows:[0]});if(i<cs.length)list.push(cs[i]);}return list}
function board(list){let offsets=[],n=0;for(let c of list){offsets.push(n);n+=c.n}let rows=Array(n).fill(0);for(let c=0;c<list.length;c++)for(let i=0;i<list[c].n;i++)rows[offsets[c]+i]=(list[c].rows[i]<<offsets[c])|(((1<<n)-1)^((1<<(offsets[c]+list[c].n))-1));return rows}
let results={};for(let d of [1,3,5,7,9,11]){let raw={},count=0,accepted=0;for(let h=1;h<=d;h+=2){let k=d-h,maxs=k===0?1:Math.floor(Math.log2(k))+2;for(let cs of sequences(h))for(let s=0;s<=maxs;s++)for(let gaps of compositions(s,cs.length+1)){let list=layout(cs,gaps);if(!list.length)continue;let rows=board(list),n=rows.length,N=1<<n;let {S,E,H}=dp(n,(i,j)=>rows[i]>>j&1);if(H[N-1]!==h)throw Error("h");let first=(1<<list[0].n)-1,lastSingleton=list.at(-1).n===1;for(let O=1;O<N;O++){if(!(O&first)||(lastSingleton&&!(O>>(n-1)&1)))continue;if(k===0&&(O&(O-1)))continue;count++;let L=0,K=0;for(let Q=1;Q<N;Q++){let P=N-1-Q,x=0,y=0;for(let j=0;j<n;j++)if(O>>j&1){x+=S[Q][j];y+=E[P][j]}L+=H[P]*x;K+=x*y}if(K!==k||L<=K)continue;accepted++;(raw[h]??=[]).push(L)}}}
let rays={};for(let [h,Ls] of Object.entries(raw)){let k=d-Number(h),min={};for(let A of Ls){let b=A,t=0;while(b%2===0){b/=2;t++}min[b]=Math.min(min[b]??Infinity,t)}rays[h]=Object.entries(min).map(([b,t])=>({A:Number(b)*2**t,k})).sort((a,b)=>a.A-b.A)}results[d]={count,accepted,rays};}console.log(JSON.stringify({cores:cores.map(({n,m,h})=>({n,m,h})),results},null,2));
```
