# GLn cell rewriting: exact active advice tariff and sharp poset-width rank polynomial

30 December 2026. Source constantterm/gln pinned 9924a353b78b2920c20fdf585ae0e302d6206451. Read Challenge.lean sections 96–101 (5530–5883): io via ex_iota, max/drs targets, qD/fD and theta, ex_t cyclotomic period transport, localization BmaxInvertT and betaT, coefficient logarithm ex_ell and Kummer action, kappaT localization, Iwasawa diagonal magnitude and spherical weight. Several source obligations are stated with sorry, not established by reading. Also read actual AbcConjecture/Foundations/DiagonalArgument/Diagonalization/{CellRewriting,Defs}.lean, Nets/Size.lean, Rewriting/Pushforward.lean. These source files compose literal substitutions and advice sums: Pre.trans uses A⊕A', sum_nrm_new_le bounds by the whole Boolean cube; cell_red's guard is b=0⇒w=0 on each marked bit; Defs.CellLayout.cell makes that explicit; Pushforward.sum_nrm_push and sum_nrm_mul_le give the triangle-inequality contraction. No kernel rebuild.

## 1. Literal fixed-input cell count
For CellLayout.cell, fix external x. Let a(x) count pairs (g,s) with the source mark x_g(s,true)=1. Each such slot carries all 2^(l+1) independent internal bit coordinates; an inactive slot forces them all zero. Thus the auxiliary assignments passing the displayed guard number exactly
    2^[2^(l+1) a(x)].
This is before the other factors PrX and Phi; they may remove assignments, but cannot increase the count. If each remaining term has norm ≤C, the sum norm is ≤C times this exact count, rather than C·2^[2^T card(Wc)card(Sl)2^(l+1)]. It is sharp for the isolated guard with all remaining weights one. This does not replace the source's uniform budget if x ranges freely over all marks.

## 2. General positive literal guarded composition
Consider a finite bank of Boolean implications w_i=1⇒w_j=1 (the positive literal version of b=0⇒w=0), with arbitrary pinned named bits. Collapse strongly connected implication components (their values must coincide). Propagate pinned ones to their upward closure and pinned zeros to their downward closure. If the closures intersect there are no assignments. Otherwise the remaining variables are indexed by a finite poset P of n free components, where membership in the 1-set is an ideal after reversing the implication order. The legal assignments are exactly its ideals. Fixed bits can be reconstructed from the component labels. This covers any number of positive implication guards, including cycles; it does not assert all source Lits are positive or that their advice factors contain only these guards.

Let w=width(P), n=aw+r, 0<=r<w. Uniformly over all such posets the ideal rank polynomial satisfies the coefficientwise sharp bound
    sum_{I ideal} z^|I| <=_coeff (1+z+...+z^a)^(w-r)(1+z+...+z^(a+1))^r.
Here |I| counts free SCCs, not original physical bits. To prove: by Dilworth partition into w chains of lengths l_i. Every ideal restricts to a prefix on each chain, injectively, with its rank equal to the sum of prefix lengths. The generating product is ∏ S_{l_i}(z), S_l=1+...+z^l. Balancing any two lengths L>=s+2 replaces S_L S_s by S_(L-1) S_(s+1), increasing the polynomial coefficientwise EXACTLY by z^(s+1)+...+z^(L-1). Repeating balances the lengths. A disjoint union of balanced chains attains every coefficient. Conversely if different chains have a comparison one prefix tuple is forbidden, and if chain lengths are unbalanced a balancing step is strict in some coefficient. Thus equality of the whole polynomial occurs exactly at a disjoint union of balanced chains (including width n antichain and width one chain).

At z=1 the exact maximum number of choices is (a+1)^(w-r)(a+2)^r, which can replace 2^n in the positive guard model. At arbitrary z>=0 it bounds weighted advice with a uniform per-selected-component factor. For heterogeneous weights (including original SCC sizes) the first, unbalanced product of chain prefix-weight sums is still valid; the uniform balanced coefficient claim need not apply to physical rank. Norm bound if individual surviving weights ≤C is C times the choice count. It can also bound a factor-through-width register for a sum indexed by those assignments, but not the rank of every resulting weighted tensor: further cancellations are possible. Guard composition can increase width or connect components; it must be measured after actual literal substitutions, not from a scalar sum of widths.

## 3. Exact finite check
Generate transitive closures of every directed edge subset in natural order at n<=5; deduplicate, enumerate all masks and compare the complete rank polynomial with the balanced bound. A constructive proof above yields the bound for all n. The check below also tests the equality criterion using connected comparison components.

```js
let checks=0,equalities=0;
for(let n=1;n<=5;n++){let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);let seen=new Set;
for(let mask=0;mask<(1<<edges.length);mask++){let R=Array(n).fill(0);for(let k=0;k<edges.length;k++)if(mask>>k&1){let [i,j]=edges[k];R[i]|=1<<j}
for(let i=n-1;i>=0;i--)for(let j=i+1;j<n;j++)if(R[i]>>j&1)R[i]|=R[j];
let key=R.join(",");if(seen.has(key))continue;seen.add(key);
let weight=z=>{let k=0;while(z){z&=z-1;k++}return k},rank=Array(n+1).fill(0),w=0;
for(let z=0;z<1<<n;z++){let bad=false,anti=true;for(let i=0;i<n;i++)if(z>>i&1){if(R[i]&~z)bad=true;if(R[i]&z)anti=false}if(!bad)rank[weight(z)]++;if(anti)w=Math.max(w,weight(z))}
let a=Math.floor(n/w),r=n%w,poly=[1];for(let i=0;i<w;i++){let l=a+(i<r),q=Array(poly.length+l).fill(0);for(let j=0;j<poly.length;j++)for(let k=0;k<=l;k++)q[j+k]+=poly[j];poly=q}
if(rank.some((x,i)=>x>poly[i]))throw Error("rank bound");let eq=rank.every((x,i)=>x===poly[i]);
let components=[],left=new Set(Array.from({length:n},(_,i)=>i));while(left.size){let c=[left.values().next().value];left.delete(c[0]);for(let i=0;i<c.length;i++)for(let j of [...left])if((R[c[i]]>>j&1)||(R[j]>>c[i]&1)){c.push(j);left.delete(j)}components.push(c)}
let pred=components.length===w&&components.every(c=>(c.length===a||c.length===a+1)&&c.every(i=>c.every(j=>i===j||(R[i]>>j&1)||(R[j]>>i&1))));
if(pred!==eq)throw Error("equality");checks++;if(eq)equalities++}}console.log({checks,equalities})
```

Archive lenses: [Ferrers width slicing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/shannon-crypto-notes-217-ferrers-width-exact-hypercube-slicing.md) maps every ideal cover to a cube edge, but only the entire chain-prefix register retains ideal rank; [fixed-rank affine cubes](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hadamard-poset-fixed-rank-affine-cubes-exact-frontier.md) distinguishes rank-conditioned affine freedom from this exact rank count; [ideal-frontier positivity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/ideal_transfer_positivity_20261019.md) uses actual reachable states, as does this guard reduction. Model/source audit only, not a new GLn theorem, proof of abc, or claim about all rewrites. 

Replay output: [{"checks":407,"equalities":56}]
