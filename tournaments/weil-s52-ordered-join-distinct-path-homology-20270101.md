# S52: ordered-join amplification of distinct-path Betti and relative counterexamples

Source: opus S52, [actual commit](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), THM-110/111. Scope: exactly the source's *distinct-vertex* allowed paths (its code enumerates permutations of subsets), over Q. This is NOT the standard regular GLMY path complex, where nonconsecutive repeats are permitted. S52's low-degree beta3<=1 and good-vertex propositions are not resolved here. The all-odd relative bound and universal Boolean odd conjecture are false for the source convention.

## Exact join theorem
Let A -> B be an ordered tournament sum: every cross edge points from A to B. Augment the distinct-path complex by an empty word in degree -1. Every allowed path splits uniquely into an allowed A word and an allowed B word, either possibly empty. Write degree by word length (shifted by one). Then the augmented Omega complex of A -> B is the tensor product of the two augmented Omega complexes in length degree. Proof: the allowed-word spaces split as direct sums indexed by the two lengths. A forbidden boundary word must have an internal nonarc in exactly one block; removing a letter from the other block cannot create it. Thus the constraints for the A deletion on each bidegree are independent from the B constraints and also from other bidegrees (the forbidden block identifies the missing letter's block). Their kernels are respectively Omega(A) tensor allowed(B) and allowed(A) tensor Omega(B); intersection equals Omega(A) tensor Omega(B) over a field, by choosing bases extending the kernels. The allowed boundary on the intersection is d_A tensor 1 plus (-1)^length(A) 1 tensor d_B, directly from the concatenation boundary signs. The augmentation handles empty blocks. Kunneth gives
```
reduced beta_j(A -> B) = sum_{a+b+1=j} reduced beta_a(A) reduced beta_b(B).
```
This also proves the corresponding relative formula for deleting a vertex v in A: the quotient complex is the tensor product of the relative augmented complex (A,A-v) with the augmented complex of B, since tensor over a field is exact. No assumption on the score vector, spectra, or SCC sizes is used.

## Exact founders
P = Paley tournament on Z/7, steps {1,2,4}. By exact integer elimination below, the augmented homology of P consists of six dimensions in degree 4 alone; for P-0 it consists of one in degree 3 alone. Rotation gives every deleted card the same. The LES therefore gives H4(P,P-v) rank 7 alone: 0 -> Q^6 -> H4 -> Q -> 0. All other reduced relative groups vanish. This independently verifies the source's recorded Paley7 vector, rather than using its floating SVD.

For J_r = ordered sum of r Paley7 copies, there is exactly one nonzero reduced Betti group, in degree 5r-1, of rank 6^r. At EVERY vertex the relative group in the same degree has rank 7*6^(r-1), all others zero. In particular J_2 (order 14) has beta9=36 and all fourteen H9(J_2,J_2-v) have dimension 42. Every even r gives odd degree; exponential violations follow at arbitrary orders 14s, and adjoining any number of C3 factors shifts the nonzero degree by two each time without changing rank or the relative rank at a Paley vertex. This is a constructive higher-degree falsification of the odd-relative claim, not a counterexample to beta3<=1. The source itself already distinguishes the Paley7 even degree exception; the tensor law propagates it to odd degrees.

## Replay
Each row is [allowed words, forbidden-face rank, total boundary rank] for lengths 1 through n+1. For length p, reduced Betti in degree p-1 is allowed_p - total_p - (total_(p+1)-forbidden_(p+1)), by rank-nullity on the constrained chain group.
P: [[7,0,1],[21,0,6],[63,21,36],[147,84,111],[273,210,246],[315,273,294],[189,168,189],[0,0,0]]
P-0: [[6,0,1],[15,0,5],[36,15,25],[63,45,56],[78,69,75],[45,42,45],[0,0,0]]
C3 has just one reduced class in degree 1: the directed 3-cycle, with no nonzero allowed Omega2 (each forbidden shortcut has a unique path).

Runnable JavaScript (BigInt rational-rank elimination by fraction-free column operations, primitive normalization, no floating ranks):
```js
function ranks(n,omit=-1){
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function rk(cols){let B=new Map();for(let v of cols){v=new Map(v);while(v.size){let p=Math.min(...v.keys()),a=v.get(p),b=B.get(p);if(!b){B.set(p,v);break}let c=b.get(p),g=gcd(a,c);let u=c/g,w=a/g;for(let [k,x] of v)v.set(k,x*u);for(let[k,x]of b)v.set(k,(v.get(k)||0n)-w*x);let h=0n;for(let[k,x]of v){if(!x)v.delete(k);else h=gcd(h,x)}if(h>1n)for(let[k,x]of v)v.set(k,x/h);}}return B.size}
const vs=Array.from({length:n},(_,i)=>i).filter(i=>i!==omit),edge=(a,b)=>[1,2,4].includes((b-a+7)%7);
let P=[[[]]];for(let p=1;p<=vs.length;p++){P.push(P[p-1].flatMap(w=>vs.filter(v=>!w.includes(v)&&(!w.length||edge(w[w.length-1],v))).map(v=>[...w,v])))}
P.push([]);let R=[];for(let p=1;p<P.length;p++){let I=new Map(),F=new Map(),all=[],bad=[];for(let w of P[p]){let x=new Map(),y=new Map();for(let j=0;j<w.length;j++){let u=w.filter((_,i)=>i!==j),s=u.join(','),sg=j%2?-1n:1n;if(!I.has(s))I.set(s,I.size);x.set(I.get(s),sg);if(u.some((v,i)=>i>0&&!edge(u[i-1],v))){if(!F.has(s))F.set(s,F.size);y.set(F.get(s),sg)}}all.push(x);bad.push(y)}R.push([P[p].length,rk(bad),rk(all)])}return R;
}
console.log(ranks(7),ranks(7,0));
```

## Connections
The peer's quotient path-cover compiler splits physical paths into maximal same-module runs; an *ordered* two-block sum has at most one run in each, making concatenation a tensor differential rather than just a counting transfer. Historical lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [path-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [injective motif reduction](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4). This is an exact marked tensor mechanism, not a claim about Collatz or Chan–Pak.
