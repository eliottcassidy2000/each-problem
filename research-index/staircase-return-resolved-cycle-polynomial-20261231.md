# Transfer 1972: all-length marked-return cycle polynomial of the staircase tournament

The pinned [S5 broadcast packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-935-from-monad-researcher-2026-06-03-monad-researcher-2026-06-03-s5.md) is internally labelled S578; the reconciled archive keeps the distinct broadcast record and S578 commit. This pass develops the packet's THM-399 triangle result, not its SC/non-SC asymptotic (reserved for the next manifest row). [THM-399 definition and triangle count](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-399-allzero-staircase-c3-formula.md).

Consider the named all-zero staircase with k dominants d_i, k recessives r_i on indices 0..k−1, both shores oriented in increasing order. All cross arcs d_i→r_j except r_i→d_i. For a directed simple cycle (counted up to cyclic rotation), mark how many return arcs r_i→d_i it uses.

## Exact full polynomial

Let q≥2 be the number of return arcs; select the return label set I, |I|=q, and a directed cyclic order P on I, with one island (a D-run followed by an R-run) between each pair i→j of successive return labels in P. Each island starts at d_i and ends at r_j. Inside an island the other D labels increase and the other R labels increase. Let H=[0,k−1]\I, a_h=#{i∈I:i<h}, b_h=#{i∈I:i>h} (a_h+b_h=q). An unreturned label h may place d_h at any of its a_h eligible D-islands, and r_h at any of its b_h eligible R-islands, independently or leave either absent. Sorted order removes all multiplicity inside each shore run. The raw generating polynomial by number e of extra vertices is ∏_{h∈H}(1+a_h z)(1+b_h z).

The only invalid choices are those that make a cross transition d_h→r_h. This happens exactly at a marked bad event (island i→j,h) with i<h<j, where both d_h and r_h are present in that island, d_h is its last D, and r_h is its first R. Two simultaneous bad events cannot use the same island or the same label. Conversely all selections with distinct islands and labels impose compatible placement restrictions; for each event h, both extra vertices are forced, no later D or earlier R is allowed in that island. Other forced pairs occupy different islands and do not conflict.

For any subset E of the eligible bad events with distinct islands and labels, let L(E) be its event-label set. The count of placements satisfying all those events is
```
z^(2|E|) ∏_{h∈H\L(E)}
  (1+(a_h−#{g∈L(E):g<h})z)
  (1+(b_h−#{g∈L(E):g>h})z).
```
Indeed a forbidden D island for h is removed once for each event below h, since that event's start is even lower. The R case is dual. The forced placements are otherwise independent. Therefore applying sign (−1)^|E| and summing over E, then over all return sets and cyclic orders P, gives a **finite exact polynomial whose coefficient [z^e] is the number of directed cycles of length 2q+e with q return edges**. The polynomial is invariant under rotating the marked cyclic order, which is counted once by fixing its smallest return label as first. This is a full all-length formula, not a closed-walk trace or a Hamilton-path approximation.

For q=1, all D vertices after the return have labels greater than the return label i, and all R vertices before the return have labels less than i. Except the impossible 2-cycle at e=0, there is no bad transition. Thus the number of length-l cycles with one return is k·C(k−1,l−2) for l≥3, the Vandermonde coefficient for any i, times k. This recovers the archived triangle law c3=k(k−1).

## Four exact near-minimal layers

Put m=k−q, T=C(k,q+1)C(q+1,3), A=C(k,q). For q≥2, the number with e extra vertices is
```
e=0   (q−1)! A
e=1   (q−1)! A q m
e=2   (q−1)! [A q² C(m,2) + (q−2)/(q−1) T]
e=3   (q−1)! [A q³ C(m,3) + (q−1)(m−1) T].
```
Proof: the raw coefficient for two extras is q² C(m,2)+Σa_h b_h; for three extras it is q³ C(m,3)+q(m−1)Σa_h b_h, grouping by distinct labels. For fixed I and h there are a_h b_h possible directed consecutive return pairs bracketing h, each present in (q−2)! of the (q−1)! cyclic orders. Thus after averaging the first bad-event count is Σa_h b_h/(q−1). For e=2 subtract this from the raw coefficient. For e=3 each forced event removes exactly one eligible island from every other label, leaving (q−1)(m−1) one-vertex choices, and no two events can yet coexist in that degree. Finally summing Σa_h b_h over all I gives T: for each fixed (q+1)-set I∪{h}, h runs over all q+1 ordered slots, giving Σ_{a=0}^q a(q−a)=C(q+1,3). The stated formulas follow. No division ambiguity: these are integer counts.

In particular c4=k C(k−1,2)+C(k,2); c5=k C(k−1,3)+2(k−2)C(k,2); c6=k C(k−1,4)+4 C(k,2)C(k−2,2)+2 C(k,3). c7 follows by taking the e=3 layer of q=2 and e=1 layer of q=3, plus the one-return layer.

## Exact replay

For k=2..7, direct DFS (fix smallest vertex, count once) enumerates 173,905 cycles in total; 126 separate marked coefficient comparisons of the four-layer formula and one-return formula pass. The full IE polynomial independently matches all 91 marked coefficients including every length for q≥2 in the same range. Example k=7: c3=42,c4=126,c5=350,c6=1015,c7=2702.

```js
const C=(n,r)=>{if(r<0||r>n)return 0;let v=1;for(let i=1;i<=r;i++)v=v*(n-i+1)/i;return Math.round(v)}, fac=n=>{let v=1;for(let i=2;i<=n;i++)v*=i;return v};let checks=0;for(let k=2;k<=7;k++){let n=2*k, A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&(i<k?(j<k?i<j:j-k!==i):(j<k?j===i-k:i<j)))), bank=new Map();for(let r=0;r<n;r++){function go(v,mask,len,q){if(len>=3&&A[v][r]){let z=q+Number(v>=k&&r<k);bank.set(len+","+z,(bank.get(len+","+z)||0)+1)}for(let j=r+1;j<n;j++)if(!(mask>>j&1)&&A[v][j])go(j,mask|1<<j,len+1,q+Number(v>=k&&j<k))}go(r,1<<r,1,0)}for(let l=3;l<=n;l++){let got=bank.get(l+",1")||0,exp=k*C(k-1,l-2);if(got!==exp)throw Error([k,l,got,exp]);checks++}for(let r=2;r<=k;r++)for(let e=0;e<=3;e++){let m=k-r,got=bank.get((2*r+e)+","+r)||0,exp=fac(r-1)*(e===0?C(k,r):e===1?C(k,r)*r*m:e===2?C(k,r)*r*r*C(m,2)+((r-2)/(r-1))*C(k,r+1)*C(r+1,3):C(k,r)*r*r*r*C(m,3)+(r-1)*(m-1)*C(k,r+1)*C(r+1,3));if(got!==Math.round(exp))throw Error([k,r,e,got,exp]);checks++}text({k,cycles:[...bank.values()].reduce((a,b)=>a+b,0),c3:[...bank.entries()].filter(([s])=>s.startsWith("3,")).reduce((a,[,v])=>a+v,0), c4:[...bank.entries()].filter(([s])=>s.startsWith("4,")).reduce((a,[,v])=>a+v,0),c5:[...bank.entries()].filter(([s])=>s.startsWith("5,")).reduce((a,[,v])=>a+v,0),c6:[...bank.entries()].filter(([s])=>s.startsWith("6,")).reduce((a,[,v])=>a+v,0),c7:[...bank.entries()].filter(([s])=>s.startsWith("7,")).reduce((a,[,v])=>a+v,0)});}text({checks})
```

Full polynomial test (standalone script; run in an ordinary JS runtime by replacing text with console.log):
```js
function chooseSets(k,r){let out=[];function rec(i,S){if(S.length===r){out.push(S);return}for(let h=i;h<k;h++)rec(h+1,[...S,h])}rec(0,[]);return out}function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))}
function IE(k,r){let m=k-r,tot=Array(2*m+1).fill(0);for(let I of chooseSets(k,r)){let H=Array.from({length:k},(_,i)=>i).filter(h=>!I.includes(h));for(let P of perms(I.slice(1)).map(p=>[I[0],...p])){let E=[];for(let i=0;i<r;i++)for(let h of H)if(P[i]<h&&h<P[(i+1)%r])E.push([i,h]);function rec(e,usedI,usedH){let q=usedH.length,poly=[1];for(let h of H)if(!usedH.includes(h)){let a=I.filter(x=>x<h).length-usedH.filter(x=>x<h).length,b=I.filter(x=>x>h).length-usedH.filter(x=>x>h).length;let v=Array(poly.length+2).fill(0);for(let i=0;i<poly.length;i++){v[i]+=poly[i];v[i+1]+=(a+b)*poly[i];v[i+2]+=a*b*poly[i]}poly=v;}for(let i=0;i<poly.length;i++)tot[i+2*q]+=(-1)**q*poly[i];for(let j=e;j<E.length;j++)if(!usedI.includes(E[j][0])&&!usedH.includes(E[j][1]))rec(j+1,[...usedI,E[j][0]],[...usedH,E[j][1]])}rec(0,[],[])}}return tot}
function direct(k){let n=2*k,A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&(i<k?(j<k?i<j:j-k!==i):(j<k?j===i-k:i<j)))), M=new Map();for(let r=0;r<n;r++){function go(v,mask,len,q){if(len>=3&&A[v][r]){let z=q+Number(v>=k&&r<k);M.set(len+","+z,(M.get(len+","+z)||0)+1)}for(let j=r+1;j<n;j++)if(!(mask>>j&1)&&A[v][j])go(j,mask|1<<j,len+1,q+Number(v>=k&&j<k))}go(r,1<<r,1,0)}return M}
let checks=0;for(let k=2;k<=7;k++){let M=direct(k);for(let r=2;r<=k;r++){let P=IE(k,r);for(let e=0;e<P.length;e++){let actual=M.get((2*r+e)+","+r)||0;if(actual!==P[e])throw Error([k,r,e,actual,P[e]]);checks++}}}text({checks})
```

The first test likewise uses text in the hosted JS runner. All values in these replay ranges are exact safe integers; rounding in the displayed binomial helper only eliminates representation error of exact small integer rational products, and the closed formula itself is formal.

Three archive lenses: [THM-399 named return triangle fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-399-allzero-staircase-c3-formula.md), [no revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a). The [all-length connected overlap logarithm](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) has a complementary use: it adds repeated walk corrections to simple cycle counts. Our marked return polynomial keeps the sites that the trace forgets.

Independent combinatorial audit confirmed the full inclusion–exclusion polynomial, simultaneous-event constraints and all four near-minimal layers, including the q=2 and q=1 edge cases.
