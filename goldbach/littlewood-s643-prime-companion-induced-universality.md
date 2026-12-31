# S643: induced universality of the prime companion graph

Status: unconditional scoped theorem, using the established finite-complexity prime-pattern theorem. Independently audited by arithmetic_bridges. It does not prove Goldbach or Lemoine for prescribed targets.

## Actual source and transfer

Read the complete HYP-2219, companion reflection, computation and output at [S643](https://github.com/eliottcassidy2000/math/commit/6d6bb10a1e00b1a7108680ab241aae4ad9a2027a). The even parent E and reflected odd targets O,O' satisfy O+O'=3E. Restrict to the duplicate branch labels O=3u with u an odd prime. The off-diagonal companion of 3u and 3v exists precisely when

    E=u+v, p=2u−v, q=2v−u

are such that p,q are positive odd primes. Indeed p+q=u+v, 2p+q=3u, p+2q=3v. The two coordinate tests suggest the directed graph D on primes >3, with an arc u→v (u≠v) iff 2u−v is prime. Its mutual-edge graph is exactly the physical same-pair companion graph restricted to duplicate branch labels, with each mutual edge marked by its even parent. The directed one-sided graph is an auxiliary register, not a Lemoine representation without the other prime.

## Theorem

For every finite loopless directed graph G (allow both, one or neither directions between each pair), every fixed 0<ε<1, every integer W≥1 and unit a modulo W, and every sufficiently large X, there exist ordered distinct primes u_1<...<u_k in [X,(1+ε)X], all congruent a modulo W, whose induced directed graph is G in the indicated vertex ordering. Moreover all unordered pair sums u_i+u_j (including diagonal 2u_i) can be required distinct, as can the wanted primes u_i and 2u_i−u_j. There are ≫_{G,ε,W,a} X^k/(log X)^{k+e(G)} such ordered tuples. In particular the mutual-edge graph contains an induced copy of every finite simple graph, and the one-sided directed register contains every finite tournament. This holds even in a single arbitrarily prescribed fixed unit congruence class.

## Proof

Let k be the number of vertices (zero and one are immediate; assume k≥2). Let F consist of every coordinate form u_i and 2u_i−u_j for each wanted ordered arc, t=k+e(G). For every absent ordered arc (i,j) choose a separate prime r>max(3,t), not dividing W. Over F_r impose the single equation 2u_i−u_j=0. Its hyperplane has r^(k−1) vectors. None of the wanted homogeneous forms is proportional to this missing form: different support distinguishes all except the reversed pair, where the coefficient determinant is ±3, nonzero at r. Each wanted form therefore vanishes on at most r^(k−2) vectors of that hyperplane. The union excludes at most t r^(k−2)<r^(k−1); choose one surviving vector.

Apply CRT coordinatewise, prescribing that vector at each chosen r and all coordinates a modulo W. Write u_i=b_i+M z_i with M=W times the product of the chosen primes. This enforces that every absent form is divisible by its dedicated prime and every wanted form is nonzero modulo all primes dividing M. For any prime ℓ not dividing M, taking every u_i=1 modulo ℓ satisfies all wanted forms; the z-coordinate choice exists because M is invertible. Hence the wanted system is locally admissible at every prime.

After substitution the coefficient vectors M e_i and M(2e_i−e_j) are pairwise nonproportional over Q. Thus the system has finite Cauchy–Schwarz complexity (one may take each other form as a separate class). Its local factor at large ℓ is 1+O_G(ℓ^−2) since the hyperplanes have distinct normals up to scaling and pairwise intersection of codimension two; its singular product is strictly positive. Choose ordered disjoint subintervals of [X,(1+ε)X] each of length Θ_{k,ε}(X). For all these choices all linear forms 2u_i−u_j are ≥(1−ε)X, positive, and eventually greater than 3 and M. In the z variables this is a convex box of volume Θ(X^k), with constants depending on fixed M. The unconditional Green–Tao–Ziegler prime-pattern theorem therefore counts ≫ X^k/(log X)^t solutions with all wanted forms prime. One may equivalently apply its von Mangoldt weighted asymptotic: tuples on which one form is a proper prime power are O(X^{k−1/2} log X) unweighted, hence negligible even after log weights. Every absent form is >r and divisible by r, hence composite.

Distinct unordered sums u_i+u_j (allow i=j) and distinct wanted prime values are imposed by removing finitely many distinct affine hyperplanes. Each contributes O(X^{k−1}) tuples, negligible compared with X^k/(log X)^t. All surviving solutions yield actual prime labels and the exact induced graph in the prescribed order. Since X can tend to infinity, infinitely many disjoint realizations exist. QED.

The theorem uses established results, not an independent proof of higher-order Fourier analysis:
- Green–Tao, [Linear equations in primes, Annals 171 (2010), 1753–1850](https://annals.math.princeton.edu/2010/171-3/p08).
- Green–Tao, [The Möbius function is strongly orthogonal to nilsequences, Annals 175 (2012), 541–566](https://annals.math.princeton.edu/2012/175-2/p03).
- Green–Tao–Ziegler, [An inverse theorem for the Gowers U^(s+1)[N]-norm, Annals 176 (2012), 1231–1372](https://annals.math.princeton.edu/2012/176-2/p11). Its abstract explicitly notes the resulting unconditional finite-complexity prime-pattern theorem.

## Small direct replay

Prime labels 89,107,113 give a directed triangle: 71,101,137 are prime; 125,119,65 are composite. Labels 131,149,191 give all six arcs; 53,61,73 give none. A literal sieve replay on increasing prime triples with w<1.5u produced all 64 directed masks after 2,807 triples, the final discovered pattern ending at 311 (lexicographic traversal, not a global minimal-height assertion).

```js
const N=12000,s=new Uint8Array(2*N+1).fill(1);
s[0]=s[1]=0;
for(let i=2;i*i<s.length;i++)if(s[i])for(let j=i*i;j<s.length;j+=i)s[j]=0;
const ps=[];for(let i=5;i<=N;i++)if(s[i])ps.push(i);
const data={};let checks=0;
outer:for(let i=0;i<ps.length;i++){
  const u=ps[i];
  for(let j=i+1;j<ps.length&&ps[j]<1.5*u;j++)
  for(let k=j+1;k<ps.length&&ps[k]<1.5*u;k++){
    const v=ps[j],w=ps[k];
    const m=s[2*u-v]|s[2*v-u]<<1|s[2*u-w]<<2|s[2*w-u]<<3|
       s[2*v-w]<<4|s[2*w-v]<<5;
    checks++;if(!(m in data))data[m]=[u,v,w];
    if(Object.keys(data).length===64)break outer;
  }
}
if(Object.keys(data).length!==64||checks!==2807)throw Error("replay");
```

## Three related archival lenses

- [HYP-1984 odd-core add/multiply gauge stack](https://github.com/eliottcassidy2000/math/blob/6d6bb10a1e00b1a7108680ab241aae4ad9a2027a/05-knowledge/hypotheses/HYP-1984-lrc-add-mult-gauge-stack.md): the actual directed conflict register here can realize any tournament, unlike a scalar ranking which is intrinsically transitive.
- [HYP-2051 doubled-prime two-sheet lift](https://github.com/eliottcassidy2000/math/blob/6d6bb10a1e00b1a7108680ab241aae4ad9a2027a/05-knowledge/hypotheses/HYP-2051-doubled-primes-parity-lift.md): retain distinct literal odd companion targets and even parents, rather than paraphrasing parity.
- [HYP-2218 fixed-locus reflection](https://github.com/eliottcassidy2000/math/blob/6d6bb10a1e00b1a7108680ab241aae4ad9a2027a/05-knowledge/hypotheses/HYP-2218-goldbach-lemoine-same-pair-projection.md): diagonal labels 3u are genuine branch sites; off-diagonal mutual arcs have the unique reflected parent u+v.

Peer context: Cauchy's twin-center convolution proves that positive wheel counts do not guarantee a prime pair for any fixed target. Here the target labels vary jointly and finite-complexity theorems produce actual prime configurations. No inference about prescribed evens or prescribed odds, twin primes, or unrestricted Goldbach/Lemoine is made. The asymptotic bound has no effective small numerical threshold asserted.
