# S4: correct Busch minimum law and exact minimizer classes through order ten

Actual archived [monad-compute S4](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/agents/broadcast/MSG-983-from-monad-compute-2026-06-03-monad-compute-2026-06-03-s4-m.md), [code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/strong_H_spectrum_m7_exhaustive_monad_s4.py). Its m=7 min25 is correct; the asserted recurrence giving 41 at m=8 is not. The actual primary source is [Busch, 2006, Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf#page=3). In orders 0,1,2 modulo 3 the minimum is respectively 3·5^((n−3)/3), 5^((n−1)/3), 9·5^((n−5)/3). Thus it is 45,75,125 at n=8,9,10. The archived Fibonacci-like extrapolation ceases to hold at eight, not an error in Busch's theorem.

**New exact finite classification.** At n=7,8,9,10 there are respectively 1,5,3,1 ordinary isomorphism classes attaining the minimum. All are rigid. At n=8 they comprise 201600 labeled tournaments, at n=9 1088640, and at n=10 3628800. This is consistent with the known minimal values, and strengthens the source's value-only m7 census. A separate full 2^20-representative order-seven scan confirms the 67 strong H-values, H_min=25 (2520 converse representatives, 5040 labeled), H_max=189 (120 representatives, 240 labeled). The order-seven frequency table (counts of converse reps, not isomorphism classes) is:
```
{"25":2520,"27":7560,"29":5040,"31":5040,"33":7560,"35":5040,"37":5040,"39":5040,"41":12600,"43":5040,"45":9240,"47":5040,"49":17640,"51":15120,"53":10080,"55":10080,"57":6720,"59":20160,"61":2520,"65":27720,"67":15120,"69":20160,"71":17640,"73":20160,"75":14280,"77":25200,"79":12600,"81":27720,"83":17640,"85":2520,"87":2520,"89":35280,"91":37800,"93":17640,"95":12600,"97":15120,"99":6160,"101":25200,"103":25200,"105":10080,"109":35280,"111":23520,"113":10080,"115":17640,"117":17640,"121":10080,"123":20160,"125":2520,"127":2520,"129":15960,"131":20160,"133":15120,"135":14784,"137":15120,"139":15120,"141":7560,"143":7560,"145":5040,"147":2520,"151":12600,"153":7560,"155":2520,"157":2520,"159":8400,"171":840,"175":360,"189":120}
```

## Certified search without a full labeled census at n=8..10

1. Every strong tournament of order n>=4 has a strong induced (n−1)-vertex subtournament. For completeness start with a directed triangle. If an outside vertex has both directions to the current directed cycle it inserts into a consecutive cycle edge. If none does, strong connectivity forces an arc from a wholly dominated outside vertex to a wholly dominating one (otherwise the former group is a sink); adjoining these two gives a longer cycle, and adjoining them to a consecutive path of one fewer cycle vertices yields a cycle of length exactly one larger. This constructs a cycle of each length, including n−1.
2. Given strong S on m vertices and a new vertex v with both directions to S, any Hamilton path p_1,...,p_m of S admits 1+#(1→0 adjacent transitions) insertions of v, where its binary word has bit 1 iff v→p_i. Removing v gives back the named path, so the resulting full paths are distinct. On any Hamilton cycle of S the mixed bit word has a 1→0 transition; it survives in m−1 of the m cyclic cuts. Thus H(S+v)≥H(S)+m−1; more generally the extra lower bound is (m−1) times the number of Hamilton cycles of S. By Rédei parity the increase is at least the next even integer. All new Hamilton paths not obtained by insertion are harmless to this lower bound.
3. Starting at the directed triangle, add one mixed vertex to each surviving isomorphism class; every such addition is strong. Prune at order m whenever its H exceeds the candidate final minimum minus the sum of the certified future increments. The vertex-deletion existence and insertion lower bound guarantee that every final class below the cap has a surviving chain. Isomorphism merging is exact: first sort vertices by outdegree, then take the least binary arc mask over permutations within equal-score blocks. The number of such permutations attaining the minimum is the automorphism order. No graph of a different degree vector merges with it.

The n8 cap chain at orders 4..8 is 25,29,33,39,45, giving class counts 1,6,25,17,5. The n9 chain 47,51,55,61,67,75 gives 1,6,35,67,32,3. The n10 chain 89,93,97,103,109,117,125 gives 1,6,35,224,186,72,1 class. This independent small proof of the values does not require the Busch lower theorem (only established Rédei parity).

Explicit order-8 equality masks in lexicographic pair-bit order (ordinary representatives, not score-canonical):
`[{"mask":167772129,"orbit":40320},{"mask":14675873,"orbit":40320},{"mask":139454337,"orbit":40320},{"mask":121634801,"orbit":40320},{"mask":35647409,"orbit":40320}]`.
Order-9 score-canonical equality masks:
`[{"h":75,"aut":1,"s":17188257796},{"h":75,"aut":1,"s":4295098370},{"h":75,"aut":1,"s":4299161604}]`.
Order-10 score-canonical mask:
`[{"h":125,"aut":1,"s":2199090364420}]`.

## Replay

```js
function H(A){let n=A.length,full=(1<<n)-1,D=new Uint32Array((full+1)*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<full;m++)for(let i=0;i<n;i++)if(D[m*n+i]){let q=A[i]&~m;while(q){let z=q&-q;q^=z;D[(m|z)*n+Math.log2(z)]+=D[m*n+i]}}let h=0;for(let i=0;i<n;i++)h+=D[full*n+i];return h}
function canon(A){let n=A.length,sc=A.map(x=>x.toString(2).replaceAll("0","").length),ord=Array.from({length:n},(_,i)=>i).sort((a,b)=>sc[a]-sc[b]),best=Infinity,p=[],ways=0;function rec(m){if(p.length===n){let v=0,z=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,z++)if(A[p[i]]>>p[j]&1)v+=2**z;if(v<best){best=v;ways=1}else if(v===best)ways++;return}let s=sc[ord[p.length]];for(let i of ord)if(sc[i]===s&&!(m>>i&1)){p.push(i);rec(m|1<<i);p.pop()}}rec(0);return [best,ways]}
function adj(s,n){let A=Array(n).fill(0),z=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,z++)if(Math.floor(s/2**z)%2)A[i]|=1<<j;else A[j]|=1<<i;return A}
for(let [target,Hmin,expected] of [[7,25,1],[8,45,5],[9,75,3],[10,125,1]]){
 let cap={};for(let m=3;m<=target;m++){let z=Hmin;for(let t=m;t<target;t++)z-=2*Math.ceil((t-1)/2);cap[m]=z}
 let states=[adj(5,3)],last;
 for(let n=4;n<=target;n++){let seen=new Map();for(let A of states)for(let q=1;q<(1<<(n-1))-1;q++){let B=A.slice();B.push(q);for(let i=0;i<n-1;i++)if(!(q>>i&1))B[i]|=1<<(n-1);let h=H(B);if(h>cap[n])continue;let [s,aut]=canon(B);if(!seen.has(s))seen.set(s,{h,aut,s})}states=[...seen.keys()].map(s=>adj(s,n));last=[...seen.values()];}
 if(last.length!==expected||last.some(x=>x.h!==Hmin||x.aut!==1))throw Error("classification");
 console.log(target,last)
}
```
Integer masks of length <=45 and path counts <=10! are exact here. This is an all-classes certificate for selected finite orders, not a general classification of all Busch equality tournaments. Archive lenses: [metagraph flip-rank covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [component sum/product](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md). Weil's [one-return polynomial](https://github.com/eliottcassidy2000/each-problem/commit/08826e62d2b25253b8eab2f41ffca33ef59fd802) also separates named return arcs from a scalar spectrum. Next: characterize the equality classes by Busch's one-vertex join and derive an all-order rigidity criterion.
