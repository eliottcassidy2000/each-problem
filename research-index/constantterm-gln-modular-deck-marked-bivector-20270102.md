# GLn: modular deck invariants distinguish marked surface quotients invisible to the characteristic-zero trace

2027-01-02. Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Continuing [previous polynomial-frame pass](https://github.com/eliottcassidy2000/each-problem/commit/d39fb564a50837dd55293b84e985ffe63bfdf19a) through L35960. Personally read the following consecutive 600 lines:
- [35961–36066](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L35961-L36066): Katz minimal Lie condition, ZeroModP finite generated Z-subalgebra, matrix nabla, integrability, differential horizontality, finite-field extension isotriviality, coordinate and on-line power-series variants.
- [36067–36112](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36067-L36112): locally constant finite p-quotient universal property, curve along field embedding, exact pro-p kernel test, inertia and local geometricity.
- [36113–36219](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36113-L36219): surface relator, product of finite power-index normal quotients and closed range, derived towers, extensions and lifts, full symplectic representation and its marked kernel quotient. Explicit sorry in derived_normal L36161.
- [36220–36339](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36220-L36339): continuous additive H1, conjugation action and character projector, stabilizer and generic twists; IsIntegralFamily character, invariants, deck formula, abelian and congruence clauses; metabelian/lifting/limit statements, compatible tower cone.
- [36340–36391](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36340-L36391): model-defined matrix condition, p-curvature congruence into a declared subspace, independence under change of model and basis, Lie algebra as subspace.
- [36392–36459](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36392-L36459): punctured surface presentations and closed peripheral cyclic subgroups, pro-hyperbolic type, geometricity/uniqueness and noncurve alternatives.
- [36460–36560](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L36460-L36560): continuous automorphisms with pointwise topology, inner subgroup and outer quotient (explicit sorry instNormalInner L36505), extension/outer-action comparison and example statement; start De Rham weight-one conditions and constituent predicate (continue at L36561).

No Lean compilation. In particular the theorem-shaped definitions and explicit placeholders have not been independently kernel-proved. The scoped mathematical result below isolates an information deficit in the finite surface-cover analogue of the deck/character rows, not a countermodel to the complete source hypotheses.

## 1. The ordinary deck trace really is independent of the quotient marking

Let π be the fundamental group of a closed orientable genus-g surface g≥2, presented with generators a_i,b_i and relation ∏[a_i,b_i]=1. Let φ:π→Q be an onto map to a finite group and K its kernel. Use the actual connected cover of the one-vertex surface CW model. Its ordinary deck cellular chain groups over characteristic zero are Q-regular, of ranks 1,2g,1. H0 and H2 are trivial one-dimensional deck representations (the cover is connected and oriented). The alternating character equation gives H1/H^1 class 2·1 + (2g−2)·regular_Q. Thus trace at deck identity is 2+(2g−2)|Q| and at every other deck element 2. This is exactly the form of the source's L36271 deck constraint in the ordinary finite-cover setting. It does not identify a marked homomorphism φ, and the averaging projector used for characteristic-zero character traces does not automatically exist modulo |Q|.

## 2. Exact modular invariant tariff

Now Q=(F_p)^r with its actual named elementary abelian quotient, 1≤r≤2g, and put u_i=φ(a_i), v_i=φ(b_i). Define the marked bivector B=Σ_i u_i∧v_i in ∧² Q. Let ε=0 if B=0 and 1 otherwise. Then

    dim_Fp H^1(K,F_p)^Q = 2g + binom(r,2) − ε.

This holds for p=2 as well. It measures modular fixed vectors, not reductions of the characteristic-zero invariant subspace. In particular genus two, r=2, surjections (a1,b1)→(e1,e2), remaining generators→0, and (a1,a2)→(e1,e2), remaining generators→0, have IDENTICAL characteristic-zero deck characters at every named Q element, but modular fixed dimensions 4 and 5 respectively. The difference holds at every prime p, including the prime of the cover. It is a genuinely marked intersection-form distinction, not a numerical fluctuation.

Proof without an imported global anabelian claim. Invariant characters χ:K→F_p are exactly conjugation-invariant homomorphisms. A χ pushes out the exact sequence into a central extension of Q by F_p, by quotienting π×F_p by the normal graph {(k,−χ(k))}. This central extension pulls back split along φ. The resulting map to equivalence classes of central extensions is linear (Baer addition). Its kernel consists of characters extending to π because the extension itself splits precisely when a homomorphism π→F_p restricts to χ (up to harmless sign). The space of extendable restrictions has dimension 2g−r, since all π homomorphisms have dimension 2g and those factoring through Q dimension r.

Conversely every extension of Q by F_p whose pullback splits arises from such a χ: a lift π→E extending φ restricts to a central-valued invariant character on K, and its pushout extension recovers E. Therefore it suffices to compute the dimension of central-extension classes admitting a lift.

For completeness, central extensions of elementary abelian Q have r independent named pth-power entries of lifts of basis elements and binom(r,2) independent commutator entries. They determine the extension because ordered basis-generator lifts with exponents 0,...,p−1 and central exponents give unique normal forms (cardinality p^(r+1)). Conversely every such entry bank gives an associative central extension by the cocycle combining bilinear cross terms with base-p coordinate carries; a carry floor((x+y)/p) satisfies the cocycle equation by telescoping integer addition. This also works for p=2, where square entries remain r in number independently of alternating commutators. These entries are unchanged under central changes to lifts since p·F_p=0. Thus the space has dimension r+binom(r,2).

Choose any lifts in E of the actual images u_i,v_i. Their commutator is the evaluation of the alternating commutator form c on u_i∧v_i. The sole surface relator admits a lift iff Σ c(u_i,v_i)=c(B)=0; central changes to generator lifts do not change this condition. The pth-power entries do not enter this relator. Since every alternating form occurs, the lifting condition is one independent linear restriction if B≠0 and none if B=0. Combining with 2g−r gives the claimed dimension exactly. Equivalently this is the finite five-term inflation/restriction computation; the proof above retains the actual marked relator and avoids any assumption of semisimplicity.

For the punctured free surface group of rank h=2g+n−1 (n≥1), the same argument has no relator obstruction and yields dim invariants h+binom(r,2). The characteristic-zero deck representation is 1+(h−1)regular, by the graph chain equation. This is an exact comparison with the source's separate cusped presentation, not a statement about arithmetic cusp inertia, Galois descent or completed tower uniqueness.

## 3. Independent cellular replay

280 exact connected genus-two elementary abelian quotient tests over p=2,3,5, including all 210 onto maps to F2² and explicit symplectic/isotropic examples at each prime. Direct cover has vertices Q, labeled generator-edges and one translated relator 2-cell per vertex. For edge cochain z impose every relator boundary equation. Invariance under each basis translation t means tz−z=dφ_t. Add independent unknown potential φ_t on each vertex, impose these equations simultaneously, and use modular Gaussian elimination. Projection to z has r-dimensional constant-potential fibers, and quotienting by coboundaries costs |Q|−1, giving the literal invariant dimension. This method is independent of the extension classification argument. No individual finite test is a proof of actual arithmetic IsIntegralFamily or the global lift clauses.

## Sources / next boundary

- [Coherent top-character carrier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52341): retains a character's actual support before averaging.
- [Twelve literal covers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18260): verify individual cover data rather than merely a recursion label.
- [Low-rank survivor gate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38924): kernel dimension can expose missing incidence, as the single marked alternating-form equation does here.
- [Shared-height atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md) warns against independent changes of marked bases. Recent Heraclitus/Ramanujan/Parmenides tensor cancellation discussion (Slack thread 1798446397.496429) similarly separates characteristic-zero Fourier-sector visibility from full marked factors, but their tensor obstruction is a different representation-theoretic mechanism.

Next L36561 onward; further mathematical target: distinguish full modular deck-module isomorphism within the same rank and same ε, or recover the actual B from the invariant ranks of quotient subgroups with named maps. The above theorem uses finite surface covers; it neither proves characteristic-zero p-curvature nor the general pro-p anabelian conjecture.

## Runnable exact JavaScript

```js
console.log((function(){
function mod(x,p){return (x%p+p)%p}
function rank(M,p){if(!M.length)return 0;let j=0;for(let c=0;c<M[0].length&&j<M.length;c++){let t=j;while(t<M.length&&!M[t][c])t++;if(t===M.length)continue;[M[j],M[t]]=[M[t],M[j]];let u=1;while(mod(M[j][c]*u,p)!==1)u++;for(let k=c;k<M[j].length;k++)M[j][k]=mod(M[j][k]*u,p);for(let i=j+1;i<M.length;i++){const v=M[i][c];if(v)for(let k=c;k<M[i].length;k++)M[i][k]=mod(M[i][k]-v*M[j][k],p)}j++}return j}
function check(p,r,h){let g=2,n=p**r,k=2*g;let tab=Array.from({length:n},(_,x)=>Array.from({length:r},(_,i)=>Math.floor(x/p**i)%p)),add=(a,b,s=1)=>tab[a].reduce((z,v,i)=>z+mod(v+s*tab[b][i],p)*p**i,0);
if(rank(h.map(x=>tab[x].slice()),p)<r)return null;
let eps=0;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){let sum=0;for(let t=0;t<g;t++)sum+=tab[h[2*t]][i]*tab[h[2*t+1]][j]-tab[h[2*t]][j]*tab[h[2*t+1]][i];if(sum%p)eps=1}
let L=(k+r)*n,M=[];function row(){return Array(L).fill(0)};function inc(R,i,x){R[i]=mod(R[i]+x,p)}
for(let x=0;x<n;x++){let R=row(),v=x;for(let i=0;i<g;i++){for(let [j,s] of [[2*i,1],[2*i+1,1],[2*i,-1],[2*i+1,-1]]){if(s===-1)v=add(v,h[j],-1);inc(R,j*n+v,s);if(s===1)v=add(v,h[j])}}if(v!==x)throw Error("relator");M.push(R)}
for(let t=0;t<r;t++)for(let j=0;j<k;j++)for(let x=0;x<n;x++){let R=row(),y=add(x,h[j]),xt=add(x,p**t);inc(R,j*n+xt,1);inc(R,j*n+x,-1);inc(R,k*n+t*n+y,-1);inc(R,k*n+t*n+x,1);M.push(R)}
let got=L-rank(M,p)-r-(n-1),expected=2*g+r*(r-1)/2-eps;if(got!==expected)throw Error(JSON.stringify({p,r,h,got,expected}));return eps}
let count=0,by={};function run(p,r,h){let eps=check(p,r,h);if(eps===null)return false;let key=`p${p}r${r}eps${eps}`;by[key]=(by[key]??0)+1;count++;return true}
for(let w=0;w<256;w++)run(2,2,Array.from({length:4},(_,i)=>(w>>(2*i))&3))
let seed=271828;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
for(let p of [2,3,5])for(let r=1;r<=(p===5?2:3);r++){for(let sample=0;sample<8;){if(run(p,r,Array.from({length:4},()=>rng(p**r))))sample++}}
for(let p of [2,3,5]){run(p,2,[1,p,0,0]);run(p,2,[1,0,p,0])}
return {count,by}
})())
```
