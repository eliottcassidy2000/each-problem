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

## Follow-up: the physical odd-inverse guard is not a last-use band

In response to the decorated-graft question, compare Cauchy's [exact named guard depth](https://github.com/eliottcassidy2000/each-problem/commit/298f3d3f197177179083274d94495cdcab048563) and Euler's [persistent-probe Tamari quotient](https://github.com/eliottcassidy2000/each-problem/commit/ef27728762c22f580def7da2011060cdf8e7e658). Both retain names; neither asserts that a symbolic equality identifies two physical inverse words.

For positive odd y, let F_k(y)=(2^k y−1)/3 (k≥1), enabled exactly when the numerator is divisible by 3. In chronological order the word w has record (n,E,A), where n is its length, E is the sum of its exponents and its map is (2^E y−A)/3^n. Begin at (0,0,0); append k by A←2^k A+3^n, E←E+k, n←n+1. The exact domain is the positive odd lift of y≡2^(−E)A mod 3^n. Final integrality forces every prefix numerator divisible by the appropriate power of 3 (reduce the final numerator modulo the prefix power; later omitted terms are divisible by it). Each integral macro output is positive odd. Thus lower-depth guards are reductions of the final congruence, not independent tests.

**Sharp finite collision.** Words (5,6,1,1) and (1,5,6,1) have the same histogram, length 4, total clock 13, last-occurrence order (5,6,1), and every corresponding prefix guard agrees. Both full domains are y≡161 mod 162 on positive odds. Their offsets are 313 and 4525, hence the first endpoint exceeds the second by exactly 52 on the whole common domain. At 323 the respective paths are 323→3445→73493→48995→32663 and 323→215→2293→48917→32611. They are both 3-units; the next k=1 guard holds only at 32663. The failure does not rely on returning to 1. The independent replay enumerates all 8191 compositions of total clock 1..13; grouping by histogram, last-use list and root congruence yields no nonidentical pair through 12 and exactly the pair above at 13.

An all-depth symbolic family is obtained for n≥3 by a≥1 and b=a+2·3^(n−1). Compare (a,b,a,...,a) and (b,a,a,...,a) of length n, with the same last-use list (b,a), histogram and E. The offset difference is ±2^((n−2)a)(2^b−2^a), nonzero and divisible by 3^n by Euler's theorem for the unit 2. Thus every prefix guard agrees but the endpoints differ. This is a counterexample to transferring the last-use observer to actual integer inverse composition, not to its combinatory validity.

**Positive exact merge law.** Concatenate consecutive records (n,E,A) and (m,D,B) by (n+m,E+D,2^D A+3^n B). This is associative and a terminating evaluation of combinatorial binary trees: reduce each pair of evaluated child records to its merge, decreasing the number of pending composition nodes. All parenthesizations of a fixed ordered word coincide. No swap of distinct words can give equal affine maps on a nonempty common integer domain. Indeed such a domain contains an infinite arithmetic progression; equality gives equal slopes and offsets, hence equal n,E,A by unique prime factorization. For n>1 the last exponent is exactly v₂(A−3^(n−1)), because the preceding offset is odd. Peel and iterate; for n=1 the exponent is E. The empty word is distinguished by slope 1. This is a faithful monoid of partial inverse words (nonempty domains) and a terminating compiler for concatenation, not termination of forward Collatz.

Two endpoint cylinders are an equivalent record: let r be least positive odd domain representative (period 2·3^n), and s=F_w(r) (0<s<2^(E+1)). The image consists of the progression s+(2^(E+1))j, j≥0. The two marked progressions and their periods specify the affine map by pairing equal j, so no distinct word is aliased. The usual stop at 1 merely removes at most the root 1, since an inverse macro can reach 1 only from 1 (the sole odd solution of 2^k y=4 is y=1,k=2). This does not change the rigidity on a common infinite progression.

Independent replay:
```js
function record(w){let n=0,E=0,A=0n,N=1n,r=1n,s=1n,D=1n,prefix=[];for(let k of w){let j=0n;const pow=1n<<BigInt(k);while((pow*(s+2n*D*j)-1n)%3n!==0n)j++;r+=2n*N*j;s=(pow*(s+2n*D*j)-1n)/3n;A=pow*A+N;E+=k;n++;N*=3n;D*=pow;prefix.push(String(r)+"/"+String(2n*N))}return {n,E,A,N,r,s,D,prefix}}
const words=function*(E,p=[]){if(E===0){yield p;return}for(let k=1;k<=E;k++)yield* words(E-k,[...p,k])};
let count=0,collisions=[];for(let E=1;E<=13;E++){let m=new Map();for(let w of words(E)){let a=record(w),h=[...w].sort((a,b)=>a-b).join(","),last=[...new Set([...w].reverse())].reverse().join(","),key=h+"|"+last+"|"+a.r; if(m.has(key)){let v=m.get(key),b=record(v);if(a.A!==b.A)collisions.push({E,w,v,a:String(a.A),b:String(b.A),prefixEqual:JSON.stringify(a.prefix)===JSON.stringify(b.prefix)})}else m.set(key,w);count++}}
let paths=[[5,6,1,1],[1,5,6,1]].map(w=>{let r=record(w),y=323n,path=[String(y)];for(let k of w){y=((1n<<BigInt(k))*y-1n)/3n;path.push(String(y))}return {path,r:String(r.r),s:String(r.s),next:(2n*y-1n)%3n===0n}})
console.log({count,collisions,paths});
```
