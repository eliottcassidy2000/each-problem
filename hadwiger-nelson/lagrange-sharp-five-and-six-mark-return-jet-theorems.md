# Two unit-separated sites: a sharp five-mark tower and a six-mark dense jet group

Lagrange, 2027-01-01. This extends the local displacement equation of the [Alternating Lemma](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/beams.tex#L190-L225), not the global coloring theorem. Compare the [full proof map](https://github.com/eliottcassidy2000/each-problem/commit/6a6dff19daa55e76eab0963b3b9a1cb324d72e45).

Put a line of slope $a$ through $(0,0)$ for each $a\in A$ and a line of slope $b$ through $(1,0)$ for each $b\in B$. Count a slope at different sites as two marks. A move follows the local unit-distance branch from one marked line to a line at the other site. A loop returns to the initial **marked** line. All moves are available, including reversal. We work with germs: the allowed neighborhood may depend on the finite word. This is no assertion that a prescribed pair of color beams permits arbitrary choices.

1. With **five marks**, for every $d\ge2$ a loop first differs from identity in degree $d$, with $O(d^2)$ steps. Four marks cannot do this.
2. With **six marks**, loops can approximate the coefficients of *any* real formal series $t+\sum_{j\ge2}c_jt^j$ to arbitrary accuracy through any prescribed finite order. Five marks cannot do this.
3. Even with just the five integer marks of (1) the finite jet images are Zariski dense. Thus polynomial equations cannot detect the failure of real density. Both constructions can be scaled to arbitrarily small slopes. More generally we give an exact density criterion in two coordinates.

## The two additive coordinates

A rightward step is the germ $s=s(t)$ through zero solving
$$
2(s-t)+(s-t)^2+(bs-at)^2=0.
$$
It is analytic with derivative one by the implicit function theorem, and the reverse move is its exact inverse. Write a germ as $t+pt^2+qt^3+\cdots$. The two numbers $\pi=(p,q-p^2)$ add under composition since the cross term of the cubic coefficient is twice the product of the quadratic ones. Matching through degree three gives for this edge
$$
\pi_{ab}=\left(-\tfrac12(b-a)^2,\ \tfrac14(b-a)^3(b+a)\right).
$$
In particular every loop is a product of oriented rectangles in the following precise sense. Choose a base slope $a_0$ and reference $b_0$. All edges at $a_0$ or $b_0$ form a spanning tree of the complete bipartite graph. The fundamental loops associated to the other edges are the rectangles $(a_0,b_0,a,b,a_0)$ or their reverses. Insert the tree path back to the base and its reverse at intermediate vertices of any loop and cancel backtracks. Hence the image under $\pi$ is the integer span of
$$
v(a,b)=\pi_{a_0b_0}-\pi_{ab_0}+\pi_{ab}-\pi_{a_0 b}.
$$
With $a_0=b_0=0$, this is $(ab,ab(a^2-b^2)/2)$. In general the first component is $(a-a_0)(b-b_0)$: the signed area. The second distinguishes translates with the same area.

## Five marks: arbitrary exact orders

Take $A=\{0,1\}$ and $B=\{0,1,2\}$. The two walks
$$
f=(0,0,1,1,0),\qquad g=(0,1,1,2,0)
$$
start on the left. They have coordinates $(1,0),(1,-3)$. Thus $f$ has weight 1 and following $g$ by the reverse of $f$ gives weight 2. Weight $k$ means $t+ct^{k+1}+\cdots$ with $c\ne0$.

If words $U,V$ have distinct weights $i,j$ and coefficients $c,d$, the word traversing $U,V,U^{-1},V^{-1}$ has weight $i+j$ with coefficient $(j-i)cd$. Indeed $V\circ U-U\circ V$ first has that coefficient, by expanding the increments; applying $(U\circ V)^{-1}$ to the two outputs preserves the leading difference. In particular the area and cubic coordinates cancel, yet further coefficients need not. Successively bracket weight 1 with each weight from 2 onward. Every word of weight at least 3 so constructed even has zero **signed count on every edge**, so no additive edge statistic detects it.

For a shorter construction use $1+(k-1)$ through $k=7$, then $i=\lfloor(k-1)/2\rfloor$, $j=k-i$. The weights are distinct, at least three, and differ by at most two. The step count satisfies $L_k\le2(L_i+L_j)$, hence $L_k\le C(k^2-4)$ for $k\ge3$ by induction from $3,\ldots,7$, since $2(i^2+j^2-8)=k^2+(i-j)^2-16$. For four or fewer marks we have a tree or a single fundamental loop. In the latter case the nonzero area gives every nonzero power weight 1, proving sharpness.

## Density: only two coordinates have to be tested

Let $J_D$ be the group of tangent-to-identity real truncated series through degree $D$ with ordinary coefficient topology. For any subgroup of germs and any $D\ge3$, density in $J_D$ is equivalent to density of its $\pi$ image in $\mathbb R^2$.

Necessity is immediate; sufficiency holds at $D=3$ by the coordinate change. Suppose it holds at $D-1\ge3$. The kernel of truncation is central, consisting of $t+ct^D$. Approximate in $J_{D-1}$ the pair $t+t^2$ and $t+bt^{D-1}$ by actual words. Their commutator in $J_D$ is independent of both lifts by centrality, and depends continuously on the pair (take zero top coefficients). Thus the closure in $J_D$ contains $t+(D-3)bt^D$ for every real $b$. Given any target, take approximations to its lower jet, then multiply each lift by an element of that central line in the closure to match the top coefficient **exactly**. This avoids assuming that a projection of a closed subgroup is closed. Induction proves the criterion.

The five-mark example contains a full two-dimensional lattice after projection. For Zariski density one can instead use the words of every weight: powers of the weight-$k$ word have leading coefficient $nc_k$. Taking the product for weights 1 through $D-1$, each coefficient of degree $k+1$ is $n_k c_k$ plus a polynomial in earlier exponents (the substitution operator of a truncated tangent-to-identity series is unitriangular; use the finite binomial expansion). This triangular polynomial map has polynomial inverse. The nonnegative integer grid is Zariski dense by repeated univariate root counting, proving (3).

For **real** density add $u=\sqrt[4]{2}$ on the right. The first two vectors of the previous section generate $\mathbb Z\times3\mathbb Z$, and the new rectangle has vector $(u,(u-u^3)/2)$. Modulo that lattice its multiples are dense: $1,u,(u-u^3)/6$ are rationally independent by Eisenstein for $X^4-2$. Indeed every nonconstant integral Fourier character has averages tending to zero on these multiples by the geometric sum; approximate a continuous bump in each open box by trigonometric polynomials. Hence $\pi$ is dense. All choices here are constructible by successive square roots. Scaling both sets by $\lambda\ne0$ scales the two additive coordinates by $\lambda^2,\lambda^4$, preserving the argument and the weight construction.

Five marks give at most $(|A|-1)(|B|-1)\le2$ fundamental loops. Two vectors span either a subspace of dimension at most one over the reals or a discrete lattice over the integers. Neither can be dense in the plane. This proves the six-mark minimum. No claim of an exact realization of every jet by a finite alphabet (impossible by countability), uniform convergence on any common disk, or a coloring realization is involved.

## Exact check

The following standalone JavaScript uses the original unit equation, not formal commutator coefficients. Set the actual displacement equal to twice the variable, so the division by two disappears. At each degree the products use only lower coefficients. The first nonzero coefficients in these scaled coordinates at degrees 2–5 are 2, −12, −24, −96; degree 20 uses 1,920 steps and gives 48,922,361,856.


```js
// node. Slopes alternate left and right. All displacements in units of 2t.
const f=[0,0,1,1,0], g=[0,1,1,2,0], rev=w=>w.slice().reverse();
const cat=(...ws)=>[0,...ws.flatMap(w=>w.slice(1))];
function word(k) {
  if(k===1) return f;
  if(k===2) return cat(g,rev(f));
  const i=k<8?1:Math.floor((k-1)/2), u=word(i), v=word(k-i);
  return cat(u,v,rev(u),rev(v));
}
function test(k) {
  const w=word(k), d=k+1;
  let t=Array(d+1).fill(0n); t[1]=1n;
  for(let i=1;i<w.length;i++){
    const s=t.slice(), a=BigInt(w[i-1]), b=BigInt(w[i]), e=i%2?1n:-1n;
    for(let n=2;n<=d;n++){
      let q=0n;
      for(let j=1;j<n;j++){
        const h=n-j;
        q+=(s[j]-t[j])*(s[h]-t[h])+(b*s[j]-a*t[j])*(b*s[h]-a*t[h]);
      }
      s[n]=t[n]-e*q;
    }
    t=s;
  }
  if(t.slice(2,d).some(z=>z!==0n)||t[d]===0n) throw Error(k);
  return [d,w.length-1,String(t[d])];
}
for(let k=1;k<20;k++) console.log(test(k));
```
