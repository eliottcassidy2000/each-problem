# The conservation cube has an exact linear tree stratum

Source pass: [paper-combinators](https://github.com/sigilante/paper-combinators), [lean-ski conservation cube](https://github.com/sigilante/lean-ski#the-3-axis-conservation-law-cube-non-erasing-weak-bases), actual `Ski/WeakBases.lean` (BStep, varCount_mono, Law 2–5) and `Ski/CubeInterior.lean` (iterSI_steps_fib, M2/M3, positive arithmetic). This is an independent mathematical consequence of the stated rewrite rules, not a fresh Lean verification of the repository's wider computational claims.

## Exact linear tree theorem

Let (x_1,\dots,x_n) be distinct inert free atoms, n≥1. A linear tree output is a full binary application tree whose leaves are exactly these atoms, each once. For a closed combinator F, ask whether F x1 ... xn reduces (arbitrary redex order) to a specified output tree. Then:

* With {I,B} (and freely adding S,W), outputs are **exactly** the ordered binary trees on x1,...,xn: Catalan(n−1) possibilities.
* With {I,B,C} (and freely adding S,W,T), outputs are **all** named binary trees: n! Catalan(n−1).
* With any subset of {S,I,C,W,T}, every such output has the left-comb shape. No nontrivial right branch of marked atoms can be created. This is an upper bound on its attainable permutations, not an assertion that all n! are attainable in this smaller basis.
* Without I, the singleton x1 cannot be returned even with the other nonerasing combinators in WeakBases (its application-preservation law). With no K, no free atom can be erased. Thus the three axes have distinct precise roles already on the linear stratum. S is essential in nonlinear/multiplicity questions, but *not* for the full linear stratum.

**Conservation proof.** For any reduction trace from F x1 ... xn to a linear output, free-atom multiplicity is coordinatewise nondecreasing under S,B,C,W,T,I. Therefore each marked atom has multiplicity one all along the trace. In particular each S z or W y duplicand is entirely mark-free. Read the word of marked leaves in planar left-to-right order, ignoring constants. Under S: x y z becomes x z y z but z has no marks; under W the same condition holds, and B,I preserve the word. Thus without exchange (C,T), the original order is invariant. For the B-free case, every application's right child initially has at most one marked atom. At each redex x,y,z used as arguments are themselves right children, so each has at most one mark. In S the duplicated z has zero marks; the new right branch y z retains at most one. C swaps two right children, W duplicates a mark-free one, T exchanges two children with at most one each, I removes a node. The property is inherited by arbitrary enclosing contexts because all mark counts are preserved locally. Consequently a final binary tree cannot have any right child with two leaves; induction gives exactly the left-comb shape. These arguments are about literal linear reductions, not arbitrary nonlinear intermediate observers; the source's Church–Rosser argument can transfer to conversion when the chosen output is a normal form and the corresponding rewrite system is confluent.

**Constructive sufficiency and sharp lift.** Define graft combinators G_1=B, G_(i+1)=B G_i; swap combinators Q_1=C, Q_(i+1)=B Q_i. Inducting with B f g x→f(g x) proves
G_i F x1 ... x_(n+1) →* F x1 ... x_(i−1) (x_i x_(i+1)) x_(i+2) ... x_(n+1),
Q_i F x1 ... xn →* F x1 ... x_(i−1) x_(i+1) x_i x_(i+2) ... xn.
The trailing arguments merely extend the context. Start F=I with one marked slot, graft any named leaf into a pair, one at a time. Every ordered full binary tree is obtained by such a sequence (reverse deletion of a cherry). The construction uses I and B only, at most n(n−1)/2 B leaves since the i-th graft has i B leaves and i≤current arity. Adjacent swaps of inputs generate every permutation, using at most n(n−1)/2 swaps, each of cost ≤n−1 leaves. So the entire linear tree compiler has a polynomial symbol bound (O(n³)); no assertion this is minimal. This is a literal higher-order generating principle for trees, not a coincidence of counts.

The distinction at four marked inputs is exact: 5 shapes, 24 leaf orders, 120 named outputs. The five ordered forms are obtained by I, B, B B, B B B, and B (B B) B (applications associate left). It is a Catalan bracket count, not a proof of a 3→5 Moore or Platonic identification, not triangular-factorial uniqueness. In the ternary S-redex, a parent receives x,y,z and duplicates z into both branches; a linear outcome forbids duplicating any live address. Copying a closed control differs from copying a physical integer. The 3-axis cube is a hierarchy of permitted operations, not eight independent numerical sequences.

## Independent finite replay

Ordered graft compiler: every shape for n=1..9 (2056 tests); per-arity counts 1,1,2,5,14,42,132,429,1430. Full BCI independent bracket-abstraction compiler: n=1..6 all ordered and permuted shapes (32055 tests); counts 1,2,12,120,1680,30240. Compile a variable x by I; for application u v containing x exactly once use B u ([x]v) if x is in v, or C ([x]u) v when x is in u. Repeatedly abstract the input atoms in reverse binding order. Normalize and compare the literal tree. This independent method sometimes uses C even on an ordered target, hence the separate graft proof is essential.

```js
const A=(f,x)=>[f,x], app=(...z)=>z.reduce(A), eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const has=(t,x)=>Array.isArray(t)?has(t[0],x)||has(t[1],x):t===x;
function abs(t,x){
 if(t===x)return "I";
 if(!Array.isArray(t))throw Error("missing atom");
 let [u,v]=t, L=has(u,x),R=has(v,x);
 if(L===R)throw Error("not linear");
 return R?app("B",u,abs(v,x)):app("C",abs(u,x),v);
}
function compile(t,n){for(let i=n-1;i>=0;i--)t=abs(t,i);return t}
function step(t){if(!Array.isArray(t))return null;
 let h=t,args=[];while(Array.isArray(h)){args.unshift(h[1]);h=h[0]}
 let ar={I:1,B:3,C:3}[h];
 if(ar&&args.length>=ar){let [x,y,z]=args;let r=h==="I"?x:h==="B"?app(x,app(y,z)):app(x,z,y);return args.slice(ar).reduce(A,r)}
 let l=step(t[0]);if(l!==null)return A(l,t[1]);let r=step(t[1]);return r===null?null:A(t[0],r)
}
function norm(t){let i=0;for(;;){let s=step(t);if(s===null)return [t,i];if(++i>100000)throw Error("fuel");t=s}}
function* shapes(a){if(a.length===1){yield a[0];return}for(let k=1;k<a.length;k++)for(let u of shapes(a.slice(0,k)))for(let v of shapes(a.slice(k)))yield A(u,v)}
function* perms(a){if(!a.length){yield [];return}for(let i=0;i<a.length;i++)for(let t of perms(a.filter((_,j)=>i!==j)))yield [a[i],...t]}
function count(t,x){return Array.isArray(t)?count(t[0],x)+count(t[1],x):+(t===x)}
let checks=0,rows=[];
for(let n=1;n<=6;n++){let xs=Array.from({length:n},(_,i)=>i), m=0,ordered=0,maxSteps=0;
 for(let p of perms(xs))for(let t of shapes(p)){let f=compile(t,n),[s,k]=norm(app(f,...xs));if(!eq(s,t))throw Error("bad output");
 if(eq(p,xs)){ordered++}maxSteps=Math.max(maxSteps,k);m++;checks++}
 rows.push([n,ordered,m,maxSteps])
}
console.log(rows,checks);
```
Additional ordered graft check (same helpers):
```js
function lift(g,i){for(let j=1;j<i;j++)g=app("B",g);return g}
function graft(t){let f="I",pos=1;function walk(s){if(!Array.isArray(s)){pos++;return}f=app(lift("B",pos),f);walk(s[0]);walk(s[1]);}walk(t);return f}
let countAll=0, rows=[];
for(let n=1;n<=9;n++){let xs=Array.from({length:n},(_,i)=>i),k=0,max=0;
for(let t of shapes(xs)){let f=graft(t),[r,s]=norm(app(f,...xs));if(!eq(r,t)||count(f,"C"))throw Error("graft");k++;max=Math.max(max,s)}
rows.push([n,k,max]);countAll+=k}
console.log(rows,countAll)
```

## Transfers and limits

Littlewood's [successor-division normal forms](https://github.com/eliottcassidy2000/proven-conjectures/commit/422b72847c274640a8d0db5e222f1101a49b2dfe): these give unique shortest affine words with d-bonacci shell growth. Our graft normal form is instead a **compiler**, not unique shortest closed combinator expression. It shows why the linear slice has no need of contraction. To apply to physical Collatz or Chan–Pak, one needs an actual domain-preserving correspondence that respects the marked path, not simply identical tree shapes. E.g. ordinary Collatz must have a global well-founded order on all integer starts, not just a rooted symbolic subgraph; M M loops already in S,I, so nonerasure by itself gives no termination.

Three fresh archive lenses: [Hofstadter rebound transfer](https://github.com/eliottcassidy2000/math/commit/c42f9a9f1a25780eca1bfa9d522cfe1c3b6cf6a4) retains the receiving address, and a rebounding successor moves the witness; [Zeckendorf two-width carry aliases](https://github.com/eliottcassidy2000/math/commit/291e8ab4b5aefe516f586cdb951eac918d841245) show finite dyadic summaries lose physical carries; [hereditary ternary guard balance](https://github.com/eliottcassidy2000/math/commit/372b5e2302452fd86cab0cd68c2914bd5361da43) depends on the induced 3-divisible cycles, not just global count. Each distinguishes a named branch from an aggregate. A possible next bridge is an exact decorated graft calculus with a partial domain predicate at each inverse Collatz step: identify which identities remain valid on common legal domains, and whether a bounded local guard detects the legal compositions. No unrestricted Collatz or Chan–Pak theorem is claimed here.
