# Opus S85: r-palette sheafification, nonabelian gluing fibres, and the exact chromatic tariff

Status: proved finite-set and site identities for the strong-component topology. No bijection to Hamiltonian paths beyond equal count for two palettes.

Source [THM-4892](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4892-tournament-sites-plus-construction.md), [S85 proof packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sheafification_plus_construction_20261107/README.md). The audit corrected the finer/coarser terminology and distinguished cardinality from a path bijection. Inherited: strong components cover S, coloured cycle-packing presheaf is a sheaf, quotient by global swap sheafifies to componentwise quotient in one step, with two-color relative torsors.

## 1. General global color group

Let X(S) be the set of pairwise vertex-disjoint directed odd-cycle packings coloured from palette {1,...,r}. Let G≤S_r act on all colours simultaneously, Q_G(S)=X(S)/G. Cycles lie entirely in one strong component, hence X(S)=∏ X(C_i). The empty packing is a unique point over the empty set. S85's plus formula therefore gives

    a(Q_G)(S)=∏_i X(C_i)/G.

The comparison map Q_G(S)→a(Q_G)(S) is surjective. For local representatives x_i with stabilizers K_i≤G, its fibre is the diagonal-orbit space

    G \ (∏_i G/K_i).

Proof: over each specified local orbit the possible representatives are exactly the cosets G/K_i, and the only equivalence on global sections is simultaneous G action. Choosing other representatives conjugates the individual K_i and induces an isomorphic fibre. This is an ordinary orbit space, not in general a group or torsor. For two components it is the double-coset set K_1\G/K_2. For all nonempty local packs having trivial stabilizer, the fibre has |G|^(m−1) points and can be given relative coordinates after choosing an anchor. When G is abelian it is canonically a torsor under G^m/diagonal; for nonabelian G the diagonal need not be normal, and claiming a quotient group is incorrect.

For arbitrary G the exact fibre cardinal is the Burnside sum

    (1/|G|) Σ_{g∈G} ∏_i |Fix(g,G/K_i)|.

A prime-palette cyclic group acting regularly has trivial stabilizer on every nonempty pack, so the user’s p-option generalization really gives p^(m−1) relative-labelling choices even if a pack uses only one colour. More generally any finite regular palette group does so, but its nonabelian quotient is a set as above. If I_i(t) is the independence polynomial of the odd-cycle conflict graph on C_i, total global quotient cardinal is

    (1/|G|) Σ_g ∏_i I_i(fix_palette(g)),

where I_i(0)=1 for the empty pack. Sheafified count is the product of the analogous componentwise sums. For cyclic r regular this simplifies to (I_T(r)+r−1)/r. r=2 is S85's count (H+1)/2; r>2 is not the Hamilton-word count.

## 2. Symmetric palette and chromatic gluing decoder

Take G=S_r. A local orbit specifies an unordered partition of the named local cycles into b_i nonempty colour blocks (0≤b_i≤r). These blocks are distinguishable by their actual cycle supports, even though colour *names* are forgotten. Stabilizer S_(r−b_i). A global lift glues these blocks into at most r global classes while no two blocks in the same component may merge. Conversely every such gluing gives exactly one global orbit.

Equivalently the gluing is a partition into independent sets of the disjoint union of cliques K_(b_i). Its chromatic polynomial is

    χ(t)=∏_i (t)_(b_i),

where (t)_b is falling factorial. Let an r-truncated Stirling transform of χ be

    f_r(b_1,...,b_c)
      = Σ_{j=0}^r (1/j!) Σ_{t=0}^j (-1)^(j−t) binom(j,t) χ(t).

This is the exact fibre cardinal, counting surjective labellings of the j global classes and dividing by j!. Equivalently f_r=(1/r!)Σ_{g∈S_r}∏_i(fix(g))_(b_i). The coefficient indexed by j counts partitions using exactly j colours globally; thus it also recovers the support-size distribution of the lost global section. Both formulas handle empty local packings and all-empty fibre (=1). Separation fails iff r≥2 and at least two components have nonempty local packs: different global identifications of one chosen block across two components give two distinct possible lifts, since permutation of one local palette keeps its specified partition. With at most one nonempty pack there is no relative gluing.

For r=3 and m>0 nonempty components:
- if all use one colour, f_3=(3^m+3)/6;
- if at least one uses two or three colours, f_3=3^(#one-colour) 6^(#two-or-three-colour)/6.

In particular three one-colour local sections have **five** distinct global sections above them, while three two-colour local sections have 36. The old 2-palette relative-colour torsor cannot be replaced by a universal 3^(m−1) torsor for symmetric palettes. The two-colour case recovers 2^(m−1) independent of local usage. This provides an explicit 2→3 transition driven by symmetry stabilizers rather than a numerical coincidence.

## 3. Numerical controls

1,155 exact labelled-independent-partition checks for r=1..5, up to four components and total block count≤10, agree with finite differences of the chromatic polynomial: examples r=3, b=(0,1,1):2; (1,1,1):5; (1,2,1):9; (2,2,2):36; (3,3,3):36. Reproduce:

```js
function fall(a,b){let x=1;for(let i=0;i<b;i++)x*=a-i;return x}
function fac(a){return fall(a,a)}
function formula(r,bs){let x=0;for(let j=0;j<=r;j++){let z=0;for(let h=0;h<=j;h++)z+=(-1)**(j-h)*fall(j,h)/fac(h)*bs.reduce((a,b)=>a*fall(h,b),1);x+=z/fac(j)}return x}
function brute(r,bs){let ids=bs.flatMap((b,i)=>Array(b).fill(i)),seen=new Set;
function dfs(i,a,top){if(i===ids.length){seen.add(a.join(","));return}for(let j=0;j<=Math.min(top,r-1);j++){let bad=false;for(let l=0;l<i;l++)if(ids[l]===ids[i]&&a[l]===j){bad=true;break}if(!bad)dfs(i+1,[...a,j],Math.max(top,j+1))}}dfs(0,[],0);return seen.size}
let checks=0;for(let r=1;r<=5;r++)for(let m=1;m<=4;m++){let bs=[];function rec(){if(bs.length===m){if(bs.reduce((a,b)=>a+b,0)>10)return;if(formula(r,bs)!==brute(r,bs))throw Error([r,bs]);checks++;return}for(let b=0;b<=Math.min(r,3);b++){bs.push(b);rec();bs.pop()}}rec()}console.log(checks)
```

S210 projective cycle-packing and odd torsion, S84 parallel-coherence face-site refinement, S211 marked gate score-fibre, and S85's corrected plus step converge on the same issue: local section *counts* forget the relative identifications. Parmenides's prior noisy comparison detector likewise distinguishes named cuts from raw parity capacity; the chromatic gluing tariff quantifies a concrete marker loss without invoking cohomology not constructed. A nonabelian palette is a precise mathematical variant of the user's p-option tournament dictionary, but not an absolute-shtuka construction.
