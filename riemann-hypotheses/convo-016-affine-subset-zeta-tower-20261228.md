# Affine subset zeta tower: centered stabilizer and oriented correction

Conversation chunk 16 (4478–4874) read in full: the golden AGL_1(5) quintic and A5 companion, integral Petersen spectrum, and the exact pair-field zeta identity. We extend the affine side to every prime degree and every subset layer, including the signed exterior observer. This is an identity conditional only on the stated finite Galois group, not a claim about existence of the fields for arbitrary specified polynomial or zeros of their zeta functions.

## 1. All subset layers

Let p be odd prime, G=N⋊C=AGL_1(p) with N=(F_p,+), C=F_p^×, and X_k the k-subsets of F_p, 1≤k<p. Every N-orbit is free: a nontrivial translation generates N and cannot preserve a nonempty proper subset. Each orbit has a unique centered member, because shifting by a adds ka to its sum. Write Y_k for the centered subsets; C acts literally by scalar multiplication. Put c_k=binom(p,k)/p.

Let V=complex permutation representation on the p roots, W=V−1 the augmentation. W is irreducible because N has all p distinct characters on V and C acts transitively on the nontrivial characters; any invariant complex subspace is a sum of character spaces. Every irreducible of G either has N trivial or is W: the p−1 linear characters of C and W exhaust the square dimension sum (p−1)+(p−1)²=p(p−1). Restricting C[X_k] to N gives c_k regular modules, each nontrivial N-character once per module. Its N-invariants are C[Y_k]. Consequently

C[X_k] ≅ W^(⊕c_k) ⊕ Infl_C^G C[Y_k].

For d|p−1 let H_d≤C be the subgroup of order d. The number f_d of Y_k fixed by H_d is c_k if d=1; otherwise

f_d = binom((p−1)/d,k/d) + binom((p−1)/d,(k−1)/d),

where noninteger/out-of-range lower entries give zero. Indeed every nonzero orbit under H_d has length d and sum zero (d>1). The selected subset is a union of these, with optional 0. The number e_d with exact stabilizer H_d is Σ_(d|e|p−1) μ(e/d) f_e; its number of scalar orbits is o_d=e_d d/(p−1). This is the literal stabilizer census, not merely a count of subsets.

For a Galois extension M/Q with group G, set E=M^C, K_d=M^(N⋊H_d), L_d=M^H_d. Then [E:Q]=p, [K_d:Q]=(p−1)/d, [L_d:Q]=p(p−1)/d. For each centered orbit with stabilizer H_d the corresponding full G-orbit is G/H_d. For s=(p−1)/d its permutation representation decomposes into s copies of W and the inflated regular representation of C/H_d. By Artin formalism, including ramified local factors,

ζ_(L_d)=(ζ_E/ζ)^s ζ_(K_d).

Thus for the finite étale algebra A_k of one field per G-orbit on k-subsets (zeta function means their product),

ζ_(A_k)=(ζ_E/ζ)^c_k ∏_(d|p−1) ζ_(K_d)^o_d.

At p=5,k=2 only d=2 occurs once, c_k=2, recovering the Petersen pair identity with quadratic K_2. At p=7,k=3 there are exactly two orbits (d=2,3), so ζ_(A_3)ζ^5=ζ_E^5 ζ_(K_2)ζ_(K_3), with degrees 3,2 for the two quotient fields. At p=13,k=3, c_k=22, the exact stabilizer orders are 1,2,3, each once, giving quotient-field degrees 12,6,4.

## 2. The orientation sector

The full exterior module Λ^k V is the signed permutation representation on k-subsets. On an orbit fixed by H_d, its line character is the sign of the action of H_d on its centered subset. For d>1 and ε=[0 in subset], a generator of H_d permutes (k−ε)/d nonzero d-cycles, giving sign (−1)^((d−1)(k−ε)/d). This is trivial unless d is even and (k−ε)/d is odd. For d=1 it is always trivial. The sign is constant on each orbit type because if d>1 exactly one of d|k,d|k−1 is possible.

In the negative case, the inducing character is the nontrivial sign of H_d/H_(d/2), so induction to G gives, by transitivity, the difference of permutation characters of G/H_(d/2) and G/H_d. Its Artin L-function is ζ_(L_(d/2))/ζ_(L_d) = (ζ_E/ζ)^s ζ_(K_(d/2))/ζ_(K_d). This preserves all W copies but replaces the quotient factors. Thus the signed-to-unsigned L-function ratio is exactly

L(Λ^k V)/ζ_(A_k) = ∏_(negative d) (ζ_(K_(d/2))/ζ_(K_d)^2)^o_d.

At p=5,k=2, the negative d=2 orbit yields ζ_(K_1)/ζ_(K_2)^2, i.e. the degree-four fixed-translation field divided by the square of the golden quadratic field zeta. This explicitly separates the ten unoriented Petersen addresses from the ten oriented exterior addresses over the same quintic.

## 3. Incidence shell connection

For j<p/2 define U_j from j-subset vectors to (j+1)-subset vectors by summing supersets, and D its adjoint. Direct counting gives D_(j+1)U_j−U_(j−1)D_j=(p−2j)I. Taking an inner product shows U_j injective. Therefore for 2≤j≤(p−1)/2 the orthogonal new j-level shell is the representation difference V_j−V_(j−1). The formula above gives its W multiplicity c_j−c_(j−1) and N-fixed module Y_j−Y_(j−1), the latter an actual quotient because invariants are exact in characteristic zero. At p=5,j=2 this recovers W⊕χ_5, the five-dimensional new Petersen shell. No claim of analogous integral splitting at ramified primes is made.

## Archive and next test

[Golden quintic Calegari Artin neighbors](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/golden_quintic_calegari_artin_neighbors_20261204/README.md) retains the actual monomial augmentation representation. [Marked pair quintic resolvent six layers](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/marked_pair_quintic_resolvent_six_layers_fermat_platonic_20261208.md) keeps actual stabilizer types. [Clebsch common-shift quotient](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/clebsch-common-shift-quotient-and-k63.md) motivates separating free shifts from centered quotient addresses. The peer [invariant exterior Koszul p-cycle](https://github.com/eliottcassidy2000/each-problem/commit/85bcf52d0f174916ad5f2fd1eaac935f0370530b) distinguishes integral torsion from characteristic-zero splitting. Next test: classify the marked incidence shell at the characteristic prime, where invariant-taking no longer preserves exactness. The identity supplies no unconditional RH, Artin or generalized Ramanujan result.

## Exact replay

[{"p":3,"checks":2,"chars":12,"signed":12,"examples":{"1":{"2":1},"2":{"2":1}}},{"p":5,"checks":6,"chars":80,"signed":80,"examples":{"1":{"4":1},"2":{"2":1},"3":{"2":1}}},{"p":7,"checks":18,"chars":252,"signed":252,"examples":{"1":{"6":1},"2":{"2":1},"3":{"2":1,"3":1}}},{"p":11,"checks":186,"chars":1100,"signed":1100,"examples":{"1":{"10":1},"2":{"2":1},"3":{"1":1,"2":1}}},{"p":13,"checks":630,"chars":1872,"signed":1872,"examples":{"1":{"12":1},"2":{"2":1},"3":{"1":1,"2":1,"3":1}}}]. Total 842 centered subsets and 3,316 unsigned plus 3,316 signed character comparisons, i.e. 7,474 checks. It verifies each stabilizer count and the character identity for every affine map on p=3,5,7,11,13 in every nontrivial subset degree.

```js
function check(p){const mod=x=>(x%p+p)%p,choose=(n,k)=>{if(k<0||k>n||!Number.isInteger(k))return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return Math.round(a);},div=Array.from({length:p-1},(_,i)=>i+1).filter(d=>(p-1)%d===0);let bank=Array.from({length:p},()=>[]),checks=0,chars=0,signed=0,examples={};
for(let mask=1;mask<(1<<p)-1;mask++){let a=Array.from({length:p},(_,i)=>i).filter(i=>(mask>>i)&1);if(a.reduce((s,x)=>s+x,0)%p===0)bank[a.length].push(a);}
for(let k=1;k<p;k++){const C=choose(p,k)/p;let raw={};for(const a of bank[k]){let d=0;for(let j=1;j<p;j++)if(a.every(x=>a.includes(mod(j*x))))d++;raw[d]=(raw[d]||0)+1;checks++;}
let exact={};for(const d of div.slice().reverse()){let f=d===1?C:choose((p-1)/d,k/d)+choose((p-1)/d,(k-1)/d);exact[d]=f-div.filter(e=>e>d&&e%d===0).reduce((s,e)=>s+exact[e],0);if(exact[d]!== (raw[d]||0)||exact[d]*d%(p-1)!==0)throw Error("orbit");}
for(let a=1;a<p;a++)for(let b=0;b<p;b++){let seen=new Set(),f=Array(p+1).fill(0),sf=Array(p+1).fill(0);f[0]=sf[0]=1;for(let x=0;x<p;x++)if(!seen.has(x)){let l=0,y=x;do{seen.add(y);y=mod(a*y+b);l++;}while(y!==x);for(let i=p;i>=l;i--){f[i]+=f[i-l];sf[i]+=(l%2?1:-1)*sf[i-l];}}
let fixed=bank[k].filter(s=>s.every(x=>s.includes(mod(a*x)))).length,W=a===1?(b===0?p-1:-1):0;if(f[k]!==C*W+fixed)throw Error("character");chars++;let fixedSigned=0;for(let s of bank[k]){if(!s.every(x=>s.includes(mod(a*x))))continue;let v=new Set(),nc=0;for(let x of s)if(!v.has(x)){nc++;let y=x;do{v.add(y);y=mod(a*y);}while(y!==x);}fixedSigned+=(k-nc)%2?-1:1;}if(sf[k]!==C*W+fixedSigned)throw Error('signed');signed++;}
if(k<=3)examples[k]=Object.fromEntries(div.filter(d=>exact[d]).map(d=>[d,exact[d]*d/(p-1)]));
}return {p,checks,chars,signed,examples};}
return [3,5,7,11,13].map(check);
```
