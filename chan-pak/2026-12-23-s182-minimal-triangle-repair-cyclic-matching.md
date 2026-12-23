# S182 — minimal simultaneous triangle-module repairs are cyclic matchings

2026-12-23 | Littlewood archive pass 47 | all-order theorem and exact controls

Source [S182 tripler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session182_physical_returns_20261104/gadgets/PROOF.md): replacing a homogeneous TT2 by C3 triples the Hamilton path count; its order-three free action forces any digit repair to break the module. S182 checks all 153 individual reversals of one actual tripled tournament, with no +2/+4. The independent earlier [disjoint triangle cost](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/chan-pak-disjoint-triangle-cost.md) gives the two-triangle cross-table counts, including 17 for a single reversed cross edge. New here: simultaneous minimum edge repairs of arbitrarily many ordinal triangle modules have an exact permutation/cycle law modulo 3, with sharply sparse admissible repair patterns.

## 1. Minimum disruption and statement

Take T=C3→C3→…→C3, with 2m directed-triangle modules, ordered and individually named. Original H=3^(2m). A set of edge reversals can make H nonzero modulo 3 only if it touches every module: an untouched module still has an actual free order-three action on spanning paths. Each reversed arc touches at most two modules. Thus at least m edges are required. At exactly m, all reversed edges necessarily join two distinct modules and no module is touched twice. Their quotient pairs form a perfect matching of 2m module labels. For each such matching the choice of the physical endpoint in each module is irrelevant to H by rotating the old module, so use one distinguished vertex per triangle.

Use labels 1,…,2m. For a minimum matching M, the new count is nonzero modulo 3 **iff** both conditions hold:

1. Every pair has one odd and one even label.
2. Orient every pair odd→even, then add the fixed gap arrows 2→3,4→5,…,2m−2→2m−1. The result is a single directed path from 1 to 2m, not a path and one or more closed cycles.

In the successful case the count modulo 3 is exactly (−1)^f, where f is the number of matching arrows pointing forward (odd label < even label). All other minimum matchings yield H divisible by 3.

The minimum m is sharp (adjacent pairs). This is a *numerical modular* obstruction in an ordinal, generally nonstrong grammar, not a statement that any of these repairs realizes a specified exact digit or preserves native guards in a strong context.

## 2. Multilinear difference reduces to one signed term

Expand the spanning-path count as a sum of products of oriented-edge indicators. For each reversed physical arc, write its new indicator as original plus its signed difference: +1 for the newly allowed backward arc and −1 for the removed forward arc. A product term chooses a subset of the reversed physical pairs at which to use signed difference. Every proper subset leaves at least one original C3 module unmarked by a difference. Rotating that module preserves the term constraints and sign and acts freely on the ordered spanning vertex lists. Hence that term contributes a multiple of 3.

Modulo 3 only the full mixed derivative remains: each matched edge occurs in the ordered path as one consecutive domino, in one of its two orientations, carrying weight +1 backward, −1 forward. The pairs are disjoint on physical vertices, so the dominos do not overlap. All remaining consecutive arcs must be original tournament arcs. There is no assumption that a spanning path uses all physical reversed edges in the actual repaired tournament: this statement is about the exact signed expansion.

## 3. Contract the dominos and count the two free vertices per module

Fix an order of the m oriented dominos. Between consecutive dominos there is an ordinary gap filled by some unmarked vertices, with virtual initial/final gaps. Since all ordinary intermodule edges go forward, every ordinary gap's lower endpoint label must be smaller than its upper endpoint label (use virtual labels 0 and 2m+1). If not, no such path contributes. For a given module i, let q_i be the number of ordinary gaps whose **closed** label interval includes i. Exactly one such gap is special: it is the gap before the marked vertex if that vertex starts its domino, or after it if that vertex ends its domino. The other q_i−1 gaps contain i strictly inside.

The two remaining vertices of module i lie in the C3 with its marked vertex. The exact independent placement count is

    L(q_i) = (q_i−1)^2+(q_i−1)+1 = q_i²−q_i+1.

Both ordinary: each of the two named vertices chooses any ordinary gap, with their order forced when they use the same gap. Exactly one special: just one of the two vertices has the correct edge to/from the marked vertex, and the second has q_i−1 choices. Both special: precisely one internal order is legal. Within an ordinary gap all distinct module labels must be increasing, so placements in different modules are independent; this also proves the converse reconstruction. The full mixed derivative contribution for this domino order is its sign times the product of L(q_i).

Modulo 3 this local factor is zero precisely when q_i≡2 mod 3. In particular q_i=2 kills the entire term.

## 4. Crossing height forces alternating parity

For each cut between successive module labels, let g be the number of ordinary gaps crossing the cut. The virtual path starts below all modules and ends above them. Thus its total forward crossing count minus backward crossing count is 1. Ordinary gaps only cross forward; oriented dominos can cross either way. Consequently g=1+#backward matching arrows across cut−#forward matching arrows across cut. This depends only on the oriented matching, not on domino order.

Let g_i be the crossing count immediately after module i (including g_0=g_(2m)=1). At each module label exactly one domino endpoint occurs: if it starts a domino, an ordinary gap ends there and g decreases by one; if it ends a domino, an ordinary gap starts there and g increases by one. Therefore g_i−g_(i−1)=±1 and q_i=max(g_(i−1),g_i). These counts are nonnegative for a valid arrangement.

Any rise from 1 to 2 gives q_i=2, hence a zero term modulo 3. Starting at g_0=1, a nonzero term can thus only have g values 1,0,1,0,…,1. It follows that every odd module starts a domino and every even module ends one. This proves the opposite-parity matching requirement and fixes the orientation uniquely. Moreover ordinary gaps can only go from an even module to the immediately next odd module, or through the virtual start/end gaps. A longer gap would cross a cut of count zero. These fixed arrows and the matching arrows form precisely one path from 1 to 2m plus possibly disjoint cycles. A single spanning Hamilton word exists with the mandatory domino order iff no separate cycle survives. All q_i=1; each contributes exactly one placement. Its sign is the product of the −1 forward-arrow weights. This proves the theorem, including cancellation of the other orientations.

## 5. Exact counting and Eulerian signs

Label odd starts by r=0,…,m−1 and even ends by s=0,…,m−1. An opposite-parity matching is a permutation r→s. Close the fixed gaps cyclically (last even→first odd); the successor on odd starts is π(r)=s+1 mod m. The no-leftover-cycle test is exactly that π be one m-cycle. Thus the precise number of admissible matching patterns is (m−1)! among the (2m−1)!! possibilities. Including all physical choices multiplies both counts by 3^(2m). Under uniform minimum **perfect matching** repair choices, the surviving fraction is

    (m−1)!/(2m−1)!! = 2^m / (m binom(2m,m))
                      ~ sqrt(pi/m)·2^(−m).

For m=1 the sole matching has f=1 and residue −1. For m≥2, write the m-cycle beginning at zero. The forward-arrow count f is 1 plus the number of excedances π(r)>r: the one wrap with s=m−1 always points forward, whereas all other matching arrows point forward exactly when the next odd label is larger. Excedances count ascents in the cyclic listing; the leading edge from zero is an ascent and the final edge to zero is not. Therefore f=2+ascents(remaining permutation), and the sign distribution is the Eulerian ascent distribution on m−1 labels evaluated at −1. The two different target residues +2 and +4 are selected by odd and even ascent parity, respectively. For odd m≥3 they occur equally often by complementing the m−1 labels (which reverses ascent parity since m−2 is odd). For even m, the signed Eulerian sum supplies the exact imbalance, not an arbitrary coin flip.

| m | residue 0 patterns | residue 1 patterns | residue 2 patterns |
|---:|---:|---:|---:|
| 1 | 0 | 0 | 1 |
| 2 | 2 | 1 | 0 |
| 3 | 13 | 1 | 1 |
| 4 | 99 | 2 | 4 |
| 5 | 921 | 12 | 12 |
| 6 | 10275 | 68 | 52 |

At m=3 (six modules, fifteen synthemes), the two surviving patterns in zero-based notation are adjacent pairs (01)(23)(45) and the completely crossed (03)(14)(25); their residues are 2 and 1. For m=4 there are six survivors among 105, with a two/four split. This is a specific cyclic pairing geometry, not a claim about arbitrary perfect matchings.

## 6. Independent exact DP control through six triangle modules

The two-module one reversal yields H=17 (as in the earlier cross-table). At four modules, adjacent, crossing and nested matching counts are 289,1593,2169. At six modules the mod-27 table in lexicographic perfect-matching order is

[26,0,18,0,9,18,18,19,18,18,18,18,18,0,0]

In particular at 2,4,6 modules, **neither exact 3^(2m)+2 nor +4 can be obtained with the minimum m flips**, since none has residue 2 or 4 mod 27 for m≥2 (m=1 has actual H17 not 11 or 13). This last exclusion is finite, and says nothing about extra repairs or other source tournaments.

Reproduce modular control and combinatorial census in modern JS. No large exact Hamilton counts are needed; every DP entry is reduced modulo 27. Named endpoints are chosen first in each triangle, without loss by rotations.

```js
function check(x){if(!x)throw Error("failed")}
function* match(U){
 if(!U.length){yield [];return}
 const i=U[0];
 for(let j of U.slice(1))for(let p of match(U.filter(x=>x!==i&&x!==j)))
  yield [[i,j],...p];
}
function prediction(m,pairs){
 let pi=new Array(m),f=0;
 for(let [i,j] of pairs){
  if(i%2===j%2)return 0;
  let s=i%2?j:i,e=i%2?i:j; // 0-based even starts
  pi[s>>1]=((e>>1)+1)%m;if(s<e)f++;
 }
 let v=0,r=0;do{v++;r=pi[r]}while(r!==0&&v<=m);
 return v!==m?0:(f%2?2:1);
}
function H27(k,pairs){
 const n=3*k,N=1<<n,A=[];
 for(let i=0;i<n;i++){
  let b=Math.floor(i/3),a=i%3;
  A.push((1<<(3*b+(a+1)%3))|((N-1)^((1<<(3*(b+1)))-1)));
 }
 for(let [i,j] of pairs){i*=3;j*=3;A[i]^=1<<j;A[j]^=1<<i}
 let D=new Uint8Array(N*n);
 for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
 for(let mask=1;mask<N;mask++){
  for(let rem=mask;rem;){
   let b=rem&-rem,i=31-Math.clz32(b);rem^=b;
   let x=D[mask*n+i];if(x)for(let r=A[i]&~mask;r;){
    let bb=r&-r,k=(mask|bb)*n+31-Math.clz32(bb);
    D[k]=(D[k]+x)%27;r^=bb
   }
  }
 }
 let s=0;for(let i=0;i<n;i++)s+=D[(N-1)*n+i];return s%27;
}
let counts=[],r6=[];
for(let m=1;m<=6;m++){
 let c=[0,0,0];
 for(let p of match(Array.from({length:2*m},(_,i)=>i))){
  let r=prediction(m,p);c[r]++;
  if(m<=3){let val=H27(2*m,p);check(val%3===r);
   if(m===3)r6.push(val);
   check(val!==(3**(2*m)+2)%27&&val!==(3**(2*m)+4)%27);}
 }
 counts.push([m,...c]);
}
check(JSON.stringify(counts)===JSON.stringify([[1,0,0,1],[2,2,1,0],[3,13,1,1],[4,99,2,4],[5,921,12,12],[6,10275,68,52]]));
check(JSON.stringify(r6)===JSON.stringify([26,0,18,0,9,18,18,19,18,18,18,18,18,0,0]));
console.log("S182 checked");
```

## 7. Archive dictionary

S173's six syntheme/pentad geometry and projective outer-six action motivate separating the 15 possible pairings from a chosen cyclic seam: here sewing to a prescribed alternating gap matching selects just two of the 15 at six modules. Peer S5911's pentad observer similarly distinguishes actual pair identities; our selected two synthemes are not claimed invariant under its full action. S179's unique crossing rotation explains why the ordered gap receipt matters, though its ballot argument is different. S172's signed integral endpoint lattice supplies another setting where local parity survives global collapse: here the Eulerian ascent sign persists after the modular projection. S181's adaptive residue observer provides a possible way to query the seam efficiently. Next target: generalize beyond minimum pair covers (overlapping reversed edges) and to strong non-ordinal quotient contexts. No unrestricted Chan–Pak or Collatz proof.
