# Erdős 1111 and exact multiplication-table gcd graphs: the binary seam creates triangle-free universality, but not a counterexample

## Scope

The open strengthening of Erdős 1111 at $c=4$ asks for a bounded-clique, high-chromatic-number dichotomy involving anticomplete 4-chromatic induced subgraphs. [McKenna's linked construction at commit 21237b7](https://github.com/mysticflounder/erdos-1111/blob/21237b7631f9bb0f4d7f9925c90f9a90109fc7a5/proof.md) solves the negative answer at $c=5$ (following Liu–Meng's $c=7$ disproof) but leaves $c=4$ open. Our [earlier model-specific packing obstruction](https://github.com/eliottcassidy2000/each-problem/commit/510fd7200adb062f283469f1c39b5f4c48502bfd) concerns its layered random graph. This note instead studies deterministic divisor-board graphs.

For $n>1$ and a set $D$ of proper positive divisors of $n$, let $G(n,D)$ have vertex set $\mathbb Z/n$ and adjacency
$$
 x\sim y\quad\Longleftrightarrow\quad \gcd(x-y,n)\in D.
$$
These standard gcd-graphs are the integral circulants (see [Bašić–Ilić, On the clique number of integral circulant graphs](https://arxiv.org/abs/1104.1107) and the older Klotz–Sander work cited there). No historical novelty claim is made for the gcd-graph definition or the elementary fixed-modulus chromatic inequalities. We prove a finite exact triangle compiler, an arithmetic triangle-free induced universality construction, and an anticomplete packing obstruction to using that particular full ambient host for $c=4$.

## 1. Squarefree moduli cannot carry unbounded chromatic number at fixed clique cutoff

For $d\in D$, let $p$ be the least prime dividing $n/d$. The $p$ residues
$$
0,d,2d,\ldots,(p-1)d
$$
form a clique: all nonzero differences among their coefficients have magnitude less than $p$ and are coprime to $n/d$, so each edge's gcd is exactly $d$.

Suppose $\omega(G)<t$. Every $d\in D$ then has some prime $p<t$ with $v_p(d)<a_p=v_p(n)$. For an edge with that chosen $p$, the two residues have distinct base-$p$ digits at the index $v_p(d)$ (numbering from zero) in their CRT projection to $\mathbb Z/p^{a_p}$. Thus colouring by the joint digit tuple at every marked index $(p,v_p(d))$ for every $p<t$ and $d\in D$ is proper. In particular
$$
\chi(G)\le\prod_{p\mid n,\,p<t}p^{a_p}.
$$
If $n$ is squarefree this is bounded by the primorial of all primes below $t$, independent of $n$ and $D$. At $t=3$ only a binary digit can pay the edge obligation, so triangle-free squarefree gcd graphs are bipartite; for odd squarefree $n$ they are edgeless.

For **arbitrary** $n$ the triangle-free condition implies every allowed divisor $d$ has $v_2(d)<v_2(n)$ (if $n$ is odd no edge is possible). Let $\mathcal L=\{v_2(d):d\in D\}$. The actual binary digit set gives the sharper bound
$$
\boxed{\chi(G)\le2^{|\mathcal L|}.}
$$
Consequently any sequence of triangle-free full gcd graphs of unbounded chromatic number must use unboundedly many distinct binary depth levels. The mere squarefree prime support of an integer Giuga or prospective Agoh–Giuga number cannot be used as such a full-graph high-chromatic construction. The next theorem explains why the repeated binary direction is substantial, not cosmetic.

## 2. Exact local triangle compiler on the divisor board

Write $n=\prod_p p^{a_p}$. For a residue difference use the valuation truncated at $a_p$ (zero has value $a_p$), equivalently the valuation of its gcd with $n$. For a candidate labelled triangle prescribe the three gcds $d_{12},d_{13},d_{23}\in D$.

**Criterion.** These edge profiles form an actual triangle if and only if at every $p\mid n$ one of the following holds:
- all three valuations equal $a_p$;
- the minimum truncated valuation is strictly below $a_p$ and occurs exactly twice;
- the three valuations all equal the same value below $a_p$ and $p\ge3$.

Indeed, the first differing digit among three local residues partitions their three names into either two or three classes. With two classes, the minimum occurs on exactly the two cross pairs; with three distinct digits the minimum occurs on all three pairs, possible only for $p\ge3$. Conversely prescribe a common prefix of the appropriate length, choose two or three next digits as required, and, if one pair has a larger valuation, give it its prescribed further common prefix and next split (or equality). These local assignments can be made independently at the primes, and CRT combines them. Since all $d_{ij}$ are proper divisors, no global pair coincides.

There is also an exact multiplicity formula. Let $(s,t,u)$ be the sorted local three valuations in $\{0,\ldots,a\}$, and define $K(p,a;s,t,u)$ to be the number of ordered local residue triples. The expression depends only on the sorted valuations, but counts assignments with the three **specified** pair labels (not all permutations of them):
$$
K=
\begin{cases}
0&s<t,\\
p^a&s=t=u=a,\\
(p-1)(p-2)p^{3a-2s-2}&s=t=u<a,\\
(p-1)p^{2a-s-1}&s=t<u=a,\\
(p-1)^2p^{3a-s-u-2}&s=t<u<a.
\end{cases}
$$
For the equal-depth nontrivial case, choose the common prefix, the ordered distinct next digits, and arbitrary tails. For the unequal-depth case choose instead two next digits, the singleton's arbitrary tail, the deeper common prefix of the remaining pair, and its own split unless that pair is identical. Multiplying these choices gives the displayed powers.

Thus the number of unoriented triangles of $G(n,D)$ is exactly
$$
\frac16\sum_{(d_1,d_2,d_3)\in D^3}
 \prod_{p^a\parallel n}K\bigl(p,a;\operatorname{sort}(v_p(d_1),v_p(d_2),v_p(d_3))\bigr).
$$
The factor six removes the six labelled orders of each physical triangle. This compiler depends on the divisor profiles rather than enumerating the entire multiplication-table residue universe. It is a direct, exact arithmetic test, not a spectral proxy.

### Replay

The following independent finite check tests 1,106 local valuation-count cases on $p^a\le125$, $p=2,3,5$, and all 818 divisor-set circulants for $2\le n\le36$. All agree with direct physical triangle enumeration; 676 of the 818 graphs have a triangle.
~~~js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function facts(n){let a=[];for(let p=2;p*p<=n;p++)if(n%p===0){
  let k=0;while(n%p===0){n/=p;k++}a.push([p,k])}
  if(n>1)a.push([n,1]);return a}
function val(d,p,a){let i=0;while(i<a&&d%p===0){d/=p;i++}return i}
function local(p,a,x,y,z){let [s,t,u]=[x,y,z].sort((a,b)=>a-b);
  if(s<t)return 0;if(s===a)return p**a;
  if(s===u)return p**(3*a-2*s-2)*(p-1)*(p-2);
  if(u===a)return p**(2*a-s-1)*(p-1);
  return p**(3*a-u-s-2)*(p-1)**2}
let lc=0;
for(let p of [2,3,5])for(let a=1;p**a<=125;a++){
  let n=p**a,c=new Map;
  for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++){
    let k=[val((x-y+n)%n,p,a),val((x-z+n)%n,p,a),
           val((z-y+n)%n,p,a)].join(",");
    c.set(k,(c.get(k)||0)+1)
  }
  for(let x=0;x<=a;x++)for(let y=0;y<=a;y++)for(let z=0;z<=a;z++){
    if(local(p,a,x,y,z)!==(c.get([x,y,z].join(","))||0))
      throw Error("local");
    lc++;
  }
}
let gc=0,nonzero=0;
for(let n=2;n<=36;n++){
  let ps=facts(n),ds=[];
  for(let d=1;d<n;d++)if(n%d===0)ds.push(d);
  for(let mask=0;mask<2**ds.length;mask++){
    let D=ds.filter((d,i)=>(mask>>i)&1),S=new Set(D),count=0;
    for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(S.has(gcd(y-x,n)))
      for(let z=y+1;z<n;z++)
        if(S.has(gcd(z-x,n))&&S.has(gcd(z-y,n)))count++;
    let t=0;
    for(let x of D)for(let y of D)for(let z of D)
      t+=ps.reduce((r,[p,a])=>r*local(p,a,val(x,p,a),val(y,p,a),val(z,p,a)),1);
    if(t!==6*count)throw Error("global");
    gc++;if(count)nonzero++;
  }
}
console.log({lc,gc,nonzero});
~~~

## 3. One repeated binary axis makes triangle-free gcd graphs induced-universal

**Theorem.** For every finite triangle-free graph $H$ on $h\ge2$ named vertices and every choice of distinct odd primes $p_1,\ldots,p_h$, put
$$
a=\lceil\log_2 h\rceil,\qquad
n=2^a\prod_{j=1}^h p_j.
$$
There is an explicitly determined divisor set $D_H$ for which the whole graph $G(n,D_H)$ is triangle-free and contains an induced copy of $H$.

**Construction.** Assign the vertices of $H$ distinct binary residues $b_v\in\{0,\ldots,2^a-1\}$. Encode vertex $v$ by its CRT label
$$
x_v\bmod 2^a=b_v,\qquad
x_v\bmod p_j=
\begin{cases}0&j=v,\\1&j\ne v.\end{cases}
$$
For each edge $uv$ of $H$ let
$$
\ell_{uv}=v_2(b_u-b_v),\quad
d_{uv}=2^{\ell_{uv}}\prod_{j\notin\{u,v\}}p_j,\qquad
D_H=\{d_{uv}:uv\in E(H)\}.
$$
Each pair of distinct encoded vertices differs at precisely its two name-coordinates, and at the binary depth assigned to that pair. Consequently the encoded induced graph is exactly $H$ (the missing odd prime support uniquely marks the unordered pair).

**Triangle exclusion.** An arbitrary allowed edge in the full $G(n,D_H)$ has odd-coordinate difference support equal to the two endpoints of some edge of $H$, together with the corresponding binary depth. If three such allowed edges formed a triangle, then at every odd coordinate the number of these three pair-differences that are nonzero could not be exactly one: two equalities would imply the third. Thus the three marked edges of $H$, counted with repetition, form a three-edge multigraph of minimum positive degree at least two. There are only two possibilities. If an edge repeats but the third is different, the third has some new endpoint of degree one, impossible. If all are distinct, their underlying simple graph has three edges and minimum positive degree at least two, hence is a triangle of $H$, impossible. The remaining possibility is three copies of the same edge. Then all three binary valuations equal $\ell_{uv}<a$, forbidden by the $p=2$ part of the exact triangle criterion. All cases contradict a triangle.

This proves the theorem. In combination with arbitrary-high-chromatic triangle-free graphs (e.g. the classical Mycielski family), it follows that **full integral circulants are not χ-bounded by clique number**. The squarefree restriction in Section 1 is therefore genuinely necessary; the binary depth axis can supply arbitrarily high chromatic number even though the odd valuation board uses only two differing coordinates per edge.

It also yields a precise conditional reduction: the triangle-free $c=4$ problem is equivalent to its restriction to **induced subgraphs** of this explicit family of triangle-free gcd circulants. The forward implication is immediate; the reverse follows by embedding each arbitrary triangle-free graph $H$ as the named induced copy above. An argument applying only to the full arithmetic hosts, however, need not transfer to their induced subgraphs.

## 4. Why the full host is nonetheless not a c=4 counterexample

The same construction has an exact obstruction. Fix an integer $L\ge2$ and choose all odd primes $p_j\ge2L$. For any word $\mathbf c=(c_1,\ldots,c_h)\in\{0,\ldots,L-1\}^h$, relabel the two values used at each odd coordinate as
$$
0\mapsto2c_j,\qquad1\mapsto2c_j+1
$$
and keep the binary labels fixed. This gives another induced copy $H_{\mathbf c}$, since the pairwise odd equality pattern is unchanged. If two words differ at at least three positions, every cross pair between their copies differs at all those positions, because the relabelled two-symbol alphabets are disjoint at a changed coordinate. But every allowed edge differs in exactly two odd coordinates. Thus $H_{\mathbf c}$ and $H_{\mathbf c'}$ are disjoint and anticomplete.

Take a code $\mathcal C$ of length $h$, alphabet size $L$, minimum Hamming distance three. The elementary greedy packing proof supplies
$$
|\mathcal C|\ge
\left\lceil\frac{L^h}{1+h(L-1)+\binom h2(L-1)^2}\right\rceil:
$$
repeatedly choose a word and discard only words at Hamming distance at most two from it. The resulting copies are mutually anticomplete. Alternatively fix three coordinates and choose their words to be $(j,j,j)$, $j=0,\ldots,L-1$, with the other coordinates constant, giving at least $L$ anticomplete copies for $h\ge3$.

Hence if $\chi(H)\ge4$, this construction contains whole packs of mutually anticomplete 4-high (indeed $\chi(H)$-high) sets, quantitatively many when the unused label alphabets are large. It cannot supply a triangle-free counterexample at $c=4$ merely by retaining the whole ambient gcd graph. This is a deterministic, finite obstruction closely paralleling the prior random-model packing theorem, now with literal disjoint CRT label banks instead of asymptotic probabilities.

## Three links to the arithmetic archive

- [Exact cyclic-sheet gcd graph](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/01-canon/theorems/THM-3387-exact-cyclic-sheet-cover-atlas-and-q2-gcd-graph.md) keeps the prime-power sheet incidence; the exact triangle criterion likewise cannot be inferred from an unmarked total gcd. It is the first differing valuation digit at each prime that decides actual closure.
- [The two-sided Collatz multiplication-table graph](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/collatz-two-sided-multiplication-table-graph-and-exact-seams.md) already contrasts actual modular nodes with graph arcs labelled by distinct table sizes. Here the squarefree board alone is bipartite when triangle-free, while a genuine repeated binary seam enables universal graph complexity.
- [Giuga arithmetic block-lattice](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/giuga_block_lattice_20261014f.md) preserves squarefree marked prime labels. Using only that divisor support in a full gcd graph cannot give high chromatic number at fixed clique number; transporting a polynomial or integer Giuga certificate into a high-chromatic construction requires a different observable from mere gcd classes.

The unresolved direction is precise: can one keep the useful marked binary-depth representation while destroying the independent CRT relabelling freedom that generates anticomplete replicas, without giving away the high chromatic number or introducing triangles? This note supplies neither an unrestricted $c=4$ proof nor a counterexample.


### Independent short-cycle barrier

The source's arbitrarily large *girth* target cannot be carried over to any full abelian Cayley graph of degree at least three, even without a gcd restriction. If a symmetric connection set contains two generators $s,t$ with $s\ne\pm t$, then $0,s,s+t,t$ are four distinct vertices forming a 4-cycle. A connection set of size at least three always has such a pair. Thus girth at least five forces degree at most two and chromatic number at most three in this whole class. Our induced universality concerns triangle-free hosts (girth at least four), not high-girth full Cayley hosts. Passing to induced subgraphs can delete those parallelogram cycles, but also abandons the full group symmetry used in the arithmetic compiler.
