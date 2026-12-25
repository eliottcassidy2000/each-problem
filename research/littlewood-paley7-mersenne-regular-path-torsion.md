# Paley(7) all-degree regular path homology and a Mersenne torsion realization
Transfer 490, source [Opus S70, March 13](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), index 226. The later [convention audit](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/02-court/active/CASE-path-homology-regularity-convention.md) correctly distinguished self-avoiding paths from standard GLMY regular paths (nonconsecutive repeats allowed). We now prove all degrees of the regular Paley(7) case, not merely the finite audit. There is also a sparse circulant realization of arbitrary odd cyclic torsion. This is an independent repository proof; no external priority claim. Definition context: [GLMY](https://arxiv.org/abs/1207.2834), [Tang–Yau circulant symbol matrices](https://arxiv.org/abs/2602.04140).

## Theorem

Let r≥3, n>1 divide M=2^r−1, c=M/n. Let s_i=2^i mod n, 0≤i<r. Assume these are distinct and nonzero, and all unordered sums s_i+s_j, i<j, are distinct, nonzero and outside S={s_i}. Use arcs v→v+s_i on Z/n. This is an oriented strongly connected digraph (step 1 generates). Then with **regular** GLMY paths,

- Ω_d is free of rank n binom(d+r−1,r−1) for all d≥0.
- Integral H_0=Z, H_{2j−1}=Z/c for j≥1, H_{2j}=0 for j≥1.
- Over a field of characteristic p, every positive-degree Betti number is 1 if p divides c and 0 if not.
- In particular Paley(7), r=3,n=7,c=1, has Ω_d rank 7 binom(d+2,2) and H_d=0 for every d>0 in every characteristic, including 7. This is not the self-avoiding homology and does not assert path-homotopy contractibility.

## Rooted skew normal form

An allowed path is its starting vertex and a word in the r steps. Deleting an interior vertex merges consecutive steps. Two equal steps merge to the next step s_(i+1), with wrap at r; two distinct steps merge to a nonzero forbidden step. By the pair-sum assumptions, the latter forbidden face has exactly two allowed preimages, with the same deletion index: interchange the two consecutive distinct steps. This remains true at all degrees because distant repeats are allowed, and no other gap is forbidden. Endpoint deletions are allowed. The coefficients of an Ω-chain are therefore alternating under adjacent swaps of distinct letters, and uniquely determined by one sorted word for each multiset and root. These equations have only unit pivots: even in characteristic two they become equality, not a loss of rank. Equivalently the cochain module dual to Ω has a basis of sorted monomials in x_i with x_i x_j=−x_j x_i for i≠j, and no square relation. This is the quotient by the adjacent-swap relations, not merely a count of local faces.

Put z_i=x_i², degree 2. These squares are central in the constant-coefficient algebra. As a module this skew polynomial algebra equals the polynomial ring in z tensored with the exterior basis of the e_i=x_i (each occurring at most once). Write w_i for exterior multiplication, ι_i for contraction; left multiplication by x_i is w_i+z_i ι_i.

Let R=Z[g]/(g^n−1), acting on functions on the starting vertex by (g f)(v)=f(v+1). It is a free rank-one R module, with one vertex delta function as generator. This is a module identification, not pointwise multiplication in R. All cochains are thus R[z_0,…,z_(r−1)] times the exterior basis. Constant invariant one-step cochains satisfy, by the three faces of a two-step path,
`d x_i=2z_i−z_(i−1)`,
where i−1 is cyclic. The first and last faces of distinct steps cancel in the quotient; equal steps supply exactly the doubled coefficient, and the middle face reads the previous doubling step. Constant-coefficient concatenation has the usual graded derivation identity by the boundary formula, so d z_i=0. On a root function f with empty word, df=Σ_i (g^(2^i)−1) f x_i. The same first-face shift gives d(fm)=df·m+f dm. Consequently the full differential in the exterior presentation is
```
D = Σ_i A_i w_i + Σ_i B_i ι_i,
A_i=g^(2^i)−1,
B_i=(1+g^(2^i))z_i−z_(i−1).
```
In particular Σ_i A_iB_i=0 by cyclic telescoping. This is the entire root-moving differential, not a Fourier approximation.

## Integral unimodular elimination: the winding survives

Let u_i=1+g+⋯+g^(2^i−1), so A_i=(g−1)u_i, u_0=1. Replace exterior e_0 by e'_0=Σ_i u_i e_i and retain e_1,…,e_(r−1). This is a unimodular change over R. The wedge part is then (g−1)w'_0, while the coefficient of ι'_0 is Σ_i u_i B_i. The other contraction coefficients remain B_i for i>0. Since u_(i+1)=u_i(1+g^(2^i)), all intermediate terms telescope:
```
Σ_i u_i B_i=(1+g+⋯+g^(2^r−1)−1)z_(r−1)
             =c N z_(r−1),  N=1+g+⋯+g^(n−1).
```
Here the sum before subtracting 1 has 2^r terms; after subtracting 1 there are M terms, exactly c whole norm sums in R because g^n=1.

Next change polynomial variables to z=z_(r−1), y_i=B_i (i=1,…,r−1). Starting at z_(r−1), solve z_(i−1)=(1+g^(2^i))z_i−y_i backwards. This is again integral and invertible, no division by n or by any integer.

The differential is therefore
`(g−1)w'_0+cNz ι'_0 + Σ_{i>0} y_i ι'_i`.
Each last factor is the elementary complex R[y_i]⊗Λ(e_i) with d(e_i y_i^j)=y_i^(j+1), d(y_i^j)=0. It splits as R in degree zero and contractible unit pairs. Tensoring these explicit contractions deletes r−1 factors, over Z and over every coefficient ring. We are left with rank one over R in every degree:
```
R --g−1--> R --cN--> R --g−1--> R --cN--> R --> …
```
The former arrows are even-to-odd, the latter odd-to-even. Over Z, ker(g−1)=ZN, im N=ZN and ker N=(g−1)R. This gives H^0=Z, H^(2j)=Z/c and H^(2j−1)=0 for j≥1. By the universal coefficient theorem for a degreewise finite free complex, or directly dualizing the unit splits and periodic chain, H_(2j−1)=Z/c and H_(2j)=0. Over a field, cN is zero iff p|c; the rank of N is one even when p|n. This proves the characteristic claim and the absence of hidden 7-torsion in Paley(7). The invariant-coefficient subcomplex alone, however, retains torsion Z/M in positive even degrees: taking only invariants substitutes g=1, leaving alternating 0 and c n=M. Thus even for c=1 one must not infer the mod-p full complex from just its invariant block.

## Mersenne family: realize every odd c

For n=M and r≥3, uniqueness is immediate from binary one- and two-bit words; all assumptions hold. For a given odd integer c>1 use d=ord_c(2), r any positive multiple of d with r>4d, and n=(2^r−1)/c. We prove all assumptions by a binary cyclic cut count.

On r-bit words representing residues modulo M, let the transition count be the number of adjacent unequal pairs around the ring. Adding or subtracting one power of two changes it by at most 2. Addition carries across a consecutive run of ones, changes that run to zeros and the terminating zero to one. The internal change still has one transition, or none for a run of length zero, and just the two boundary edges can alter the total. Wrap uses end-around carry because 2^r=1 mod M; if the result is all ones, replace it by zero, which has the same zero transition count. Subtraction is the inverse operation. Thus a residue obtained by at most four signed powers of two has at most eight cyclic transitions.

A nonzero multiple k n mod M, 1≤k<c, has binary word consisting of r/d identical d-bit blocks, representing k(2^d−1)/c. This block is strictly between 0 and 2^d−1, hence nonconstant. Its circular transition count is at least 2r/d>8. Therefore a relation involving at most four signed powers that vanishes modulo n already vanishes modulo M. And in the latter modulus distinct one- and two-bit supports are literally distinct, with none zero. This simultaneously proves distinctness of steps, absence of zero, and the required pair-sum exclusions, for every such r. Consequently **every odd cyclic torsion order c occurs in every positive odd degree on an explicit finite strongly connected oriented circulant digraph**. This is not a tournament construction except the Paley(7) case; the sparse digraphs are essential to the theorem.

Small examples much below the sufficient r>4d threshold are n=85,r=8,c=3; n=73,r=9,c=7. Their field Betti switches occur at characteristic 3 and 7, respectively. The c=1 n=15,r=4 graph is acyclic in positive degrees. This recasts the hidden norm defect as a literal winding, with no homology conjecture about arbitrary tournaments.

## Exact replay

The following independently inserts the three types of faces into literal allowed step words, reduces the sorted-word signs, and computes the full cochain ranks mod p (not just the reduced periodic model). It verifies 78 degree/field results, including Paley(7) through degree 8 over F2,F3,F7,F101, n85 and n73 through degree 2, and n15 through degree 5.

```js

function build(n,r){let S=Array.from({length:r},(_,i)=>Number((1n<<BigInt(i))%BigInt(n)));let P=new Set;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++){let t=(S[i]+S[j])%n;if(!t||S.includes(t)||P.has(t))throw Error("pair defect");P.add(t)}return S}
function words(r,d){let a=[];function rec(w,i){if(w.length===d){a.push(w);return}for(let j=i;j<r;j++)rec([...w,j],j)}rec([],0);return a}
function mat(n,r,d){const S=build(n,r),W=words(r,d),V=words(r,d+1),map=new Map(V.map((x,i)=>[x.join(","),i])),rows=n*V.length,cols=[];for(let x=0;x<n;x++)for(let w of W){let out=new Map;function add(y,v,s){for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)if(v[i]>v[j])s=-s;v.sort((a,b)=>a-b);let k=y*V.length+map.get(v.join(","));out.set(k,(out.get(k)||0)+s)}for(let t=0;t<r;t++){add((x+n-S[t])%n,[t,...w],1);add(x,[...w,t],d%2?1:-1)}for(let i=0;i<d;i++){let t=(w[i]+r-1)%r;add(x,[...w.slice(0,i),t,t,...w.slice(i+1)],i%2?1:-1)}cols.push(out)}return {rows,cols}}
function rank(M,p){let piv=new Map;const mod=x=>(x%p+p)%p;let inv=[0,1];for(let a=2;a<p;a++)inv[a]=mod(-Math.floor(p/a)*inv[p%a]);for(let c of M.cols){let v=new Map([...c].map(([i,x])=>[i,mod(x)]).filter(([i,x])=>x));while(v.size){let j=Math.min(...v.keys()),t=v.get(j),w=piv.get(j);if(!w){for(let [k,x] of v)v.set(k,mod(x*inv[t]));piv.set(j,v);break}for(let [k,x] of w){let z=mod((v.get(k)||0)-t*x);if(z)v.set(k,z);else v.delete(k)}}}return piv.size}
let result=[],checks=0;for(let [n,r,maxD,primes,c] of [[7,3,8,[2,3,7,101],1],[85,8,2,[2,3,5,17],3],[73,9,2,[2,3,7,73],7],[15,4,5,[2,3,5],1]])for(let p of primes){let prev=0,betti=[];for(let d=0;d<=maxD;d++){let M=mat(n,r,d),a=rank(M,p),beta=M.cols.length-a-prev,expect=d===0?1:c%p===0?1:0;if(beta!==expect)throw Error([n,p,d,beta,expect]);betti.push(beta);prev=a;checks++}result.push([n,p,betti])}
console.log({checks,result})

```

Three archive lenses:
- [Cyclic binary disagreements](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/littlewood-gilbreath-adjacent-lag-detector-mersenne-mixing-window.md): an output adjacent-bit detector now provides the actual sparse-sum impossibility certificate, rather than relying on an independence approximation.
- [Wild norm first torsion filtration](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/cyclotomic_wild_norm_first_h_torsion_filtration_20261211.md): here the complete integral norm coefficient is c, and a unit elimination identifies the genuine cyclic quotient instead of separate eigenspace predictions.
- [Skew-Sylvester doubling](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-447-skew-sylvester-doubling.md): Mersenne sizes arise there by a spectral recurrence; here a step-register doubling and anticommuting swap give an actual chain normal form, not the same matrix construction.
- Peer [Shannon conditioned reset law](https://github.com/eliottcassidy2000/each-problem/commit/32f3f11b8721cf8e1a40ece82e4f5b5ec388c48a) also needs the literal whole-orbit exception; in the present setting the full norm must be kept even if a scalar eigenvalue vanishes. See also [archived free rotation norm defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09), a different self-avoiding H3 projection question.
