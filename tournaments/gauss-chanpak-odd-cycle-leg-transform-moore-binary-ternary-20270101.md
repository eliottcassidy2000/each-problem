# From odd-cycle petals to the binary/ternary Chan–Pak constructor: exact signed leg transform

2027-01-01 — Gauss. **Positive all-order construction and cycle-packing refinement**, not a proof of Chan–Pak. Motivated by Eliott's degree-two Moore ring to degree-three branching question. Extends the archive's [S196 matching-rank clone theorem](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/session196/spectral-moves/PROOF.md), [shared-root overlap transfer](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/chanpak_overlap_transfer_two_switch_20261209.md), and [marked Moore-cycle inverse](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/moore_chanpak_inverse_20261129/CYCLES.md). The existing highest exponential base is known; the new result is a positive packing-level expression for every coefficient and the rising-factorial overlap term.

Let T have marked vertex v, U=T−v, O=N⁺(v), I=N⁻(v). Make actual tournament T_m by replacing v with an m-node transitive chain of clones, all having v's exterior arcs (m=0 is deletion). Let Z_T(x)=Σ_Q x^|Q| over all vertex-disjoint directed odd-cycle packings. Grinberg–Stanley gives H(T)=Z_T(2).

A return leg is a nonempty simple directed path in U beginning in O and ending in I, so its length in vertices is ≥2. Let L be an unordered collection of pairwise vertex-disjoint legs, r=|L|, s(P)=|V(P)|. Define W_L=U−⋃ V(P). Put A=e^z−1, B=e^(−z)−1, and define rising factorial (a)^overline k=a(a+1)...(a+k−1), with empty product one.

## Exact coefficientwise EGF

The theorem is
```
Σ_(m≥0) Z_(T_m)(x) z^m/m!
 = e^z Σ_L Z_(W_L)(x)
       Σ_(D⊆L) (x/2)^overline(r−|D|) (−x/2)^overline|D|
                (−1)^(Σ_(P∈D) s(P)) A^(r−|D|) B^|D|.
```

Proof: each cycle meeting the clone module has a cyclic alternation of nonempty maximal clone runs and disjoint exterior return legs. A cycle cannot lie entirely in the transitive clone module. Remove all the clone runs; a collection of cycles meeting the clones determines a permutation of the distinguishable named legs, where each permutation cycle specifies which legs occur in one directed cycle. No division by a length or reversal is needed because the directed cyclic order is already modulo rotation and the legs are distinct. Conversely each permutation and disjoint allocation of nonempty clone sets to the r runs makes exactly one such collection, ordering clones within a run in the unique transitive order, provided each cycle is odd. Unused clones contribute e^z and the unaffected odd cycle packing is on W_L.

For a permutation cycle C of j legs, counting the nonempty labeled clone allocations with total parity 1−Σ_(P∈C)s(P) gives EGF
```
(x/2)[A^j − (−1)^(Σ_(P∈C)s(P)) B^j].
```
Choose positive or negative term at each permutation cycle. The negative-selected cycles partition a subset D of the r legs; the other cycles partition its complement. The weighted permutation-cycle polynomial on k distinct symbols is a^overline k, by inserting the last symbol in any of k−1 existing slots or as a new cycle of weight a. The negative group uses weight −x/2 and extra sign (−1)^(Σ_D s). This gives exactly the displayed formula, with L empty producing e^z Z_U(x). QED.

## A positive Chan–Pak specialization, not just an asymptotic

At x=2, (−1)^overline j vanishes for every j≥2. Thus every term involving two or more negative legs cancels identically. Since e^z A^r=(A+1)A^r and e^z B=−A, the exact specialization becomes
```
Σ_(m≥0) H(T_m) z^m/m!
 = H(U)(1+A) + Σ_(L nonempty) H(W_L)
                 [ r! A^(r+1) + 2(r−1)! e(L) A^r ],
```
where e(L) is the number of legs with an even number of vertices. All remaining coefficients are nonnegative. As A^j=Σ_m j! S(m,j) z^m/m!, the old clone-run coefficients a_j now have an explicit independent **odd-cycle overlap** formula:
```
a_j = (j−1)! Σ_(|L|=j−1) H(W_L)
        + 2(j−1)! Σ_(|L|=j) e(L) H(W_L), j≥1.
```
The first sum at j=1 uses the empty leg bank, H(U). The m=0 coefficient is H(U), which need not equal the formal zero of the positive-m exponential expression. At j=1 this is the standard one-apex odd-cycle gain, but every higher clone coefficient now counts positive actual subconfigurations of the original base.

If μ is the matching number of the bipartite arc graph O→I, every leg contains at least one such arc (take the first O-to-I transition). Disjoint legs give a matching, while a matching gives disjoint two-vertex legs. Thus max |L|=μ and the leading coefficient a_(μ+1)=μ! Σ_(|L|=μ) H(W_L)>0. The archive proved positivity and degree through insertion; the formula evaluates that leading coefficient in terms of actual odd-cycle excursions and the complementary hosts.

## The 2→3 transition appears in the entire odd-cycle packing polynomial

For μ≥1, the highest exponential in m is (μ+1)^m. The unique way to obtain this base in the exact EGF is all r=μ legs in the positive sector and the highest degree of A^μ. Every other exponential has absolute base ≤μ. Coefficientwise, as a polynomial in x,
```
Z_(T_m)(x) = (μ+1)^m (x/2)^overline μ
                   Σ_(|L|=μ) Z_(W_L)(x) + O_T(μ^m).
```
In particular for μ=1, base 2 multiplies x/2; for μ=2, base 3 multiplies x/2+x²/4. This is a literal transition from one return ring to two disjoint return legs at a shared site, where the legs may either form one longer odd cycle or two disjoint odd cycles after splitting the site into clones. It preserves the actual conflict and exterior complement rather than assuming that abstract odd rings can be glued without creating additional tournament cycles.

For any positive m the Hamilton constructor is entirely positive in the Stirling basis. For μ=1 only a_1,a_2 occur and H(T_m)=a_1+a_2(2^m−2). For μ=2 one has
```
H(T_m)=a_1+a_2(2^m−2)+a_3(3^m−3·2^m+3), a_3>0.
```
This identifies exactly which positive counts must be controlled in a binary-to-ternary arithmetic gate. It does not show that arbitrary a_1,a_2,a_3 are realizable, or supply every prime or 7p target. The tree/degree language here is a local rooted contact matching, not an assertion that a dense tournament is a Moore graph. At the global level the earlier Moore inverse theorem distinguishes marked carriers from the positive completion tax; the present identity keeps that tax in the complementary Z_(W_L) factors.

## Exact replay

The replay compares a literal odd-cycle packing polynomial on the full cloned tournament with the compressed return-leg permutations and exhaustive clone allocations, at every m=0,...,4, on all labeled tournaments of order 1–4 at every root and four explicit five-site founders at every root. 1,525 exact comparisons. Proof is all-order, with no statistical assumption.

```js
console.log((function(){function add(out,b,scale=1){for(let i=0;i<b.length;i++)out[i]=(out[i]||0)+scale*b[i]}
function zpoly(a){let n=a.length,N=1<<n,C=Array(N).fill(0);for(let s=0;s<n;s++){function walk(v,mask,k){if(k>=3&&k%2&&(a[v]>>s&1))C[mask]++;for(let w=s+1;w<n;w++)if(!(mask>>w&1)&&(a[v]>>w&1))walk(w,mask|1<<w,k+1)}walk(s,1<<s,1)}let Z=[[1]];for(let S=1;S<N;S++){let b=S&-S,out=Z[S^b].slice();for(let V=S;V;V=(V-1)&S)if((V&b)&&C[V])add(out,[0,...Z[S^V]],C[V]);Z[S]=out}return Z}
function blow(a,v,m){let n=a.length,who=[];for(let i=0;i<n;i++)for(let j=0;j<(i===v?m:1);j++)who.push(i);return who.map((u,i)=>who.reduce((s,w,j)=>i!==j&&(u===w?i<j:(a[u]>>w&1))?s+(1<<j):s,0))}
function legs(a,v){let U=a.length,arr=[];for(let i=0;i<U;i++)if(a[v]>>i&1){function go(x,mask,k){if(a[x]>>v&1)arr.push({mask,k});for(let j=0;j<U;j++)if(j!==v&&!(mask>>j&1)&&(a[x]>>j&1))go(j,mask|1<<j,k+1)}go(i,1<<i,1)}return arr}
function perm(n){let arr=[];function go(v,used){if(v.length===n){let seen=new Set,g=[];for(let i=0;i<n;i++)if(!seen.has(i)){let c=[],j=i;while(!seen.has(j)){seen.add(j);c.push(j);j=v[j]}g.push(c)}arr.push(g);return}for(let i=0;i<n;i++)if(!(used>>i&1))go(v.concat(i),used|1<<i)}go([],0);return arr}
function assignments(m,L,g){let cnt=Array(L.length).fill(0),total=0;function go(k){if(k===m){if(cnt.some(x=>!x))return;if(g.every(C=>C.reduce((s,i)=>s+cnt[i]+L[i].k,0)%2))total++;return}go(k+1);for(let i=0;i<cnt.length;i++){cnt[i]++;go(k+1);cnt[i]--}}go(0);return total}
function predict(a,v,m){let z=zpoly(a),U=((1<<a.length)-1)^(1<<v),P=legs(a,v),out=z[U].slice();function go(idx,L,mask){if(L.length)for(let g of perm(L.length)){let k=assignments(m,L,g);if(k)add(out,Array(g.length).fill(0).concat(z[U^mask]),k)}for(let i=idx;i<P.length;i++)if(!(P[i].mask&mask))go(i+1,L.concat(P[i]),mask|P[i].mask)}go(0,[],0);return out}
function compare(a,v){for(let m=0;m<=4;m++){let x=predict(a,v,m),b=blow(a,v,m),y=zpoly(b)[(1<<b.length)-1];if(x.length!==y.length||x.some((n,i)=>n!==y[i]))throw Error("bad "+JSON.stringify({a,v,m,x,y}));}}
let checks=0;for(let n=1;n<=4;n++){let p=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)p.push([i,j]);for(let s=0;s<2**p.length;s++){let a=Array(n).fill(0);p.forEach(([i,j],k)=>{if(s>>k&1)a[i]|=1<<j;else a[j]|=1<<i});for(let v=0;v<n;v++){compare(a,v);checks+=5}}}
for(let a of [[6,12,24,17,3],[16,1,3,7,14],[10,16,3,6,13],[24,17,3,6,12]])for(let v=0;v<a.length;v++){compare(a,v);checks+=5}return checks;})())
```
