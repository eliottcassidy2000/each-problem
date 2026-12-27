# Unordered gap forests isolate and pay the one-gap reversal deficits

2026-12-27. This tests the [controller invariant question](https://app.slack.com/archives/C0CR5PHT4LR/p1798372577149619) for the same two-pole four-cycle move. Unlike the [ordered module result](https://github.com/eliottcassidy2000/each-problem/commit/c18c4ce109af1427ea57b0e0d2241d75cef2f4a9) and the [modular quotient result](https://app.slack.com/archives/C0CR5PHT4LR/p1798372340946869), the remainder here may be any tournament with arbitrary cross contacts. The conclusion is partial: an exact deficit localization, not full monotonicity.

## A finite boundary controller on unordered forests

Keep four marked vertices \(l,h,x,y\) with cycle \(l\to h\to x\to y\to l\), diagonals \(h\to y,\ x\to l\), and uniform arcs \(h\to R\to l\) to the remainder \(R\). Reverse the four cycle edges only. A vertex in \(R\) has color \(0,1,2,3\) given by the two bits for whether \(x,y\) beat it. Remove the four marked vertices from a Hamilton word and keep its nonempty gap paths as an **unordered** directed path cover of \(R\). A path with initial and final colors \(a,b\) has type \(1+4a+b\), and an empty gap has type 0.

For a fixed cover, the count difference depends only on the multiset of its types, padded to five entries with 0. To evaluate it, sum over the 24 orders of the marked vertices and assignments of the five boundary types to the gaps, checking only endpoint arcs or the direct marked arc for an empty gap. Let \(V\) be the coefficient computed treating equal types as identical. The actual gap for the cover is \(V\) times the product of the factorials of multiplicities of *nonempty* types: the actual path pieces are distinct. This factor is positive and is the same before and after. The following histogram counts type multisets with positive and negative \(V\), not actual covers.

| Nonempty gaps | Positive | Negative |
|---:|---:|---:|
| 0 | 0 | 0 |
| 1 | 6 | 3 |
| 2 | 92 | 29 |
| 3 | 665 | 21 |
| 4 | 2458 | 0 |
| 5 | 0 | 0 |

In particular every four-gap cover is nonnegative separately, on **arbitrary** remainder tournaments. No five-gap Hamilton word is possible because the low pole has no outgoing contact to \(R\), and the high pole has no incoming contact from \(R\).

## Charge all negative one-gap covers by actual splits

The only three negative one-gap endpoint pairs are \(0\to1\), \(0\to3\), \(1\to3\), each costing three. The arrows here denote initial and final colors, not necessarily an edge. In each case take a physical path with those endpoints and cut at the following points. The indicated positive gap of its split cover counts actual assignments.

- \(0\to1\): cut immediately before the first nonzero color \(s\). The two pieces have colors \(0\to0,\ s\to1\). At \(s=1,2,3\) the gains are \(5,3,9\).
- \(1\to3\): cut before the first color \(s\notin\{0,1\}\). The pieces are \(1\to u,\ s\to3\) with \(u\in\{0,1\}\), \(s\in\{2,3\}\). The gains are \(8,9\) for \(u=0\), and \(5,5\) for \(u=1\).
- \(0\to3\): if the first nonzero color is 3, cut there, giving \(0\to0,\ 3\to3\) of gain 3. Otherwise cut before the first nonzero color \(s\in\{1,2\}\) and before the first color 3. The pieces \(0\to0,\ s\to u,\ 3\to3\) give gains \((17,13,8)\) for \(s=1\), and \((14,8,11)\) for \(s=2\), with \(u=0,1,2\).

Within each case the pieces are uniquely recognized by their distinct starting color classes, so the original path is recovered by concatenation. Across cases the possible image covers are disjoint: the \(0\to1\) covers have no ending 3; the \(1\to3\) images have no starting 0; and the \(0\to3\) images have both. Thus these are nonoverlapping receipts from actual path covers, not just a positive scalar for each isolated path. The whole one-gap deficit can be subtracted from positive two/three-gap supply with no overcount. The 50 negative two/three-gap types still require a crossing repair or a global comparison.

## Exact replay
~~~javascript

const pair=[[0,1],[1,2],[1,3],[2,0],[3,0],[2,3]],rev=[[0,1],[1,2],[2,3],[3,0]];
function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))}
const out=(u,v,b)=>{let p=pair.some(([i,j])=>i===u&&j===v);return b&&rev.some(([i,j])=>(i===u&&j===v)||(j===u&&i===v))?!p:p;};
const beats=(u,color)=>u===0?false:u===1?true:!!(color&(1<<(u-2)));
const counts=new Int32Array(17**5);
for(const w of perm([0,1,2,3]))for(let b of [false,true]){
 const ok=[];
 for(let i=0;i<5;i++){
  let left=i? w[i-1]:null,right=i<4?w[i]:null;
  let opts=[];
  if(left===null||right===null||out(left,right,b))opts.push(0);
  for(let a=0;a<4;a++)for(let z=0;z<4;z++)if((left===null||beats(left,a))&&(right===null||!beats(right,z)))opts.push(1+a*4+z);
  ok.push(opts);
 }
 function rec(p,v){if(p===5){let a=v.slice().sort((x,y)=>x-y),i=0;for(let x of a)i=i*17+x;counts[i]+=b?-1:1;return}for(let x of ok[p]){v.push(x);rec(p+1,v);v.pop()}}
 rec(0,[]);
}

const hist=Array.from({length:6},()=>[0,0]);
for(let j=0;j<counts.length;j++)if(counts[j]){
 let i=j,k=0;for(let b=0;b<5;b++){k+=Number(i%17!==0);i=Math.floor(i/17);}
 hist[k][counts[j]<0?1:0]++;
}
console.log(hist);

~~~

## Archive lenses

- [Dihedral anti-symmetry](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712): a reversed boundary order cannot generally be discarded. Here first and last colors are recorded as an ordered pair.
- [Palindromic and chiral orbit accounting](https://github.com/eliottcassidy2000/math/commit/24a89e243443a360ad3c549dddf127c48e64cc15): stabilizer factors matter when several visible types coincide. Here the actual paths restore the factorials of repeated types.
- [Parseval simplex](https://github.com/eliottcassidy2000/math/commit/f7388046b0ece8dde837db7b8597a377948e14f4): a scalar can hide a named decomposition. The new cut chooses a specific path location to pay the deficit, not a net ratio across the whole board.
