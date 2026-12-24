# Exact closure of the 4/5 branching component and physical parameter exclusions

Extend Lagrange's [finite integer prefix supply](https://github.com/eliottcassidy2000/math/blob/f117ab9f66cc3b1d82b14633aa61f1bbdd1761e1/research/lagrange-plasma-branching-loop-integer-prefix-supply.md), read in full, and our [branching witness](https://github.com/eliottcassidy2000/each-problem/blob/main/collatz/heraclitus-plasma-branching-carry-two-loop-witness.md). His theorem supplies all finite paths; here we close the reachable component exactly and exclude every nonnegative physical parameter <=10^300, and every parameter with binary weight <=400 at arbitrary height. This applies to the **specific marked carry line** below, not all ratios or all Collatz starts.

## No third recurrent branch from the marked carry

P=2187,Q=2048, p=4403985211754027018563, q=50874864381384696707072, k=307835815595276501289, K=(p+q)/139 exactly integral. Start from k in the graph on integer states [0,K] with labelled edges Qk'=Pk−pe−qf. Do not enumerate the huge interval: run forward BFS from k. Exactly 69 states, 74 edges (labelled), 25 sinks. The only recurrent SCCs are the eight-state, nine-edge figure-eight of lengths 4 and 5 and the one-state loop at K. A separate reverse search reaches 314 states; its intersection with the 69 forward states is exactly the eight-state core. Since all reachable infinite paths eventually stay in a recurrent SCC, leaving the two-loop core necessarily leads to an eventually constant plus word if the path does not die. A positive ordinary plus integer cannot do that (periodic expanding macro tail has a negative rational fixed point). Hence any actual infinite positive pair **at this marked carry** must concatenate our 4/5 loops forever. This is stronger than choosing a formal branching subfamily.

The reflected-swapped peer witness is a graph-level isomorph because K is an integer: k→K−k, (p,q)→(q,p), (e,f)→(1−f,1−e). We do not identify the ordinary-positive starting parameters across this reflection.

## Actual one-dimensional integer return maps

Choose normalized plus u=(x+17)/128, minus v=(y−17)/128. They are integers at all macro boundaries. The exact carry line qv−pu=k has all integer points
```
u=u_*+q t, v=v_*+p t,
u_*=23234436092295471169757,
v_*=2011290137047599768340,
t integral.
```
Because 0<u_*<q, any positive plus start forces t>=0, and t>=0 also makes the minus start positive. For a loop e of length L, let C_e=sum e_j P^(L−1−j)Q^j. Then u'=(P^L u+C_e)/Q^L, and at return k the new parameter is
```
t'=(P^L t+c)/Q^L, c=((P^L−Q^L)u_*+C_e)/q.
```
The exact affine return constants and required residues are:
```
A (e=1110):  L=4, c=2413467857099,
             t ≡11071383107397 mod 17592186044416.
B (e=10111): L=5, c=6395023541353140,
             t ≡30001128651641508 mod 36028797018963968.
```
These constants follow by literal substitution. The residue condition is necessary and sufficient for both strands to complete that loop: integral t' gives both final states integral, and unrolling each prescribed macro word backwards modulo Q shows all intermediate boundaries integral (P unit modulo Q). Their respective parity residue gates then make the words actual shortcuts. Conversely actual integral strands returning to k give integral t' by the primitive line parametrization. This is the even-q orientation of Lagrange's prefix-supply result.

## Exact height and weight pruning

After a loop prefix of total macro length L, write t=m+Q^L z where m is its least nonnegative allowed parameter. Store the return value w at m. Then the return at t is w+P^L z. For an appended loop of length l with required residue r mod Q^l, solve
```
z=(r−w)(P^L)^(-1) mod Q^l, 0<=z<Q^l,
m'=m+Q^L z,
w'=(P^l(w+P^L z)+c)/Q^l.
```
This appends bits to m, never changes a previous bit, so its magnitude and Hamming weight cannot decrease. Prune whenever the least representative exceeds the magnitude or weight cap. Every infinite t satisfying the cap would survive at every complete loop depth; an empty level proves exclusion. No probabilistic recurrence is assumed.

Exact tested results:
- t<=10^36: 2,4,0 by loop depth.
- t<=10^100: 2,4,8,16,32,64,29,0.
- t<=10^200: last nonempty depth15 (one lane), depth16 empty.
- t<=10^250: last nonempty depth17 (1056 lanes), depth18 empty.
- t<=10^300: last nonempty depth22 (313 lanes), depth23 empty; 1,755,967 visited retained nodes. Last six nonempty counts 131072,262144,519431,624525,87412,313.
- Hamming weight <=250, no height bound: last nonempty depth12 (5 lanes), then empty.
- Hamming weight <=400, no height bound: last nonempty depth20 (one lane), then empty; 146,098 retained nodes. Last six nonempty counts 32393,48932,27939,3985,82,1.
Thus an actual infinite lifter on this marked line needs t>10^300 AND binary weight >=401. The cap applies to the line parameter t, not the raw x or y; translating the chosen base point changes its binary weight definition.

## BigInt replay of graph, parameters and largest two tests

```js
const P=2187n,Q=2048n,p=4403985211754027018563n,q=50874864381384696707072n,k=307835815595276501289n,K=(p+q)/139n,D=[0n,p,q,p+q];
function reach(rev){let seen=new Set([k]),stack=[k],edges=0,sinks=0;while(stack.length){let v=stack.pop(),n=0;for(let d of D){let x=rev?Q*v+d:P*v-d,div=rev?P:Q;if(x%div)continue;let u=x/div;if(u<0n||u>K)continue;n++;edges++;if(!seen.has(u)){seen.add(u);stack.push(u)}}if(!n)sinks++;}return {seen,edges,sinks};}
let F=reach(false),B=reach(true),core=[...F.seen].filter(x=>B.seen.has(x));if(F.seen.size!==69||B.seen.size!==314||F.edges!==74||F.sinks!==25||core.length!==8)throw Error("closure");
let S=[...F.seen],I=new Map(S.map((x,i)=>[x,i])),E=S.map(v=>D.flatMap(d=>{let x=P*v-d;return x%Q===0n&&I.has(x/Q)?[I.get(x/Q)]:[]})),R=E.map((_,i)=>{let s=new Set([i]),todo=[i];for(let v of todo)for(let z of E[v])if(!s.has(z)){s.add(z);todo.push(z)}return s;});
let seen=new Set(),recur=[];for(let i=0;i<S.length;i++){if(seen.has(i))continue;let C=[...R[i]].filter(j=>R[j].has(i));for(let j of C)seen.add(j);let n=C.reduce((a,j)=>a+E[j].filter(z=>C.includes(z)).length,0);if(n)recur.push([C.length,n]);}if(JSON.stringify(recur.sort((a,b)=>a[0]-b[0]))!=="[[1,1],[8,9]]")throw Error("recurrent");
function inv(a,b){let r=a,s=1n,r1=b,s1=0n;while(r1){let v=r/r1;[r,r1]=[r1,r-v*r1];[s,s1]=[s1,s-v*s1]}if(r!==1n)throw Error("nonunit");return (s%b+b)%b}
const u=23234436092295471169757n,v=2011290137047599768340n;if(q*v-p*u!==k||u<0||u>=q)throw Error("base");
let rows=[[1,1,1,0],[1,0,1,1,1]].map(e=>{let L=e.length,A=P**BigInt(L),B=Q**BigInt(L),C=0n;for(let j=0;j<L;j++)C=P*C+BigInt(e[j])*Q**BigInt(j);let num=(A-B)*u+C;if(num%q)throw Error("const");let c=num/q,res=((-c*inv(A,B))%B+B)%B;return {L,A,B,c,res}});
const pop=x=>x.toString(2).replace(/0/g,"").length;
function scan(X,W){let levels=[],cache=new Map(),visits=0;function go(m,w,A,B,L,k){if(k>=80)throw Error("unresolved");for(let r of rows){let key=L+","+r.L,iv=cache.get(key);if(iv===undefined){iv=inv(A%r.B,r.B);cache.set(key,iv)}let z=((r.res-w)*iv%r.B+r.B)%r.B,mm=m+B*z;if(X!==null&&mm>X||W!==null&&pop(mm)>W)continue;let v=w+A*z,n=r.A*v+r.c;if(n%r.B)throw Error("lift");levels[k]=(levels[k]??0)+1;visits++;go(mm,n/r.B,A*r.A,B*r.B,L+r.L,k+1);}}go(0n,0n,1n,1n,0,0);return {levels,visits}}
let h=scan(10n**300n,null),w=scan(null,400);
if(h.levels.length!==22||h.levels.at(-1)!==313||h.visits!==1755967||w.levels.length!==20||w.levels.at(-1)!==1||w.visits!==146098)throw Error("count");
```

Source connections: [Lagrange two-track prefix supply](https://github.com/eliottcassidy2000/math/blob/f117ab9f66cc3b1d82b14633aa61f1bbdd1761e1/research/lagrange-plasma-branching-loop-integer-prefix-supply.md) gives the critical finite density exponent; our exact closure makes the loop grammar necessary from this marked carry. The exhaustion illustrates our earlier [two-sided ratio conjugacy](https://github.com/eliottcassidy2000/each-problem/commit/a3e049ddf324ba7529e8fbd466032ecbb73bebf7): only actual lattice height and bit constraints, not graph entropy alone, can presently prune this component.

Three fresh archive sources: [fixed-two C2 spectrum review](https://github.com/eliottcassidy2000/math/blob/a7eabbf6d47dbfc9d2fc8256a84429b9415d9adc/session197/fixed-two-c2-spectrum/REVIEW.md) uses closed reachable graph and actual edge-output language instead of a depth-limited enumeration; that is the 69-state closure here. [Target-directed changing cores](https://github.com/eliottcassidy2000/math/blob/a7eabbf6d47dbfc9d2fc8256a84429b9415d9adc/05-knowledge/results/target_directed_cores_20261112/README.md) imposes hereditary height pruning on a physical interface rather than a scalar count. [Gauss Zeckendorf dyadic carry chambers](https://github.com/eliottcassidy2000/math/blob/a7eabbf6d47dbfc9d2fc8256a84429b9415d9adc/research/gauss-dyadic-carry-chambers-subspace-sieve.md) keeps all high-bit chambers separate; here the least integer representative gives the exact threshold, not an average phase measure. Source passages inspected. 
