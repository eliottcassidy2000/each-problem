# The clone growth base is one plus a local triangle-link matching number

Transfer 1018: actual [S81 lex-product code and broadcast](https://github.com/eliottcassidy2000/math/commit/2b50eaca19ddb36afd2e4b6ec8e313125bd619e2). AI-assisted proof, exact finite replay. The source's tentative traversal-by-module proof fails because a Hamilton path can revisit a module. The following gives its sharp equality condition and an additional all-order growth invariant.

## 1. Exact lexicographic product equality
Let T be the outer tournament and replace each vertex v by a nonempty tournament F_v, with uniform intermodule arcs dictated by T. Hamilton paths visiting every module in one contiguous block contribute exactly H(T) prod_v H(F_v). Equality holds iff every vertex in a nonsingleton strong component of T has a singleton fiber.

For necessity, suppose a vertex v in a nonsingleton strong component has at least two fiber vertices. A strongly connected tournament vertex lies in a cyclic triangle: its in- and outshores are nonempty, and a cross arc from the outshore to the inshore is necessary for strong connectivity. Pick such v→a→b→v and two distinct fiber points at v. The four-vertex path traversing v,a,b,v in the blow-up is legal. Any directed path in a tournament extends by inserting the remaining vertices while preserving its order: an exterior point can prepend if it beats the first, append if it is beaten by the last, and otherwise its contacts along the path have a forward-to-backward transition enabling insertion. Thus there is a Hamilton path with a separated visit to v, proving strict inequality. Conversely a separated revisit to v projects to a directed closed walk containing v in the outer graph (consecutive equal labels contracted). No singleton SCC can be revisited after leaving; a singleton fiber cannot be revisited by definition. This proves sufficiency. For a homogeneous fiber of size≥2 the equality holds exactly when the outer tournament is transitive. This resolves the "2 lex 3 but not 3 lex 2" source confusion.

## 2. One expanded module: literal gap evaluator
Fix outer v and leave all other fibers singleton. Let A_r(T,v) count words of length n−1+r containing v exactly r times, every other label once, with all successive labels distinct and arrows compatible with T. These are maximal-run skeletons. Let P_r(F) count *ordered* covers of the fiber by r nonempty directed paths (paths labeled and ordered, all vertices used exactly once). Then
H(T[v←F])=sum_{r≥1} A_r(T,v) P_r(F).
Unique maximal runs prove this immediately, without assuming visits are contiguous.

The coefficients admit an exact evaluator from an ordered permutation Q of the n−1 external vertices. At each consecutive gap (including the two exterior gaps), test whether the direct gap is legal (always at an exterior gap), and whether insertion of v is legal (the two incident arrows, or the single exterior arrow). If neither is legal, reject Q. If only insertion is legal the slot is compulsory; if both are legal it is optional. For c compulsory and o optional slots, the contribution to A_r is binom(o,r−c). This counts every actual return register once and retains the physical marks rather than merely H(T).

## 3. The new growth-base theorem
Let O=N⁺(v), I=N⁻(v), and let B_v be the bipartite graph between O and I with edge o−i iff o→i (the cyclic-triangle link of v). Let ν=maximum matching size of B_v. Then
A_r>0 exactly for 1≤r≤ν+1.
In particular, if F is the transitive tournament on m clone vertices, the actual exponential growth base of H(T[v←F]) as m→∞ is R=ν+1, not the local triangle count or the outer Hamilton count.

Proof of the support theorem: between successive occurrences of v in an outer word there is a nonempty directed segment starting in O and ending in I. Hence it contains an O→I arc; choosing one from each such segment gives r−1 edges with pairwise disjoint endpoints, a matching. Conversely take any matching of size r−1 and concatenate v_1→o_1→i_1→v_2→...→o_(r−1)→i_(r−1)→v_r in a blow-up by exactly r fiber vertices. The path-extension lemma above inserts all other vertices; all fiber vertices are already used, and none of the original separated visits can merge because the matched points retain their order. Compressing gives an A_r word. This also proves the no-gaps assertion by selecting submatchings; for r=1 use an outer Hamilton path.

On a transitive fiber, each nonempty subset has a unique directed path. Thus P_r(F_m)=r! S(m,r), with S the Stirling subset partition number. The exact clone polynomial is
```
H_m = sum_{r=1}^R A_r r! S(m,r)
    = sum_{j=1}^R [sum_{r=j}^R (-1)^(r-j) binom(r,j) A_r] j^m.
```
The leading coefficient A_R is positive, so H_m=A_R R^m+O((R−1)^m) for R≥2; for R=1 it is constant H(T). This also gives the exact recurrence and its triangular coefficient decoder from the first R positive m values. The gap bound H(T[v←F])≥H(T)H(F)+(m−1)H(F)A_2 for m≥2 in a cyclic SCC follows by splitting each fiber Hamilton path at one of its m−1 internal positions to form a distinct ordered two-cover; no reversal coercion is used.

## 4. Equal scalar reads, different all-height bases
At outer order 6 use arc mask indexing lexicographic pairs i<j, 1 means i→j, 0 means j→i. Marks v=0; the two boards at masks 214 and 270 are both strong, both H=23, both d_v=3 and t_v=3 cyclic triangles through v. Yet their B_v matching numbers are 2 and 1. Their exact skeleton vectors (A_1,A_2,A_3) are (23,21,4) and (23,14,0). Consequently
H_m(first)=4·3^m+9·2^m−7,
H_m(second)=14·2^m−5.
The two boards agree at m=1 and their clone-growth ratio diverges exponentially. Direct Hamilton subset DP values m1..5 are (23,65,173,461,1253) and (23,51,107,219,443). This is a marked local-link collision even after fixing the outer Hamilton count and triangle incidence. It does not claim matching full score vectors or global isomorphism.

## Replay
All 33,866 labeled outer boards n2..6, v=0 (symmetry gives all fixed named v), verify that the gap polynomial's nonzero support is exactly the matching size plus 1. Histograms of ν:
[[2,{"0":2}],[3,{"0":6,"1":2}],[4,{"0":28,"1":36}],[5,{"0":216,"1":640,"2":168}],[6,{"0":3008,"1":15040,"2":14720}]].
Independent direct DP verifies the two marked clone sequences as above. 
```js
function perms(a){return a.length?a.flatMap((v,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(p=>[v,...p])):[[]]}
function choose(n,k){if(k<0||k>n)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z}
function coeff(A,P){let n=A.length,C=Array(n+1).fill(0);
 for(let Q of P){let c=0,o=0,ok=true;
  for(let i=0;i<=Q.length;i++){
   let l=i===0?null:Q[i-1],r=i===Q.length?null:Q[i];
   let plain=l===null||r===null||A[l][r],ins=(l===null||A[l][0])&&(r===null||A[0][r]);
   if(!plain&&!ins){ok=false;break}if(ins){if(plain)o++;else c++}
  }
  if(ok)for(let j=0;j<=o;j++)C[c+j]+=choose(o,j);
 }
 C[0]=0;while(C.length>1&&!C.at(-1))C.pop();return C;
}
function match(A){let O=[],I=[],n=A.length;for(let i=1;i<n;i++)(A[0][i]?O:I).push(i);
 let used=0,best=0;
 function rec(j,k){if(j===O.length){best=Math.max(best,k);return}rec(j+1,k);
  for(let h=0;h<I.length;h++)if(!(used>>h&1)&&A[O[j]][I[h]]){used|=1<<h;rec(j+1,k+1);used^=1<<h}}
 rec(0,0);return best;
}
function board(n,b){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[b>>k&1?i:j][b>>k&1?j:i]=1;k++}return A}
for(let n=2;n<=6;n++){
 let P=perms(Array.from({length:n-1},(_,i)=>i+1)),hist={};
 for(let b=0;b<1<<(n*(n-1)/2);b++){let A=board(n,b),c=coeff(A,P),mu=match(A);
  if(c.length!==mu+2||c.slice(1).some(x=>x===0))throw Error("support");
  hist[mu]=(hist[mu]||0)+1}
 console.log(n,hist);
}
for(let b of [214,270])console.log(b,coeff(board(6,b),perms([1,2,3,4,5])));
```
This is the marked module counterpart to the peer's ordered path-forest compiler and exact [clone-wall extension obstruction](https://github.com/eliottcassidy2000/each-problem/commit/9f2a44e524cee96f8ed137b006f852b2fa773c4f), the [rooted repair interval principle](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a), and the [spine-conditioned weighted-word observer](https://github.com/eliottcassidy2000/each-problem/commit/bdd31171b0d660094ae60b64cd27afe0351fb47f). Here a matching number identifies the exact exponential base and demonstrates why using only triangle counts can lose an entire growth mode. No general Chan–Pak realization follows.
