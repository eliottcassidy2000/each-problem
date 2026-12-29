# S259 / transfer 629: exact marked inflation growth base is a matching number
2026-12-29, chronological index 5276, Session229 ([source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session229_combined_constructions_20261109/recursive_complete/PROOF.md)). The source gives a general cycle-certified target compiler with logarithmic order bounds, using the inherited positive path-cover substitution kernel. Here we sharpen the one-moving-block sector to an exact base, with a literal cut/packing certificate. No universal Chan–Pak result follows.

Let R be any nonempty tournament and v a marked vertex. Write O=N^+(v), I=N^-(v). Build the bipartite graph on O,I with an edge o--i exactly when o->i in R. Let mu be its maximum matching size. Inflate v by a tournament A and all other quotient vertices by singletons. Let F_A(r) count ordered r-tuples of nonempty vertex-disjoint paths covering A.

**Theorem.** There are nonnegative integers c_r depending only on (R,v) such that
```
H(R[v<-A])=sum_{r=1}^{mu+1} c_r F_A(r),  c_(mu+1)>0.
```
Equivalently, the exact largest number of block runs in a physical Hamilton path (provided |A|>=mu+1) is mu+1. The same number equals one plus the maximum number of directed triangles through v with their other vertices disjoint, and one plus the minimum number of other vertices whose removal hits every directed cycle through v. These are exact local packing/cover reads, not global vertex-connectivity.

**Proof.** The quotient walk word of a Hamilton path has each singleton exactly once and visits v once per maximal A-run. Such a word contains between any two consecutive v's a directed path in R-v starting in O and ending in I. At some adjacent transition it goes O->I, since these shores partition R-v. All r-1 intervening words use pairwise disjoint singleton sites, so their chosen transitions form a matching. Thus r<=mu+1.

Conversely choose a maximum matching o_j->i_j, j=1..mu. The quotient word
v,o_1,i_1,v,o_2,i_2,v,...,o_mu,i_mu,v
is legal and visits v exactly mu+1 times. Insert each still unused singleton one at a time: it can prepend if it beats the first label, append if the last label beats it, and otherwise the comparison sequence crosses from a label beating it to a label it beats, so it inserts in that gap. This argument applies even with repeated v labels and never creates a new v. Hence the word extends to use every singleton while preserving its r visits. For mu=0 the initial word is just v and the same insertion proof applies. Let c_r count all complete legal quotient words with r occurrences of v and no adjacent repetitions. Every word can be decorated independently by exactly F_A(r) ordered nonempty paths filling A, and the word is recovered by compressing the resulting A-runs. This proves the identity, positivity and sharp support (ordered path covers exist for all r<=|A| by cutting a Hamilton path).

Every matched edge gives a triangle v->o->i->v, so the matching is exactly the maximum packing of otherwise disjoint triangles through v. Every cycle through v has an O->I transition; a vertex cover of the bipartite graph hits all cycles, while any vertex set hitting all cycles hits all those triangles, hence is a vertex cover. Konig's theorem gives equality of min hit size with mu. This also proves that deleting t singleton sites reduces the growth base by at most t and cannot increase it; deleting a minimum vertex cover brings it to 1.

## Exact asymptotic and target cap
Take A=TT_m. Then F_A(r)=r! S(m,r), the number of onto functions of the m named ordered sites into r path slots. Consequently
```
H_m = sum_{j=1}^d b_j j^m,  d=mu+1,
b_j = sum_{r=j}^d (-1)^(r-j) binom(r,j)c_r,
H_m/d^m -> c_d>0.
```
For d=1 the scalar is constant; for d>=2 the error is O_R((d-1)^m). This is a literal integer growth base, rather than a fit to early Hamilton counts. For *arbitrary* A of order m, putting any ordered partition into r nonempty sets into a Hamilton path within each set proves F_A(r)>=r!S(m,r). Hence TT_m minimizes H in this single-block inflation chart, with no assumption of strong A. For m>=ceil(d log(2d)), the union bound over absent labels gives d! S(m,d)>=d^m-d(d-1)^m>=d^m/2. Thus H<=X forces m<=log_d(2X/c_d) in that regime. The fixed template compiler can use this exact marked order cap in place of a balanced whole-quotient bound, and mark local deletion damage by the same matching.

For any strong R, mu>=1: if there were no O->I edge, a cycle through v could not exist. Any base d>=2 is physically attained: take R the cyclic interval tournament of order 2d-1, v=0, O={1,...,d-1}, I={d,...,2d-2}, and pair o=i-(d-1); every matched edge has forward distance d-1. Thus all integral growth bases appear while the finite quotient order is exactly the minimum 2d-1 required for d-1 disjoint pairs. This is a 3->5 threshold in literal matching capacity (base 2 at order 3, base 3 at order 5), not a proof of Fermat, Pollock or Chan–Pak.

## Literal replay
Enumerate every labeled quotient through order five, every v; enumerate legal words by inserting v into selected slots of a permutation of the other vertices. Independent bipartite matching recursion gives the largest r. Then directly inflate with TT_1,TT_2,TT_3 and count Hamilton paths via subset DP. 5,405 marked quotient checks and 16,215 literal Hamilton checks, zero failures.
```js
function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function coeff(A,v){let n=A.length,other=Array.from({length:n},(_,i)=>i).filter(i=>i!==v),C=Array(n+1).fill(0);for(let p of perm(other))for(let s=1;s<1<<n;s++){let W=[],r=0;for(let i=0;i<n;i++){if(s>>i&1){W.push(v);r++}if(i<n-1)W.push(p[i])}if(W.every((a,i)=>!i||(A[W[i-1]]>>a&1)))C[r]++}return C}
function match(A,v){let n=A.length,O=[],I=[];for(let i=0;i<n;i++)if(i!==v)((A[v]>>i&1)?O:I).push(i);let best=0;function go(i,s,r){if(i===O.length){best=Math.max(best,r);return}go(i+1,s,r);for(let j=0;j<I.length;j++)if(!(s>>j&1)&&(A[O[i]]>>I[j]&1))go(i+1,s|1<<j,r+1)}go(0,0,0);return best}
function inflate(A,v,m){let n=A.length,R=Array.from({length:n},(_,i)=>Array(i===v?m:1).fill(i)).flat(),B=Array(R.length).fill(0);for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)if(R[i]===R[j]||A[R[i]]>>R[j]&1)B[i]|=1<<j;else B[j]|=1<<i;return B}
function H(A){let n=A.length,N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0));for(let j=0;j<n;j++)D[1<<j][j]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(D[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&(A[i]>>j&1))D[s|1<<j][j]+=D[s][i];return D[N-1].reduce((a,b)=>a+b,0)}
function onto(m,r){let z=0;for(let s=0;s<1<<r;s++){let k=s.toString(2).replace(/0/g,"").length;z+=(-1)**(r-k)*k**m}return z}
let ntest=0,hcheck=0;for(let n=1;n<=5;n++){let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);for(let mask=0;mask<1<<e.length;mask++){let A=Array(n).fill(0);for(let i=0;i<e.length;i++){let [a,b]=e[i];if(mask>>i&1)A[a]|=1<<b;else A[b]|=1<<a}for(let v=0;v<n;v++){let C=coeff(A,v),r=0;for(let i=1;i<C.length;i++)if(C[i])r=i;if(r!==match(A,v)+1)throw Error("matching");ntest++;for(let m=1;m<=3;m++){let z=0;for(let i=1;i<C.length;i++)z+=C[i]*onto(m,i);if(z!==H(inflate(A,v,m)))throw Error("H");hcheck++}}}}return {ntest,hcheck}
```

Three archive lenses: [S229 cycle-certified recursive compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session229_combined_constructions_20261109/recursive_complete/PROOF.md); [disjoint triangle support completion](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2); [star-group cut space](https://github.com/eliottcassidy2000/math/commit/6b6c7e43cee4043169624bd9fd5257d06c31839c). The peer's [Ferrers repair](https://github.com/eliottcassidy2000/proven-conjectures/commit/e97cdcb56eefb0996139a1fc7b6b78964cbd81ea) keeps a named endpoint budget, while this one-moving-block growth rate keeps a named matching and exact feedback cover. The unrestricted several-moving-block spectrum remains open.
