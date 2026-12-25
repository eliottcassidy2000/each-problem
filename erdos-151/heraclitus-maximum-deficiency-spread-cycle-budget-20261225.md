# Erdős 151 forest bank: exponential cycle-rank threshold via maximum deficiency, sharp at r=2,3

This strengthens [3r−1 forest-bank sufficient condition](https://github.com/eliottcassidy2000/each-problem/commit/bf726246207d4dfb69f0879c3e0f7f4596a7ba00) without requiring a particular four-block absorber. It remains conditional on the named forest bank and full block projection, not an unrestricted Erdős 151 proof.

**Theorem.** Let A:⊕_i F₂^{b_i}→F₂^h with b_i≥r≥2. Suppose every projection of W=ker A onto its own block is surjective. If

    h ≤ min{ r(2^r−1)−1, (r−1)(2^r+2) },

then W contains a vector nonzero in EVERY block. Thus the certified budget for r=2 is **5** (sharp), r=3 is **20** (sharp), r=4 is **54**, r=5 is **136**. For the existing clique-ownership forest menus the same bound applies to the cycle-rank parameter when the actual projected block hypothesis holds. In particular rank-three menus previously paid through h=8; they now pay through h=20. No donor-count cap. The remaining unrestricted graph problem is to force a bank with these properties or find another mechanism.

## 1. Dualization: do not pay for every block, only a maximally deficient cluster

Let E_i⊂W* be the image under restriction of the linear forms on block i. Surjective block projections give dim E_i=b_i≥r. The union of all block coordinate duals spans W*. For any subset J, the codimension of its dual sum in the direct sum of its coordinate banks is at most rank A≤h, because the kernel of the restriction map on the whole direct sum is the annihilator of W (the row space of A). Thus

    h ≥ Σ_(i∈J) dim E_i − dim Σ_(i∈J) E_i.

A vector of W is exactly a functional on W*. Nonzero block i is equivalent to that functional not being identically zero on E_i. Define deficiency
    d(J)=|J|−dim Σ_(i∈J)E_i.
If the maximum is zero, the vector-space independent transversal criterion provides independent representatives v_i∈E_i, so assign each value 1 and extend linearly.

Otherwise choose J of maximum deficiency d≥1 and let S=Σ_(i∈J)E_i. For any subset K of the remaining blocks, maximality yields

    dim((S+Σ_(i∈K)E_i)/S) ≥ |K|.

The images of the outside blocks satisfy the independent transversal criterion in W*/S. Hence select representatives independent modulo S. ANY functional on S avoiding zero on the J blocks can now be extended to W* by assigning value 1 to those representatives and extending a basis. This is the critical move: the hard cover need be checked only on the one maximally deficient cluster, not on all donors or arbitrary four-block pairs.

For self-contained reference, the independent transversal criterion is proved by induction on the number of subspaces. If a proper nonempty subset has dimension equal to its size, solve it first, then quotient by its span (remaining subsets retain the required inequalities) and solve the quotient. If there is no such subset, choose one nonzero representative in a last subspace and quotient its line; all proper subsets of the others lose at most one dimension and retain the lower bounds. This proves the criterion including the trivial one-subspace case.

Writing s=|J|, t=dim S=s−d, the cost inequality becomes

    h ≥ rs−t=(r−1)s+d ≥(r−1)s+1.

## 2. The only first critical cover is a spread

In S*, failure to find the local functional means that the annihilators K_i=E_i^⊥ cover all of S*. Each is a linear subspace of codimension ≥r. A union of at most 2^r such subspaces cannot cover: each has size at most 2^(t−r), and all contain zero, so if s=2^r even the naive sum bound is strict. Thus s≥2^r+1.

If s=2^r+1, this is the exact critical cover classified in the archive [one-coordinate spread rigidity](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/grassmann_rank_probe_critical_budget_spread_rigidity_20261214.md). Here is the short argument in the needed form. At least one K_i has size 2^(t−r), else their total size is too small (r≥2). Take it as K₀. Each other K_i contributes at most 2^(t−r)(1−2^(−r)) outside K₀, using dim(K_i∩K₀)≥dim K_i−r. These 2^r contributions add up to EXACTLY the size of S*\K₀. Thus all contributions attain the bound, all K_i have codimension r, t≥2r, and their outside parts are pairwise disjoint. Each pair K_i,K_j, i,j≠0, must intersect within K₀, with dimension at least t−2r. But each K_i∩K₀ has dimension exactly t−2r. These intersections must therefore all be the same space L, and every pairwise intersection equals L. Since the E_i span S by definition, ∩K_i=0, so L=0 and t=2r. The E_i are a spread in this common 2r-space. In particular the cluster alone pays redundancy

    h ≥ r(2^r+1)−2r = r(2^r−1).

If instead s≥2^r+2, the maximum-deficiency charge yields h≥(r−1)(2^r+2)+1. Every possible obstruction is in one of these branches. Taking one less than the minimum of their two lower bounds proves the theorem.

This derivation transfers the known projective spread threshold into an entirely different quantity, the available kernel **cycle-rank budget**, by isolating the maximal-deficiency component. No prior independence between choices of individual blocks is assumed.

## 3. Exact sharp examples and small-r arithmetic

Take F=F_(2^r) and S=F² considered as a binary vector space of dimension 2r. Let E_i run through all 2^r+1 extension-field lines. Form W=S* embedded in ⊕E_i* by restrictions. The coordinate projections are full by ordinary extension of functionals; the map is injective since the E_i span S. Choose A with kernel this W by taking the quotient map, so h=r(2^r+1)−2r. Every binary functional on F² has form Tr(ax+by); if nonzero it vanishes identically on the extension-field line ax+by=0 (and zero functional vanishes on all blocks). Thus no all-nonzero vector exists. This example is an abstract fully projecting bank, not a claim it is realized by actual clique forest menus.

For r=2 the lower obstructing h is min{6,7}=6 and the spread attains it. For r=3 the two branches both cost at least 21, attained by the nine F8-lines, so the exact universal threshold is 20. For r≥4 the two branches give a sufficient lower threshold rather than a full sharp classification.

Exact finite replay of the sharp examples over F4 and F8:
```js
for(let [r,poly] of [[2,7],[3,11]]){
 let Q=1<<r;
 function mul(a,b){let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&Q)a^=poly}return z}
 function trace(x){let z=x,y=x;for(let i=1;i<r;i++){y=mul(y,y);z^=y}if(z>1)throw Error("trace");return z}
 let E=Array.from({length:Q},(_,a)=>Array.from({length:Q},(_,x)=>[x,mul(a,x)]));E.push(Array.from({length:Q},(_,y)=>[0,y]));
 let nz=new Set;for(let V of E)for(let [x,y] of V)if(x||y){let k=x*Q+y;if(nz.has(k))throw Error("spread");nz.add(k)}
 if(nz.size!==Q*Q-1)throw Error("coverage");
 let zeroCount=Array(Q*Q).fill(0);
 for(let a=0;a<Q;a++)for(let b=0;b<Q;b++){
  for(let V of E)if(V.every(([x,y])=>trace(mul(a,x)^mul(b,y))===0))zeroCount[a*Q+b]++;
  if(zeroCount[a*Q+b]!==((a||b)?1:Q+1))throw Error("functional");
 }
 console.log({r,lines:E.length,h:r*(Q+1)-2*r,nonzeroFunctionals:Q*Q-1});
}
```

Three archive lenses actually read: [critical Grassmannian probe spread rigidity](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/grassmann_rank_probe_critical_budget_spread_rigidity_20261214.md) supplies the sharp critical cover; [elementary abelian Frobenius register equality](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/abelian_optimal_frobenius_register_spread_equality.md) separates common line and nonoverlap capacity; [distinct Witt same-core covers](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/project11_witt_distinct_same_core_covers_dimension_five_all_fields.md) illustrates why overlap counts alone cannot assume independent physical covers. The [Parmenides nonforest boundary](https://github.com/eliottcassidy2000/each-problem/commit/43a5008875035bf3f229585b38669b36ddb2db36) is a different block geometry. Here the local span of a maximally deficient cluster, not total block count, forces the obstruction. The unrestricted clique transversal conjecture remains open.
