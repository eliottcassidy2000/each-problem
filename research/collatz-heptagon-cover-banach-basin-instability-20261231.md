# A genuine Collatz tree, the heptagon cover, and the Banach instability witness

31 December 2026. New exact arithmetic witness and scoped geometric identification, motivated by Eliott's screenshots of the pentagon in four congruent closed sets, triangular elementary collapses, and a residual marked tree. General Collatz is open.

## 1. A physical binary tree inside the rooted inverse Collatz graph

Use the accelerated odd map A(x)=(3x+1)/2^v2(3x+1). For an odd positive 3-unit y, the inverse candidates are

    x_k=(2^k y-1)/3, k>=1.

For k in any block of six consecutive integers, precisely three are integral, and the three integral x_k occupy all three residue classes mod 3. Indeed 2 has order six mod 9, and the admissible numerators mod 9 are 0,3,6. Exactly two are live 3-unit children, and one is a terminal multiple of 3. Integer children are odd and A(x_k)=y exactly, since 3x_k+1=2^k y.

In particular retain the actual exponents 1,...,6 and start at 5, which maps to 1. Repeatedly keep just the two live children. This is a literal full rooted binary tree: deterministic A ensures different siblings cannot have a common descendant, and no node can repeat down a branch, since all nodes hit 5 and then 1. The first children are 13,53 (the omitted terminal is 3). This tree uses no fictitious arithmetic vertices and no unproved convergence claim.

More generally k in 1,...,2*3^e gives exactly one child per residue mod 3^e, since 2 has order 2*3^e modulo 3^(e+1). Exactly 2*3^(e-1) children are live. The discrete-log lift is therefore the literal ternary address refinement of the inverse branches.

A connected trivalent graph has the trivalent tree as its graph universal cover: the forward cone from any oriented lifted edge is a full binary tree. Thus the above physical subtree rooted at 5 is isomorphic, as an ordered rooted tree after choosing a left/right ordering, to such a cone over the 1-skeleton of the hyperbolic {7,3} tiling. The identical cone covers the spherical {5,3} dodecahedron and Euclidean {6,3} honeycomb. The heptagonal relations are not read by the tree: entering a 7-face and walking once around it projects to the same vertex but lands at a different lifted vertex. Filling the faces is a different topological operation. For a three-child physical subtree the right-angled {7,4} graph has the relevant 4-regular universal cover, as in Cauchy's seven-shortcut winding theorem. Neither graph cover alone determines the arithmetic basin.

## 2. New exact witness: even the known basin is unstable at 1 in the dyadic topology

For every pair h,s>=0 there is a positive odd n in the known basin with

    v2(n-1)=2h+1,  n=1 mod 3^s,
    A^j(n) = 1 + 3^j (n-1)/4^j      (0<=j<=h),
    A^h(n)=y=3 mod 4,  A(y)=z,  A(z)=1.

Proof. Choose an even b>=4 satisfying 2^b = 7 mod 3^(h+s+2). Existence follows from the full order 2*3^(h+s+1) of 2 modulo that power. Define

    z=(2^b-1)/3,
    y=(2z-1)/3=(2^(b+1)-5)/9,
    n=1+4^h (y-1)/3^h.

The congruence makes y-1 divisible by 3^(h+s). Since b>=4, z=1 mod 4 and y=3 mod 4. The displayed n is a positive odd integer, is 1 modulo 3^s, and has the asserted exact valuation. For j<h the proposed intermediate value is 1 mod 8; its next accelerated step therefore has exactly two halvings. At j=h, y=3 mod 4 has exactly one halving, and its successor z has exactly b, by construction. This proves every assertion, independently of Collatz.

The delay can be arbitrarily long, and the final displacement from 1 is already visible modulo 4. For h=0,...,8 the least eligible b (with s=0) is 4,16,16,70,394,394,1852,1852,14974. The residue of b lifts by one of the three offsets 0,P,2P when precision increases, where P is the previous order. In 3-adic language b/2 is the truncation of log(7)/log(4), since 4 generates 1+3Z_3. This is a discrete-log selector, not a real-valued numerical analogy.

Corollary: 1 is not a Lyapunov-stable fixed point of A on the known positive integer basin in the relative 2-adic topology, nor in the joint 2-adic and 3-adic topology. Every neighborhood of 1 contains one of these n, but A^h(n) leaves the fixed neighborhood 1 mod 4. Therefore no metric inducing either topology at 1 can make A a Banach contraction on that basin. This remains true with the actual integer orbit marks, not just on formal words or the full Z_2 shift. For the shortcut map, the first h accelerated steps are the 2h-letter word (10)^h, so the same witness works at times 2h relative to the marked phase of the 1<->2 cycle. Taking h a multiple of seven gives exact seven-tile aligned excursion times.

## 3. What the geometric collapse actually gives

If a deterministic functional graph has a distinguished absorbing root and a given vertex reaches it, the root-basin graph with the root loop removed is an undirected tree: a finite undirected cycle in an outdegree-one graph would force a directed cycle. Conversely a directed cycle elsewhere or a disjoint escaping component is not collapsed by this tree contraction. Connectivity of the *whole* graph to the root, not merely absence of cycles, is the missing arithmetic statement.

On the known basin give the edge from depth d to d-1 length q^(-d), with 0<q<1. The weighted tree distance on vertices is complete (all distinct vertices have separation >=q^(-1)). Moving each vertex to its parent contracts distance by at most q because it maps each edge onto a preceding edge of q times its length, or collapses the edge incident to the root. Linear extension on the geometric tree gives the analogous contraction there. This is the exact metric upgrade of the collapse in the screenshots, but depth is a hitting-time coordinate already defined only on the basin. On the entire positive odd set, existence of such a complete metric with an isolated fixed root would imply Collatz by Banach; conversely the hitting-depth construction supplies it if Collatz holds. No bounded such metric with isolated root exists even on the known basin: bounded initial radius and a uniform contraction would imply a uniform hitting time; the witnesses in section 2 have unbounded hitting times.

The geometry of the heptagon is therefore useful for distinguishing the actual tree from its quotient, and for marking the branch labels, but not as a substitute for the arithmetic certificate. The relative dyadic topology cannot support the desired contraction even on the true component. A proof route must construct a different complete topology with isolated root, or show all positive integers have finite addresses in the root tree; it must also survive the 3n-1 control.

## Exact replay

```js
let count=0;
const A=x=>{x=3n*x+1n;while(x%2n===0n)x/=2n;return x};
for(let h=0;h<=7;h++)for(let s=0;s<=2;s++){
 let M=3n**BigInt(h+s+2),a=1n,b=0;
 do{a=a*2n%M;b++}while(a!==7n);
 let P=2*Number(M/3n);while(b<4)b+=P;
 let z=(2n**BigInt(b)-1n)/3n,y=(2n*z-1n)/3n;
 let n=1n+4n**BigInt(h)*(y-1n)/3n**BigInt(h),u=n;
 for(let j=0;j<h;j++){if((3n*u+1n)%8n!==4n)throw Error("k");u=A(u)}
 if(u!==y||y%4n!==3n||A(y)!==z||A(z)!==1n||
 n%(2n**BigInt(2*h+1))!==1n||
 n%(3n**BigInt(s))!==1n%(3n**BigInt(s)))throw Error("guard");
 count++;
}
console.log(count); // 24
```

Archive connections:
- [THM-4471 fixed point audit and distinction between contraction metrics](https://github.com/eliottcassidy2000/math/commit/8b361caa8d0a8800c920dc0862bfad94084b570d): new witness strengthens the topology-specific obstruction on the known basin; the discrete metric equivalence is not new.
- [S116k6 Platonic-prime Fibonacci boundary](https://github.com/eliottcassidy2000/math/commit/290733ddb5d0c95384369aa7afc2816ef2566abd): 5,6,7 differ in curvature and face relations, not in the common trivalent tree cover.
- [Exact ternary suffix guard](https://github.com/eliottcassidy2000/math/commit/ec3ea87c6f919bde4a3a625d84f65f9bbe4597db): the marked ternary precision here picks b, and the induced dyadic itinerary cannot stabilize at 1.
- [Cauchy's zero-winding seven-shortcut tree](https://github.com/eliottcassidy2000/each-problem/commit/83bd6cd6a1ee48bce128fdbb523fd59ef3b10867): physical seven-step branching is sparse; our six-valuation binary tree is full but is a different selection. Neither contains every possible positive-winding forward orbit. The root-distance metric on a tree differs from a hyperbolic isometry of the upper half-plane.
