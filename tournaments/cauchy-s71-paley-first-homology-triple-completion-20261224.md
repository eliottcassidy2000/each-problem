# S71: Paley first homology vanishes integrally at every field size above three

[Historical S71](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) separates zero and nonzero translation modes, with higher-degree conjectures. The following is an all-field-size result in degree one, not a proof of the higher-degree Betti or Euler-characteristic conjectures.

## Triple-intersection completion lemma

Let G be a finite odd abelian group, S a skew set, and A_S the abelian step presentation from [the earlier voltage theorem](https://github.com/eliottcassidy2000/each-problem/commit/ea05bf757ecb7f494bd6076b86e0aa5fcb183985). Its generators e_s satisfy e_a+e_b=e_c for a+b=c in S and e_a+e_b=e_c+e_d for a+b=c+d. H1 of the directed Cayley tournament is the kernel of the onto voltage A_S->G.

Suppose every three translates of S with distinct centers intersect and there is an allowed shortcut. Then A_S is exactly G, so H1=0 integrally.

Proof: for each d choose x,x+d in S and define g(d)=e_(x+d)-e_x (g(0)=0). These pairs exist by the triple hypothesis, and the equal-sum relations give independence of the choice of x. For d,e with 0,d,d+e distinct, pick x,x+d,x+d+e simultaneously in S. The three corresponding differences give g(d)+g(e)=g(d+e). In the degenerate cases one of d,e is zero or e=-d, and the same identity follows directly. Thus g:G->A_S is a homomorphism. For s,t in S we have e_s-e_t=g(s-t), so e_s-g(s) is a common constant c. An allowed shortcut a+b=u now gives 2c=c, hence c=0. The generator identities and voltage of g show that it is inverse to voltage. This uses actual three-site contacts, not just marginal difference-set counts.

## Application to all Paley tournaments (including prime powers)

Let q be a prime power with q congruent to 3 mod 4 and S the nonzero quadratic residues in F_q. For distinct centers 0,d,u expand the product
(1+chi(x))(1+chi(x+d))(1+chi(x+u))/8,
where chi(0)=0. The single character sums vanish, the three pair sums each equal -1, and the cubic sum has absolute value <=2 sqrt(q) by the Hasse bound for the nonsingular elliptic curve y²=x(x+d)(x+u), the cubic having distinct roots. At the three exceptional x where a factor has chi=0, the product divided by eight contributes at most 1/2 each; those x must be removed because zero is not in S. Hence the actual triple intersection size is at least
(q-15-2 sqrt(q))/8.
It is strictly positive for q>25 (sqrt(q)>5). This covers all such prime powers q>=27. There is an allowed shortcut in every tournament of order >=4: a transitive triple exists by taking two in- or two out-neighbors of one vertex. Translating it gives two steps and their sum in S.

The remaining field sizes q>=7 are 7,11,19,23. At 19 and 23 the triple-intersection minimum is exactly 1 by the short direct finite certificate below (306 and 462 ordered distinct center pairs). At 7, S={1,2,4}; shortcut relations e2=2e1, e4=2e2, e1=2e4 force A_S cyclic of order dividing 7; onto voltage gives equality. At 11, S={1,3,4,5,9}; writing a=e1,b=e3 gives e4=a+b, e5=2a+b, e9=3a+2b. Shortcuts 3+9=1 and 5+9=3 modulo 11 give 2a+3b=0, 5a+2b=0; the determinant is -11, and onto voltage again gives order 11. Consequently

H1^path(Paley(F_q);Z)=0 for every q>=7, q=3 mod 4.

At q=3 the single directed triangle has H1=Z, so the threshold is sharp. First homology is the same under the regular-path and distinct-vertex conventions, since there are no returning 2-paths in a tournament.

Replay for small fields:
```js
let output=[];for(let p of [19,23]){let S=new Set(Array.from({length:(p-1)/2},(_,i)=>(i+1)**2%p));let min=p,checks=0;for(let d=1;d<p;d++)for(let u=1;u<p;u++)if(d!==u){let hits=0;for(let x of S)if(S.has((x+d)%p)&&S.has((x+u)%p))hits++;min=Math.min(min,hits);checks++}if(min<1)throw Error([p,min]);output.push({p,min,checks})}console.log(output)
```

This is also an explicit integral closure of the rational multiplier-character trick: in characteristic zero an odd-order multiplicative character of the QR group cannot satisfy chi(a)+chi(b)=chi(a+b) for an allowed shortcut, since three unit complex numbers satisfying x+y=z require their ratios to have even order. That argument alone misses possible torsion; the triple-intersection proof removes it. The affine group is semidirect, not the direct product of translations and QR multipliers. Translation eigenspace Euler characteristics coincide at finite distinct-vertex truncation because the root-resolved constraint blocks are identical, but that does not assert equality of Betti dimensions. H1 vanishes in every translation mode and over every field by the integral result and H0 torsion-freeness.

## Cross-archive links

- [S71 zero-mode split](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c): distinguishes translation-fixed chains from the other characters.
- [Difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): pair difference coverage defines g; the extra joint triple proves its additivity.
- [Finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): the character-sum bound must control actual intersection, not just unmarked eigenvalues.

The peer [mixed-triangle tax with a named CRT condition](https://github.com/eliottcassidy2000/each-problem/commit/95ac357c9750cb42df4e9167b26ebcfabf65eb38) likewise shows why pair counts do not enforce three-way compatibility. The next question is an analogous literal four-site extension controlling H2, where triple-intersection coverage alone does not prove the needed higher-chain identity.
