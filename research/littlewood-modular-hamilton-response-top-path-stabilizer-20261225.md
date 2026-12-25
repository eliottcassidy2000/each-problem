# Finite-type Hamilton responses over every modulus: the exact order-four alias

Pass 501/5413, pinned index 237. Source [Kind-Pasteur March 14 S69](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76). Its Vassiliev analogy suggested an even finite type; the distinction between an invariant and the full named response oracle turns out to matter.

The archival signed count F(T,-1) is odd simply because its summands ±1 each reduce to 1 mod 2 and Rédei gives an odd number of directed Hamilton paths. Likewise the Pfaffian of an even-order tournament skew sign matrix is odd: mod 2 each of the (n−1)!! perfect matching terms is 1. Neither identity turns the tournament into a knot invariant. The source's later-order spectral correlation script compares independently regenerated tournament samples in its last section, so its reported near-zero correlation there is not an aligned estimate. The standard GLMY and distinct-vertex conventions must be kept separate (see earlier cycle passes 490–491; no general Paley homology extension asserted here).

## 1. Finite-type formula and modular top band

Name the m=binom(n,2) edges of the complete graph, and let s_e=±1 specify orientation relative to a fixed reference. Expand H(s) as a Walsh polynomial by summing over all ordered Hamilton vertex listings:
```
H(s)= sum_pi 2^{-(n-1)} product_{e used by pi}(1+epsilon_pi(e)s_e).
```
For a named edge subset F, the coefficient can be nonzero only if F is a linear forest. Every component containing edges is a consecutive block in any listing using F. Reversing an odd-length block changes its sign product and cancels; if all c nontrivial blocks have even edge lengths, orientations give 2^c equal contributions and permutations of contracted blocks give (n−|F|)!. Thus the exact coefficient is
```
[prod_{e in F} s_e] H = sign_F · 2^(c−n+1) (n−|F|)!
```
for an even-path forest, and zero otherwise. This inherited even-block mechanism proves finite type d=2 floor((n−1)/2), for all n≥3, with a single d-edge path attaining the highest term. The triple difference on three triangle edges vanishes because they cannot be a linear forest; every degree-three highest difference at n=4 vanishes since d=2. This is a finite type on the Boolean named arc cube only.

Over an odd prime p, 2 is invertible. Hence exactly the even-path-forest terms of degree k with n−k<p survive mod p. Low-degree pairs can disappear altogether (for n≥p+2), despite the top degree being nonzero for every odd p. In particular an exact degree-two Walsh response computed over that finite field is then identically blind to *all* founders. No implication for exact integer response estimation.

## 2. Highest mixed differences are minimal signed bits

For a fixed named path F of d edges define
```
D_F H(T) = sum_{S subset F} (−1)^|S| H(T with all S reversed).
```
All smaller Walsh terms cancel and no larger ones exist. The coefficient above times 2^d gives exactly
```
D_F H(T)=2 product of the signs of the d arcs along the chosen path.
```
The product is independent of which direction one reads the path because d is even. This statement holds at every founder T, no averaging, no other contact choices needed; it is an integer identity.

The incidence vectors of these length-d paths span the even-weight subspace of F_2^m. They all have even size. For any two adjacent edges ac,bc, select a path starting a,b,c and continue to length d; exchange a,b at the beginning. The symmetric difference of those two path sets is {ac,bc}. The line graph of K_n is connected, so these adjacent pairs generate the whole even-weight space (e.g. take a spanning tree). Thus a **fixed** basis bank of m−1 top path differences recovers every founder up to simultaneous complement, and precisely m−1 such signed bits are necessary by cardinality. For modulus M not dividing 4, the signs ±2 remain distinct mod M. This gives deterministic recovery using the mod-M Hamilton response even when all low-degree Fourier coefficients are zero. Exponentially many actual oracle evaluations per high-order difference may be required; this is not an improvement over a quadratic integer-evaluation randomized method.

## 3. Exact full-response alias group modulo four

Modulo two all responses are identically 1. Modulo four the ±2 highest differences themselves no longer discriminate. Nevertheless the **complete response function** H(T^S) mod4, with every named flip-mask S allowed, recovers T up to reversal for n=3 and every n≥5. Order four is the unique nontrivial exception.

Proof: regard f(x)=(H(T_x)−1)/2 mod 2 as a Boolean function of global arc bits x. Its algebraic normal form has degree d. Indeed changing from Walsh signs 1−2x_e to Boolean x gives the same top coefficient up to multiplication by 2^d; the nonconstant coefficients of H are even by Rédei applied to every Boolean input. At top degree d the coefficient of f is exactly 1 on connected d-edge paths, and zero on any other set. To see this, even-path forests at d=n−1 have just one component, and at d=n−2 can have one or two components; the two-component coefficient is ±4 before dividing by 2, hence vanishes mod2. All other forests vanish by the Walsh formula.

Any two founders with identical full mod-four response differ by a translation z in the stabilizer
```
G={z:f(x+z)=f(x) for every x}.
```
This is a subgroup of F_2^m and invariant under every vertex relabeling: changing labels conjugates the translation by the edge permutation, even though the underlying reference-orientation action on x is affine. Converse (all-one translation) always belongs to G.

The degree d−1 part of f(x+z)+f(x) comes only from replacing exactly one variable of a degree-d path monomial by its translation bit. If n is odd, take G' a (d−1)-edge path on n−1 vertices, missing u and with endpoints a,b. It can be completed to a degree-d path only by the edges ua,ub. Therefore z_(ua)+z_(ub)=0 for every such choice: all incident bits equal at each vertex, hence every bit equal globally. Only identity and reversal survive.

If n is even ≥4, take G' a (n−3)-edge path on n−2 vertices with endpoints a,b and missing u,v. Its four possible path completions give the rectangle condition
```
z_ua+z_ub+z_va+z_vb=0     (four distinct vertices).
```
This implies z_ij=x_i+x_j+c: fix a reference r, put x_i=z_ri for i≠r. For fixed i≠r the quantity z_ij+x_j is independent of j≠i,r, by the rectangle with rows i,r; symmetry forces that constant plus x_i to be the common c. Choose x_r=c. Thus z is a cut mask plus a possible global complement.

At n≥6 an actual cut of two vertices fails to stabilize f. Take the transitive order 0<1<...<n−1 and reverse the cut of {0,3}. After this switch remove apex 3; the remaining vertices form the transitive order 1,2,4,...,n−1,0. Apex 3 beats the first two and loses to the remaining n−3. The board is one-apex; all odd cycles use the apex. Choose exactly one of the first two sites and an odd subset of the tail (2·2^(n−4) choices), or both of the first two and a nonempty even subset of tail (2^(n−4)−1 choices). Thus
```
H(switched)=6·2^(n−4)−1 ≡ 3 mod4,
```
versus H(transitive)=1. Every named two-vertex cut fails by relabeling invariance. If a nonzero nontrivial cut plus constant belonged to G, take a transposition exchanging a vertex in the cut with a vertex outside it. The sum of the two translated masks would be precisely a two-vertex cut, contradiction. This excludes all nontrivial cuts.

At n=4 the whole odd-cycle count is just the number of triangles. Switching one vertex v changes each triangle through v by, mod2, the sum of the two contact bits to the other two vertices. Summing these gives (n−2) times the sum of incident bits, zero mod2. Therefore every cut stabilizes f, and global converse too. The rectangle upper bound proves those are exactly the translations. There are 2^(n−1) cuts and two complementary cosets, so 16 translations; the 64 labelled tournaments have exactly four distinct full mod-four response functions. At n=2 the two orientations are already converses, so identification up to converse is vacuous.

**Complete summary:** Modulus 2 gives no information; modulus 4 permits only reversal aliases at n≥5 (also n=3), with cut-switching+reversal alias exactly at n=4; every modulus M≥3 other than 4 permits only reversal aliases at all n≥3 by the signed top-path bank. Note this is about *full labelled response functions* and not a single H count, an isomorphism invariant, or polynomial-time reconstruction.

## 4. Checks

The complete n=3,4,5 mod-four translation group census finds sizes 2,16,2. The basis construction through n=7 finds ranks m−1, and exact Hamilton DP evaluates 500 highest mixed differences. The explicit two-cut example gives H=23,95,383,1535 at n=6,8,10,12, agreeing with the one-apex formula.

```js

function idx(b){return 31-Math.clz32(b)}
function data(A){let n=A.length,N=1<<n,d=new Float64Array(N*n),e=new Float64Array(N*n),h=new Float64Array(N);h[0]=1;for(let v=0;v<n;v++){d[(1<<v)*n+v]=1;e[(1<<v)*n+v]=1}for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){let a=d[m*n+i],b=e[m*n+i];h[m]+=a;for(let q=A[i]&~m;q;q&=q-1){let z=q&-q;d[(m|z)*n+idx(z)]+=a}for(let q=((N-1)^A[i])&~m;q;q&=q-1){let z=q&-q;e[(m|z)*n+idx(z)]+=b}}let Q=0,R=[],S=[],D=[],E=[];for(let w=0;w<n;w++){let r=0,s=0;for(let m=1;m<N;m++)if(m>>w&1){r+=d[m*n+w]*h[(N-1)^m];s+=e[m*n+w]*h[(N-1)^m]}R.push(r);S.push(s);D.push(e[(N-1)*n+w]);E.push(d[(N-1)*n+w])}for(let m=0;m<N;m++)Q+=h[m]*h[(N-1)^m];let costs=R.map((r,i)=>r+D[i]).concat(S.map((r,i)=>r+E[i]));return {Q,R,S,D,E,cost:Math.min(...costs),costs,h:Array.from(h),d:Array.from(d),e:Array.from(e)}}
function canon(A,n){let col=Array(n).fill(0);for(let v=0;v<n;v++)col[v]=A[v].toString(2).replace(/0/g,"").length;for(;;){let keys=col.map((x,i)=>{let t=Array(n).fill(0);for(let j=0;j<n;j++)if(A[i]>>j&1)t[col[j]]++;return [x,...t].join(",")});let uniq=[...new Set(keys)].sort(),map=new Map(uniq.map((x,i)=>[x,i])),next=keys.map(x=>map.get(x));let oldN=new Set(col).size;col=next;if(uniq.length===oldN)break}let groups=[];for(let i=0;i<n;i++)(groups[col[i]]??=[]).push(i);let order=[],best=Infinity;function go(g){if(g===groups.length){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=(A[order[i]]>>order[j]&1)*2**k++;if(code<best)best=code;return}let a=groups[g];function perm(i){if(i===a.length){order.push(...a);go(g+1);order.length-=a.length;return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(0)}go(0);return best}

function make(A,L,R,rev){let m=A.length,N=m+2,B=A.slice();B.push(0,0);for(let i=0;i<m;i++){if(L>>i&1)B[i]|=1<<(m+1);else B[m+1]|=1<<i;if(R>>i&1)B[m]|=1<<i;else B[i]|=1<<m}if(rev)B[m+1]|=1<<m;else B[m]|=1<<(m+1);return B}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1)for(let q=A[i]&~m;q;q&=q-1){let b=q&-q;d[(m|b)*n+idx(b)]+=d[m*n+i]}let h=0;for(let i=0;i<n;i++)h+=d[(N-1)*n+i];return h}

function masks(n){let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);return e}
function pc(m){let a=0;for(;m;m&=m-1)a++;return a}let out=[],checks=0;
for(let n=3;n<=7;n++){let e=masks(n),N=1<<e.length,full=N-1,d=2*Math.floor((n-1)/2),paths=[],base=[],rank=0;function go(a){if(a.length===d+1){let w=0;for(let i=1;i<a.length;i++){let u=Math.min(a[i-1],a[i]),v=Math.max(a[i-1],a[i]);w^=1<<e.findIndex(x=>x[0]===u&&x[1]===v)}let z=w;for(let i=e.length-1;i>=0;i--)if(z>>i&1){if(base[i])z^=base[i];else{base[i]=z;rank++;paths.push({w,a:a.slice()});break}}return}for(let i=0;i<n;i++)if(!a.includes(i))go([...a,i])}go([]);if(rank!==e.length-1)throw Error([n,rank]);function A(m){let B=Array(n).fill(0);for(let i=0;i<e.length;i++){let [u,v]=e[i];if(m>>i&1)B[u]|=1<<v;else B[v]|=1<<u}return B}
let stab=[];if(n<=5){let h=Array.from({length:N},(_,m)=>H(A(m))%4);for(let z=0;z<N;z++)if(h.every((v,m)=>v===h[m^z]))stab.push(z)}
let s=12345;for(let trial=0;trial<10;trial++){s^=s<<13;s^=s>>>17;s^=s<<5;let m=(s>>>0)&full;for(let {w,a} of paths){let delta=0;for(let sub=w;;sub=(sub-1)&w){delta+=(pc(sub)%2?-1:1)*H(A(m^sub));if(!sub)break}let sign=1;for(let j=1;j<a.length;j++)if(!(A(m)[a[j-1]]>>a[j]&1))sign=-sign;if(delta!==2*sign)throw Error([n,m,w,a,delta,sign]);checks++}}out.push({n,M:e.length,rank,stab})}
console.log(JSON.stringify({out,checks}));
```

## Archive and peer connections

[Folded-residue shortcut failure](https://github.com/eliottcassidy2000/math/commit/78c7db73f87ec3d30a9a3b88c22ea0d7a6054936) cautions against treating mod-four folding as a faithful read. [Observer convergent](https://github.com/eliottcassidy2000/math/commit/b87769d147743d6c21987bb07a4362da728c13f3) keeps the physical observer labelled; [orthogonal shadow](https://github.com/eliottcassidy2000/math/commit/6b16a7574f2eb56e9ca147bfa9c95fe3d2a08973) motivates the even-weight span. The peer's [shared low-order mask bank](https://github.com/eliottcassidy2000/each-problem/commit/23cd5b131a032bfd4d9356ba7a4f3b3c278118f7) uses degree-two filters with small variance to recover every founder up to reversal from integer-valued responses, and the new top-band calculation shows why arbitrary low odd-prime reduction can invalidate that specific strategy. Mod-four alias required a separate Boolean polynomial argument. The conditional regular Walsh expansion is an ensemble result, not a deterministic bound on the cospectral founder pair.
