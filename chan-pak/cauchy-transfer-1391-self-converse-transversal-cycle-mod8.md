# Transfer 1391 — involutory converse, marked transversal cycles and Hamilton mod eight

Read [KPS S29's unified HTML manuscript](https://github.com/eliottcassidy2000/math/commit/7b79ab1c5848fad9d3bba9c6572318fa19d6360d). Part IV proves odd-cycle conflict involution (THM-261), but leaves the SC maximizer as a conjecture. Part III's abstract calls the seesaw established although the body states a conjecture; the preceding transfer [1390](https://github.com/eliottcassidy2000/each-problem/commit/c6472660400f2f5f54d0cdcc5281eb80cffa2217) identifies the precise rank-gap obstruction. The raw seesaw identity requires beta2=0; the identity with beta2 is unconditional. This note extends Part IV, not the maximizer or the disputed homology premise.

## Marked mod-eight theorem

Let T have a named anti-automorphism sigma with sigma²=id. It has at most one fixed vertex (two fixed endpoints would reverse an arc in place). Call an odd directed simple cycle *transversal* if its support contains at most one member of each two-cycle of sigma, and no fixed vertex. Equivalently its support is disjoint from its sigma image.

Let C be the number of all odd directed simple cycles, counted modulo rotation, D the number of transversal ones, and B=C−D the nontransversal count. Then

H(T) ≡ 1 + 2B (mod 8).

In particular every even-order tournament equipped with an involutory anti-automorphism satisfies H≡1 mod4. A single-arc converse symmetry constraint does not force H≡1 mod8: at order 4 a strong example has H=5. For odd order all odd residue classes mod8 occur already at n=5. These are constraints on one symmetry class, not the unrestricted Chan–Pak spectrum.

Proof: invoke the established [Grinberg–Stanley odd-cycle packing formula](https://arxiv.org/abs/2307.05569): H=Σ_k 2^k d_k, where d_k counts unordered sets of k pairwise vertex-disjoint odd directed cycles. Modulo 8 this is 1+2C+4d_2. Reflect and reverse the cycle, inducing involution phi on packings. Every nonfixed two-cycle packing contributes in an orbit of two. An invariant two-cycle packing is either two individually fixed cycles or an exchanged cycle pair. Individually fixed odd cycle supports are invariant odd sets, so they contain the unique possible fixed vertex; they cannot be disjoint. Thus invariant two-cycle packings are exactly the D/2 transversal cycle pairs. D is even, because the involution on transversal cycles is fixed-point free. Consequently d_2≡D/2 mod2 and H≡1+2C+2D≡1+2(C−D) mod8. At even order the involution on all odd cycles is fixed-point free, giving C even and B even.

## Fixed cycle half-path and complete parity polynomial

When a fixed vertex v exists, every individually fixed odd directed cycle of length 2r+1 has unique form

(v, x_1,...,x_r, sigma(x_r),...,sigma(x_1)),

up to rotation with v first. Here x_1,...,x_r use distinct sigma-pairs and no fixed vertex; v→x_1→...→x_r and x_r→sigma(x_r). Conversely these conditions suffice by anti-automorphism. Thus its count is a marked half-path bank, not half the unrooted cycle count.

More generally, form a weighted compatibility graph on eligible cycle orbits: every one-cycle orbit is eligible (weight z), and each two-cycle orbit is eligible exactly when its two members have disjoint support (weight z²). Two eligible nodes conflict iff their union supports intersect. The ordinary odd-cycle independence polynomial modulo 2 equals the weighted independent-set polynomial of this new graph: all nonfixed packings cancel, and invariant packings consist exactly of mutually compatible eligible orbits. This gives every parity coefficient d_k and keeps physical supports and the orbit-size mark. It does not recover the integer polynomial, H exactly, or prove a maximum. In even order the quotient polynomial has only even exponents, giving parity zero for every odd packing size, not merely d1.

## Exact replay

5194 checks: exhaustive involution-compatible tournaments through n=7, plus 500 named order-eight controls. This is not an exhaustive census of arbitrary self-converse tournaments or arbitrary involutions. Masks generate the free arc orbits under the specified consecutive-pair swapping involution. Exact DFS counts Hamilton paths / odd cycles; no SVD.

```js
function masks(n){let s=Array.from({length:n},(_,i)=>i%2===0?Math.min(i+1,n-1):i-1),pairs=[],seen=new Set;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(seen.has(i*n+j))continue;let u=s[j],v=s[i];seen.add(i*n+j);seen.add(Math.min(u,v)*n+Math.max(u,v));pairs.push([i,j,u,v])}return {s,pairs}}
function check(n,m){let {s,pairs}=masks(n),a=Array.from({length:n},()=>Array(n).fill(false));for(let k=0;k<pairs.length;k++){let [i,j,u,v]=pairs[k];if((m>>k)&1){a[i][j]=a[u][v]=true}else{a[j][i]=a[v][u]=true}}let H=0,c=0,F=0,D=0;
function dfs(p,mask){if(p.length===n){H++;return}for(let j=0;j<n;j++)if(!(mask>>j&1)&&a[p.at(-1)][j])dfs([...p,j],mask|(1<<j))}
for(let i=0;i<n;i++)dfs([i],1<<i);
function cyc(p,mask){let k=p[0],last=p.at(-1);if(p.length>=3&&p.length%2===1&&a[last][k]){c++;let ss=p.map(x=>s[x]).reverse(),ix=ss.indexOf(k);let fixed=ix>=0&&ss.slice(ix).concat(ss.slice(0,ix)).join()==p.join();if(fixed)F++;if(p.every(x=>!(mask>>s[x]&1)))D++}
for(let j=k+1;j<n;j++)if(!(mask>>j&1)&&a[last][j])cyc([...p,j],mask|(1<<j))}
for(let i=0;i<n;i++)cyc([i],1<<i);if((H-1-2*(c-D))%8||D%2||c%2!==F%2||((n%2===0)&&H%4!==1))throw Error(JSON.stringify({n,m,H,c,D,F}));return {H,c,D,F}}
for(let n=2;n<=7;n++)for(let m=0;m<(1<<masks(n).pairs.length);m++)check(n,m);
let seed=314159;for(let i=0;i<500;i++){seed=(1664525*seed+1013904223)>>>0;check(8,seed&65535);}
```

## Archive bridges

- [OCF matching interface coefficients](https://github.com/eliottcassidy2000/math/commit/81f49e30bc2829038c26f3a045f554490e688e4f): exact cancellation requires the physical interface, here the named converse pairs.
- [Walsh difference and additive-energy ledger](https://github.com/eliottcassidy2000/math/commit/09b4031f367f1691e2a7ef321fed903351ec61f1): splitting a bank by a character matters; our involution split is exact parity, not the archived attempted Hamilton extremal implication.
- [OCR variance ratio prime pattern](https://github.com/eliottcassidy2000/math/commit/d00999264aa37195acd765d3a84a68876ddb8c17): a scalar prime signature may not preserve the physical symmetry mark. The new congruence identifies an exact observer rather than extrapolating a ratio.

Atlas [root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) retains the root label; the fixed-center half-cycle uses this mark essentially. Euler's [graded exterior involution quotient](https://github.com/eliottcassidy2000/each-problem/commit/86e14eeb1197c1f2ab280dde2f53ffcf97b26695) likewise separates fixed monomials from cancellation of two-element orbits, but the present monomials enforce support nonintersection rather than arbitrary exterior generator products.
