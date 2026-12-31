# All eight non-erasing worlds have exact linear tree languages

Source pass: [SI1 manuscript, pinned](https://github.com/sigilante/paper-combinators/blob/35127b3e007559bbe668df50e3c56a705ba4df8e/si1-nonerasing-bases/main.tex), [WeakBases](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/WeakBases.lean), [CubeInterior](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/CubeInterior.lean), [SI3Decidability](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/SI3Decidability.lean), and the source's [BConfluence.church_rosser/bconv_normal](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/BConfluence.lean). Actual source rules and relevant proofs read; this is a paper-level deduction, not a new Lean build. Credit [Fermat's concurrent linear-tree theorem](https://github.com/eliottcassidy2000/each-problem/commit/b2603788d73dc8e5d63a34adecb4f114daf516e8), which independently proves the B,I and B,C,I compiler and left-comb upper bound. We close the missing permutations and the I-free faces.

## The exact cube

Fix n distinct fresh atoms x1,...,xn. Ask for closed F over a basis such that F x1 ... xn reduces to a tree using each atom exactly once and NO combinator symbols. Use arbitrary full weak redex order. Let A_n=Catalan(n−1). For n>=3 the precise counts are:

| basis | linear output trees | number |
|---|---|---:|
| S | none | 0 |
| S,I | ordered left comb | 1 |
| S,B | ordered trees except the left comb | A_n−1 |
| S,C | left comb with orders 132,231 followed by 4,...,n | 2 |
| S,B,I | all ordered trees | A_n |
| S,C,I | left comb with orders 123,213,132,231 followed by 4,...,n | 4 |
| S,B,C | all labeled trees | n! A_n |
| S,B,C,I | all labeled trees | n! A_n |

At n=1 every I-present basis realizes x1, no I-free basis does. At n=2 every I-free basis in this C-cube realizes nothing. With I, the C-absent faces realize x1 x2 alone, the C-present faces also x2 x1. These statements extend from reduction to conversion to the specified tree by the source's confluence theorem: the specified variable-only tree is a normal form.

In particular, **SCI gives only FOUR of six orders of the first three marked children, forever**; later marks cannot move. The third child cannot become the head (orders 312 and 321 cannot occur). Having C and CI to implement two ordinary transpositions of the first three input positions does not make the resulting four-order set a group. To compose those actions at arbitrary slots requires the B-axis. This is an exact failure of a tempting ternary-tree symmetry, not a failure of non-erasure.

## Necessity

Use the source's variable-count monotonicity. A linear output means no marked occurrence can be duplicated anywhere along a successful trace: in every S-redex S x y z -> (x z)(y z), z is closed. If C is absent, every step therefore preserves the left-to-right atom order: S only repeats a mark-free term, B rebrackets, I removes its own operator. This gives all ordered upper bounds.

If B is absent, the source's thinness invariant generalizes verbatim: every right argument initially contains at most one mark, and every count-preserving S,C,I step retains it. Hence every final variable tree is a left comb.

We need the following stronger, directed invariant to determine the actual orders on this B-free face.

**Permanent decoration lemma.** A variable-headed application with a nonempty closed argument cannot occur at any step of a successful linear trace to a variable-only tree. In fact the variable-headed spine can never contract at any of its application nodes, and its closed argument remains nonempty and closed under internal steps. In an outer redex, the occurrence is contained in one of the substituted arguments: it cannot straddle that redex's fixed constant-headed left-spine skeleton (its own head is a variable). Every substitution argument is retained by every nonerasing rule, so the decorated occurrence persists through outer contractions as well. Consequently it cannot disappear into an output with no closed symbols.

In a successful B-free trace, every mark-containing right argument is in fact a bare variable. Initially this is true. For S, z is closed, and if y contains a mark then by induction it is a bare atom and the new right argument y z is a forbidden permanent decoration. Otherwise y z is closed; the other new right argument z is also closed. In C the arguments y,z merely exchange, and I retains its argument. Reductions inside a closed argument keep it closed; a bare variable cannot reduce. This proves the invariant by induction in arbitrary contexts, including closed-code subterms.

Thus every mark lies on the global left spine as a bare argument, or at its head. Every redex which can rearrange the ordering of marks lies on that spine, since all nontrivial right subtrees are closed. Before the variable head is exposed, a C-redex with closed x can swap two live marks only when they are the FIRST TWO pending marks; it can also exchange a mark with a closed operand, without changing the mark order. An S-redex cannot involve marks in a successful trace: z must be closed, y with a mark would create y z, and x a bare atom would create x z, both forbidden decorations. (All three arguments are right children of the redex's left spine.) An I-redex exposing a variable simply ends this head process. A C-redex exposing a variable must have all three x,y,z bare marks, otherwise its variable-headed result contains a closed argument. It exposes the first pending mark and swaps the NEXT TWO. Once a variable is head no further reordering redex can occur: remaining arguments are all bare marks in a successful trace, because any closed argument would be permanent. Thus for n>=3, before the final exposure only the first-two swap or identity is possible; after exposure there is optionally the second/third swap. The four indicated orders follow. Without I the final exposure must be C, so exactly the two with the second/third swap. The realizers for the four orders are respectively I, C I, C, C C. No B, no hidden closure assumption. The same proof with no C leaves identity alone.

For the I-free B faces, consider the LAST step to a variable-only tree. It cannot be S: the duplicated subtree would be either closed (leaving a combinator) or marked (duplicating a mark). A B or C redex result contains at least three nonempty atom-bearing argument trees. Thus n>=3 is necessary. If C is absent the last step must be B, which places an internal right child y z in the final output. Hence the left comb is impossible. The pure S case has no legal last step.

## Sufficiency and the literal parent+children operation

As in Fermat's proof, choose G_i=B^(i−1)B, Q_i=B^(i−1)C, with the convention B^kX = B(B(...X)). Induction gives
G_i F ... x_i x_(i+1) ... ->* F ... (x_i x_(i+1)) ...
and Q_i F swaps the i-th and (i+1)-th input. From I, successive G_i realize all ordered full binary trees. The Q_i generate every permutation of named input labels. Crucially, arbitrary-depth exchange costs B, as the no-B theorem shows. We do not claim shortest terms.

For the I-free B-only face, write any ordered non-left-comb output as its left spine, with a head leaf followed by right subtrees U1,...,Um. At least one U_p is an application V W. The closed term G_p by itself on fresh inputs produces a left spine where the p-th right argument is a pair: G_p f x1 ... x_p x_(p+1) ->* f x1 ... x_(p−1) (x_p x_(p+1)). Append the remaining right arguments as bare slots. Now expand the skeleton leaves using the graft compiler into the desired head/other subtrees and V,W. Thus every non-left comb is attainable WITHOUT I. On the I-free B,C face, the left comb seed is C (three slots, with a permutation corrected by Q_2); non-left-comb seeds work as before; Q_i give all label orders. This fills the remaining upper bounds exactly.

If the alternative Z-axis is T instead of C, the interior cube is NOT identical. In the B-free T face, successful T x y with x closed,y a mark would create y x (forbidden); x a mark,y closed may move closed code to the head without changing the marked order; with two marks T exposes the second and exchanges the first pair, permanently. Thus S,T alone give just order 2134... for n>=2, S,T,I give identity and that swap; n1 requires I. With B present the source's B,T expression for C supplies arbitrary-depth exchange; even without I, T is a two-slot seed and Q_1 T realizes the ordered pair. Therefore B,T with S gives all labeled binary trees already for n>=2. This is an exact reason to distinguish T and C until the B axis is present.

The ternary local rule is an actual parent with three marked children x,y,z and output ports x,z,y,z. The z-copy lineage splits into a binary pair; all other marked-variable ancestry is preserved. A linear target forces zero such live-atom splittings; S is redundant for ALL these linear output languages. Without that resource constraint S can generate unbounded duplication, and SI already gives M M ->+ M M, so non-erasure is NOT well-foundedness. This gives a direct structural interpretation of the abstract parent plus three children: on four independent atom marks (one parent and three children), the B,I face gives exactly five planar bracketings, C,I face only four permitted orders of the first three, and the full face gives 5·4!=120 trees. The Catalan five is an actual association count, not a claimed equivalence with Euclidean/hyperbolic tilings or the five Platonic solids.

Three prior archive joins: [exact ternary Pascal parent repair](https://github.com/eliottcassidy2000/math/commit/37682b096984cb5ac2fac26e4879e779abeb007f) distinguishes copying a report from recovering its named parent; [guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md) retains per-port address information beyond a scalar parity; [three-parent tensor rank and vortex](https://github.com/eliottcassidy2000/each-problem/commit/63242d7169fefb186cb9a977aa2b11ece500b868) distinguishes named parent arity from summed mass. Unlike the linear-tree language, actual Collatz inverse words additionally impose congruence, positivity and a physical height; the [same-address budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md) identifies this missing lift. Neither finite HNF decidability of pure S nor λI universality proves Collatz convergence, Chan–Pak or any arithmetic open problem.

## Independent replay

Constructed every ordered and permuted B,C shape through n=5 with and without I where available: 44 ordered constructions, 3627 permuted, 15 B-free face checks. Separate bounded exhaustive scan of all closed S,B,C,I programs of <=5 leaves against 1..5 marked inputs: 78,820 runs, 8,346 exact linear outputs, zero contradictory outputs, no bounded-fuel aborts. The proof, not this bank, establishes every n. Independent T-face scan: 19,365 runs, 1,072 linear outputs, no contradictory outputs or aborts.

```js

const ap=(x,y)=>[x,y],is=t=>Array.isArray(t);
const flat=t=>{let a=[];while(is(t)){a.unshift(t[1]);t=t[0]}return [t,a]};
function red(t){if(!is(t))return null;let [h,a]=flat(t),arity={I:1,S:3,B:3,C:3}[h];if(arity&&a.length>=arity){let [x,y,z]=a,v=h==="I"?x:h==="S"?ap(ap(x,z),ap(y,z)):h==="B"?ap(x,ap(y,z)):ap(ap(x,z),y);for(let j=arity;j<a.length;j++)v=ap(v,a[j]);return v}let x=red(t[0]);if(x!==null)return ap(x,t[1]);let y=red(t[1]);return y===null?null:ap(t[0],y)}
function nf(t){for(let i=0;i<300;i++){let u=red(t);if(u===null)return t;t=u}throw Error("fuel")}
const seq=(t,l)=>l.reduce(ap,t),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const lift=(op,i)=>{for(let j=1;j<i;j++)op=ap("B",op);return op};
const trees=[[],[0]];for(let n=2;n<=5;n++){trees[n]=[];for(let j=1;j<n;j++)for(let a of trees[j])for(let b of trees[n-j])trees[n].push(ap(a,b))}
function spine(t){let a=[];while(is(t)){a.unshift(t[1]);t=t[0]}return [t,a]}
function expand(F,L){while(true){let i=L.findIndex(is);if(i<0)return F;let t=L[i];F=ap(lift("B",i+1),F);L.splice(i,1,t[0],t[1])}}
function compiler(t,hasI,hasC){if(hasI)return expand("I",[t]);let [head,sh]=spine(t),j=sh.findIndex(is);if(j<0){if(!hasC||sh.length<2)return null;return ap(lift("C",2),"C")}let [l,r]=sh[j];return expand(lift("B",j+1),[head,...sh.slice(0,j),l,r,...sh.slice(j+1)])}
function* perm(a){if(!a.length){yield [];return}for(let i=0;i<a.length;i++)for(let v of perm(a.filter((_,j)=>i!==j)))yield [a[i],...v]}
function relabel(t,p){let j=0;function rec(x){return is(x)?ap(rec(x[0]),rec(x[1])):p[j++]}return rec(t)}
function preperm(F,p){let a=p.slice(),sw=[];while(true){let v=1;while(v<a.length&&a.indexOf(v)<a.indexOf(v+1))v++;if(v===a.length)break;sw.push(v);a=a.map(x=>x===v?v+1:x===v+1?v:x)}for(let v of sw.reverse())F=ap(lift("C",v),F);return F}
let constructors=0,perms=0,noB=0;for(let n=1;n<=5;n++){let input=Array.from({length:n},(_,i)=>i+1);for(let t of trees[n])for(let I of [false,true]){let F=compiler(t,I,true);if(F===null)continue;if(!eq(nf(seq(F,input)),relabel(t,input)))throw Error("shape");constructors++;for(let p of perm(input)){let G=preperm(F,p);if(!eq(nf(seq(G,input)),relabel(t,p)))throw Error("perm");perms++}}
let programs=n===1?["I"]:n===2?["I",ap("C","I")]:["I","C",ap("C","I"),ap("C","C")];let orders=n===1?[[1]]:n===2?[[1,2],[2,1]]:[[1,2,3],[1,3,2],[2,1,3],[2,3,1]].map(a=>a.concat(input.slice(3)));for(let i=0;i<programs.length;i++){if(!eq(nf(seq(programs[i],input)),orders[i].slice(1).reduce(ap,orders[i][0])))throw Error("C-face");noB++}}
console.log({constructors,perms,noB});
```

Independent scan (run separately):
```js

const ap=(x,y)=>[x,y],is=t=>Array.isArray(t);
const flat=t=>{let a=[];while(is(t)){a.unshift(t[1]);t=t[0]}return [t,a]};
function red(t){if(!is(t))return null;let [h,a]=flat(t),arity={I:1,S:3,B:3,C:3}[h];if(arity&&a.length>=arity){let [x,y,z]=a,v=h==="I"?x:h==="S"?ap(ap(x,z),ap(y,z)):h==="B"?ap(x,ap(y,z)):ap(ap(x,z),y);for(let j=arity;j<a.length;j++)v=ap(v,a[j]);return v}let x=red(t[0]);if(x!==null)return ap(x,t[1]);let y=red(t[1]);return y===null?null:ap(t[0],y)}
function nf(t){for(let i=0;i<300;i++){let u=red(t);if(u===null)return t;t=u}throw Error("fuel")}
const seq=(t,l)=>l.reduce(ap,t),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const lift=(op,i)=>{for(let j=1;j<i;j++)op=ap("B",op);return op};
const trees=[[],[0]];for(let n=2;n<=5;n++){trees[n]=[];for(let j=1;j<n;j++)for(let a of trees[j])for(let b of trees[n-j])trees[n].push(ap(a,b))}
function spine(t){let a=[];while(is(t)){a.unshift(t[1]);t=t[0]}return [t,a]}
function expand(F,L){while(true){let i=L.findIndex(is);if(i<0)return F;let t=L[i];F=ap(lift("B",i+1),F);L.splice(i,1,t[0],t[1])}}
function compiler(t,hasI,hasC){if(hasI)return expand("I",[t]);let [head,sh]=spine(t),j=sh.findIndex(is);if(j<0){if(!hasC||sh.length<2)return null;return ap(lift("C",2),"C")}let [l,r]=sh[j];return expand(lift("B",j+1),[head,...sh.slice(0,j),l,r,...sh.slice(j+1)])}
function* perm(a){if(!a.length){yield [];return}for(let i=0;i<a.length;i++)for(let v of perm(a.filter((_,j)=>i!==j)))yield [a[i],...v]}
function relabel(t,p){let j=0;function rec(x){return is(x)?ap(rec(x[0]),rec(x[1])):p[j++]}return rec(t)}
function preperm(F,p){let a=p.slice(),sw=[];while(true){let v=1;while(v<a.length&&a.indexOf(v)<a.indexOf(v+1))v++;if(v===a.length)break;sw.push(v);a=a.map(x=>x===v?v+1:x===v+1?v:x)}for(let v of sw.reverse())F=ap(lift("C",v),F);return F}

function size(t){return is(t)?size(t[0])+size(t[1]):1}
function bounded(t){for(let i=0;i<55;i++){if(size(t)>250)return null;let q=red(t);if(q===null)return t;t=q}return null}
function leaves(t){return is(t)?leaves(t[0]).concat(leaves(t[1])):[t]}
function leftcomb(t){return !is(t)||(!is(t[1])&&leftcomb(t[0]))}
function expect(t,bs,n){let I=bs.includes("I"),B=bs.includes("B"),C=bs.includes("C"),p=leaves(t).join(","),ord=Array.from({length:n},(_,i)=>i+1).join(",");if(!I&&n<3)return false;
 if(!B&&!C)return I&&p===ord&&leftcomb(t);
 if(B&&!C)return p===ord&&(I||!leftcomb(t));
 if(!B&&C){if(!leftcomb(t))return false;let tail=Array.from({length:Math.max(0,n-3)},(_,i)=>i+4);
 if(n===1)return I&&p==="1";if(n===2)return I&&(p==="1,2"||p==="2,1");
 let good=(I?[[1,2,3],[1,3,2],[2,1,3],[2,3,1]]:[[1,3,2],[2,3,1]]).map(a=>a.concat(tail).join(","));return good.includes(p)}
 return true}
let Ts=[[],["S","B","C","I"]];for(let k=2;k<=5;k++){Ts[k]=[];for(let i=1;i<k;i++)for(let a of Ts[i])for(let b of Ts[k-i])Ts[k].push(ap(a,b))}
let attempts=0,hits=0,aborted=0;for(let k=1;k<=5;k++)for(let F of Ts[k])for(let n=1;n<=5;n++){let xs=Array.from({length:n},(_,i)=>i+1),u=bounded(seq(F,xs));attempts++;if(u===null){aborted++;continue}let L=leaves(u);if(L.length===n&&L.every(x=>typeof x==="number")&&new Set(L).size===n){hits++;if(!expect(u,leaves(F),n))throw Error("unexpected "+JSON.stringify({F,n,u}))}}
console.log({attempts,hits,aborted});
```


## Exact weighted ternary addresses before B

After independent derivation of the cube table, [Ramanujan's concurrent classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798744814127969) confirms all eight counts. The T-for-C distinction above is an extra refinement. A second result extends [Heraclitus's literal SCI tree](https://app.slack.com/archives/C0CR5PHT4LR/p1798744770307469), which is an infinite address tree even in the absence of B. His actual sections are essential here, rather than an analogy to the Collatz tree.

Write T=C I, U_0=I, U_(j+1)=S U_j I. Set E_1(x)=T x and E_j(x)=S U_(j−2)(T x) for j>=2. Let P(x)=x I. Root is I. All codes are normal forms; the images of the sections are disjoint and distinguishable by their head and their first argument; none contains the root. Confluence ensures their distinct normal forms cannot be identified by conversion.

There is a sharp literal resource law for these specific codes: each E_j adds **2j combinator leaves**, and deterministic left-spine head reduction of P(E_j(x)) takes **3j contractions**, with x a code (or with x a named inert atom). Indeed U_j has 2j+1 leaves, and reducing U_j I to I costs 3j+1 steps. The induction uses S U_j I I -> (U_j I)(I I), followed by reduction of U_j I and two I contractions. Also (T x) I -> I I x -> I x -> x has three contractions. Thus for j>=2 the S contraction costs one, U_(j−2) I costs 3(j−2)+1, its resulting I consumes its argument in one step, and T x I costs three. The first branch is just the last three contractions. All are literal head reductions, not minimal arbitrary-reduction claims.

For a word (j_1,...,j_h) let m=sum j_i. Its code has exactly 1+2m leaves; applying h copies of I head-reduces to I in exactly 3m contractions (the spine strategy preserves the pending copies of I). The full three-branch subtree j∈{1,2,3} has exactly 3^h depth-h nodes, and its refined size distribution is [z^m](z+z²+z³)^h. Across all depths its size coefficients are tribonacci: generating function 1/(1−z−z²−z³). The countably branching extension has exactly binom(m−1,h−1) nodes at fixed h,m>0, and exactly 2^(m−1) at cost 3m across all depths. These are bijections with ordinary compositions of m, not an estimate. This supplies a finite noncongruential observer: count the cost and parse the successive syntactic sections (their labels are recoverable on the normal-form code), distinguishing every marked address within a finite weight budget. Merely counting the total cost does NOT distinguish addresses with the same sum. It also explains why the bounded tree is well-founded under P, even though SCI itself has nonterminating terms. For Collatz the missing obligation is admission of every physical integer to such a decreasing code, not the existence of a tree nor arithmetic growth of the code.

Independent exact replay enumerated all 1,024 countable-section codes of m<=10; checked distinctness, exact size, and 3m deterministic head steps. Counts at m=0,...,10 were 1,1,2,4,...,512.

```js
const ap=(x,y)=>[x,y], flat=t=>{let a=[];while(Array.isArray(t)){a.unshift(t[1]);t=t[0]}return [t,a]};
function head(t){let [c,a]=flat(t),k={S:3,C:3,I:1}[c];if(!k||a.length<k)return null;let [x,y,z]=a,v=c==="I"?x:c==="S"?ap(ap(x,z),ap(y,z)):ap(ap(x,z),y);return a.slice(k).reduce(ap,v)}
const T=ap("C","I"),U=["I"];for(let n=1;n<=10;n++)U.push(ap(ap("S",U[n-1]),"I"));
const E=(j,x)=>j===1?ap(T,x):ap(ap("S",U[j-2]),ap(T,x));
const size=t=>Array.isArray(t)?size(t[0])+size(t[1]):1;
let nodes=new Set,counts={};
function go(t,word,m){let w=t;for(let _ of word)w=ap(w,"I");let k=0;
while(true){let u=head(w);if(u===null)break;w=u;k++;if(k>3*m+1)throw Error("long")}
if(w!=="I"||k!==3*m||size(t)!==1+2*m)throw Error("wrong tariff");
let key=JSON.stringify(t);if(nodes.has(key))throw Error("collision");nodes.add(key);counts[m]=(counts[m]||0)+1;
for(let j=1;j<=10-m;j++)go(E(j,t),[j,...word],m+j)}
go("I",[],0);console.log(nodes.size,counts);
```

This compares exactly with the archived [Berggren parent recovery](https://github.com/eliottcassidy2000/math/commit/223839dcf49756d74bf140ca205b46d7706a6f03), [two-width Zeckendorf carry aliases](https://github.com/eliottcassidy2000/math/commit/291e8ab4b5aefe516f586cdb951eac918d841245) and [Pollock's all-child obligation](https://github.com/eliottcassidy2000/math/commit/404b3a4426dddc337cdc3eb8cb30943a47fe0af5): in the present setting parent recovery is exact, total size has collisions, and all child codes have an explicit decreasing rank. Neither the all-child property on an admitted subtree nor the cost count implies all physical Collatz starts are admitted.
