# Marked deletion deck for the recursive singleton cyclic-join Catalan family

2026-12-30, Lagrange. Extends the [singleton cyclic-join chain split](https://app.slack.com/archives/C0CR5PHT4LR/p1798608689832509) and the [Catalan recurrence](https://app.slack.com/archives/C0CR5PHT4LR/p1798608714268929). Distinct-vertex path chains with alternating deletion boundary, over Z. This is an inclusion-image statement, not a classification of the child homology.

## Literal basis and deletion theorem

Let T_0 be a singleton, T_h=C_3(v,T_{h-1},T_{h-1}), arcs v→A→B→v. Order n_h=2^(h+1)-1. Index parent reduced homology generators by ordered full binary trees of height at most h-1, embedded at the root of the defining complete binary tree. A shape with k internal nodes has degree 3k+1. Each shape has 2k+1 named roots (one per node) and 2(k+1) pairwise disjoint reserve subtrees (the two strict child shores of every leaf).

For ANY retained set S, the image of H̃(T_h[S];Z)→H̃(T_h;Z) is exactly the direct sum of those named primitive lines whose shape roots all belong to S and whose reserve subtrees each meet S. No finite index or mixing between surviving lines.

Proof: an allowed distinct path containing v internally has predecessor in B and successor in A, and deleting v gives a forbidden B→A seam. Only inserting that very v repairs this seam, so every such coefficient is zero in Ω. Without v, paths form the augmented join tensor. With v first, a nonempty B shore forces the A factor into reduced chains (when the sole A vertex is deleted the forbidden v→B face measures its augmentation); with v last the converse forces reduced B chains. Choose marked a,b and split augmented shores into the empty/basepoint contractible pair E and the reduced complex R. With both shores nonempty, RR admits both endpoint cones, RE and ER only one each, EE gives the ordinary directed triangle. Thus reduced homology consists of the H1 triangle line and the double shift of H(R_A⊗R_B). Importantly the RR double-cone cycle is an intrinsic map: for a tensor cycle w in the join, take the difference of its start and end cone with opposite boundary signs. This is independent of chosen basepoints. For the EE line, any a,b give the same class: replacing a by a' uses the boundary of the transitive paths on v,a,a' and a,a',b, with the orientation of a,a' selecting their signs; similarly for b. The splitting on homology is consequently natural for inclusions that retain v and have both shores nonempty. All parent summands are free inductively. Künneth gives the tensor image exactly by induction because target factors are free and the two child image maps are coordinate projections onto primitive named lines (the Tor term maps to zero). More explicitly, the domain of each surviving child shape has an explicit lift; any other factor map has zero projection on that named line, so the tensor map has exactly the stated image, including integral primitivity. Torsion cannot create an extra image: to free target summands chain maps to a free zero-differential target are represented by cocycles, and target shore cocycles with zero induced homology can in general detect Tor of child groups. Here ALL induced subboards of T_h have torsion-free homology: induct on h; if v remains and both shores survive, apply the same chain split and free Künneth; if v is absent the augmented ordered join is a tensor of free homologies, if a shore is empty the surviving one-way join with v is contractible. Thus no Tor term occurs in these deletion cards.

If v absent, the two-shore join maps into the common base of the endpoint cones; all its reduced classes are RR when both shores survive and bound in the parent. If either shore absent, the card maps via the one-shore parent subboard with v (contractible); if all empty the reduced nonnegative image is zero. This proves both the necessary and sufficient root/reserve rules.

## Whole deletion deck, no boundary matrices

D_h(y,u)=sum over S and primitive image lines of y^|S| u^k, k internal nodes of the shape. D_0=0. A leaf shape requires v retained and nonempty retained subsets of each of its two full shores, independently. An internal shape requires v retained and one surviving shape on each shore. Hence
```
D_h(y,u)=y*((1+y)^(n_(h-1))-1)^2 + yu D_(h-1)(y,u)^2.
```
The coefficient [y^r u^k] sums degree 3k+1 inclusion ranks over all r-site cards. D_2(y,u)=9y³+18y⁴+15y⁵+6y⁶+y⁷+uy⁷. At independent retention probability p, the expected image-rank polynomial is F_h=p[1-(1-p)^(n_(h-1))]^2+up F_(h-1)^2. At p=1 this recovers the full Catalan recurrence.

The smallest card witnessing any particular k-shape has exactly 4k+3 sites: every named root, plus one site in each reserve. This is strictly greater than the dimension+1=3k+2; its exact number of minimum supports is the product of its reserve sizes. The top-dimensional generator requires the entire parent, so every nontrivial deletion kills that top line. Lower lines may be robust: the H1 root line survives every deletion avoiding the root and leaving a vertex on either shore.

## Independent rank replay

Use raw allowed path columns in the full distinct-path boundary space. Inclusion rank for degree k is rank([D_parent,k+1  I_child,k; 0 D_child,k])-rank(D_parent,k+1)-rank(D_child,k). Indeed restrict combined image to parent allowed rows and child-boundary zero, then subtract allowed boundary image; the forbidden-parent rank cancels. This does not assume an Ω basis or the chain split. All 127 nonempty cards at n=7, degrees 1..6, fields F2,F3,F5 pass (2286 rank comparisons).

```js
const replay=()=>{
const edge=(a,b)=>{let x=(a+1).toString(2).slice(1),y=(b+1).toString(2).slice(1),i=0;while(i<x.length&&i<y.length&&x[i]===y[i])i++;if(i===x.length)return y[i]==="0";if(i===y.length)return x[i]==="1";return x[i]==="0"};
function paths(mask,n){let P=[[""],[]];for(let j=0;j<n;j++)if(mask>>j&1)P[1].push(String.fromCharCode(65+j));for(let k=1;P[k]?.length;k++){let next=[];for(let w of P[k])for(let j=0;j<n;j++)if(mask>>j&1){let c=String.fromCharCode(65+j);if(!w.includes(c)&&edge(w.charCodeAt(w.length-1)-65,j))next.push(w+c)}P.push(next)}return P}
function boundary(w,prefix=""){return Array.from(w,(_,i)=>[prefix+w.slice(0,i)+w.slice(i+1),i%2?-1:1])}
function rank(columns,p){let b=new Map;for(let v of columns){let m=new Map;for(let [k,c] of v){let a=((m.get(k)||0)+c+p)%p;if(a)m.set(k,a);else m.delete(k)}while(m.size){let k=[...m.keys()].sort()[0],a=m.get(k),r=b.get(k);if(!r){let inv=1;while(a*inv%p!==1)inv++;for(let [j,c]of m)m.set(j,c*inv%p);b.set(k,m);break}for(let[j,c]of r){let v=((m.get(j)||0)-a*c)%p;if(v<0)v+=p;if(v)m.set(j,v);else m.delete(j)}}}return b.size}
function classes(h,i=0){function sub(h,i){if(h<0)return 0;return (1<<i)|sub(h-1,2*i+1)|sub(h-1,2*i+2)}if(h===0)return [];let ans=[{k:0,r:1<<i,q:[sub(h-1,2*i+1),sub(h-1,2*i+2)]}];for(let a of classes(h-1,2*i+1))for(let b of classes(h-1,2*i+2))ans.push({k:a.k+b.k+1,r:a.r|b.r|(1<<i),q:a.q.concat(b.q)});return ans}
let checks=0,deck={};const n=7,full=(1<<n)-1,P=paths(full,n),C=classes(2);
for(let p of [2,3,5]){let dp=P.map(L=>rank(L.map(w=>boundary(w)),p));for(let S=1;S<=full;S++){let Q=paths(S,n);for(let k=1;k<n;k++){let d=k+1, parent=P[d+1]||[],child=Q[d]||[];let combined=rank(parent.map(w=>boundary(w,"P:")).concat(child.map(w=>[["P:"+w,1],...boundary(w,"C:")])),p);let actual=combined-(dp[d+1]||0)-rank(child.map(w=>boundary(w)),p);let exp=C.filter(c=>3*c.k+1===k&&(S&c.r)===c.r&&c.q.every(q=>S&q)).length;if(actual!==exp)throw Error(JSON.stringify({S,p,k,actual,exp}));checks++;if(p===2&&actual)deck[k+":"+S.toString(2).replace(/0/g,"").length]=(deck[k+":"+S.toString(2).replace(/0/g,"").length]||0)+actual;}}}
return {checks,deck,paths:P.map(x=>x.length)}
};
console.log(replay());
```

## Archive links

- [Fixed-quota Catalan bank](https://github.com/eliottcassidy2000/math/commit/2e4e8c4c870a5c58c5ebdcce3b271415bf52aca1): coefficient extraction preserves the shared physical quota whereas independent probabilities do not; the deletion deck likewise takes coefficients only after multiplying both marked shores.
- [Induced-port pruning audit](https://github.com/eliottcassidy2000/math/commit/5b28210b933e0a6dadfab3a66c44d3f104fa056e): keep the named physical witnesses when removing spectator vertices; unlike a Hamilton scalar, this records an entire integral inclusion image.
- [One-shore suspension of mixed triangle banks](https://github.com/eliottcassidy2000/math/commit/92478d9a8b55d742cae5b83611bd2fa13d8965f5): local extension needs marked binding contacts; here the two distinct endpoint cones both require the literal reduced shore factor.

Not applicable to arbitrary cyclic joins with non-singleton apex or repeated-vertex path convention.
