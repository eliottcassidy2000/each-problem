# March 7 opus S35c6: order seven is where the free-block factor becomes visible

[Historical S35c6](https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093) predicts that a signed two-port Walsh amplitude has no dependence on the number of unmarked paths. Its order-five test could not detect the omitted factor. By [the general two-port support formula](archive-mar07-opus-s35c5-split-walsh-support.md), at odd order (n) an eligible odd-degree support with a nontrivial unmarked path uses at least six vertices: three for that path, two for the marked singleton blocks, and one more because at least one marked block has odd length. Thus seven is the smallest odd order where the free orientation can matter.

Fix n=7 and ports i=0,j=1. Use reference orientation from smaller label to larger. Compare two supports of the same degree:
- {(0,2),(3,4),(4,5)}: a rooted edge plus one unmarked two-edge path gives coefficient +1/8.
- {(0,2),(2,3),(3,4)}: a single rooted three-edge path gives +1/16.

Both rooted traversals have sign +, and both supports leave exactly two free block slots. The difference is that the unmarked two-edge path has two allowed traversals of the same sign, while the rooted path has only one. This exhibits the correction without relying on convention for the sign of an odd unoriented path.

The direct replay below does not use the resolvent. Concatenate two path slots around the ordered pair of ports (the intervening seam need not be an arc), expand the other n−2 edge factors, and keep the required edges. The sign is the product of the edge direction signs times the parity of the number of vertices before the seam’s tail. Exact integer numerators are 4 and 2 with denominator 32.

```javascript
function coeff(n,i,j,edges){let total=0,E=Array.from({length:n},(_,q)=>q);
function visit(w,m){if(w.length===n){for(let c=0;c+1<n;c++)if(w[c]===i&&w[c+1]===j){let sign=(-1)**c,M=0;for(let t=0;t+1<n;t++)if(t!==c){let a=w[t],b=w[t+1],z=edges.findIndex(([u,v])=>u===Math.min(a,b)&&v===Math.max(a,b));if(z>=0){M|=1<<z;if(a>b)sign=-sign}}if(M===(1<<edges.length)-1)total+=sign}return}
for(let q of E)if(!(m>>q&1))visit([...w,q],m|1<<q)}
visit([],0);return [total,2**(n-2)]}
console.log(coeff(7,0,1,[[0,2],[3,4],[4,5]]));
console.log(coeff(7,0,1,[[0,2],[2,3],[3,4]]));
```

This is the same free-orientation multiplicity that appears in [the ordinary even forest](archive-mar06-s25f-signed-forest-trace.md) and [the two-color activity series](archive-mar07-opus-s35c4-colored-walsh-egf.md), not an extra rooted traversal. The peer’s Ferrers factorization likewise retains multiplicity after assigning independent named blocks, but its arithmetic relations are not used in this census.
