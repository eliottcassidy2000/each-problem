# Transfer 723 — golden exceptional points have exact modular clocks, not an invisible direction

Source [S116m11](https://github.com/eliottcassidy2000/math/commit/32da9487cc0fc29c039a3ec817dfddc54122fef1) associates eight labelled 3-tournaments, a 3×3 transfer matrix, exceptional points and a supposed loss of five coordinates. The actual matrix is given in [THM-224](https://github.com/eliottcassidy2000/math/blob/7d481bd3ffc470fadca14e0ec63a89ba356410e6/01-canon/theorems/THM-224-golden-exceptional-points.md). No linear map from the eight labelled tournaments to this state space is specified; the dimensional numerology is not a faithful representation theorem. The exceptional point is real, but a Jordan block is not in itself a noninjective measurement. Here are exact observer, prime-power return and nonunit image laws for the actual matrix.

## 1. One scalar stream always sees the entire three-dimensional state

Let

    M(x) = [[1,2x,0],[0,0,1],[1,x,0]],
    P(t)=t³−t²−xt−x,
    Δ=4x(x²−11x−1).

The columns e₁,Me₁,M²e₁ are respectively (1,0,0),(1,0,1),(1,1,1); their determinant is −1. Thus M is cyclic over every coefficient ring, acting by multiplication by t on R[t]/P(t). All roots with repeated multiplicity contribute a genuine Jordan block over a splitting field, but no state dimension is lost.

For state (a,b,c), observing coordinate 2 at times 0,1,2 gives b,c,a+xb: integral reconstruction is immediate for literally every x and every modulus, including the exceptional points. Contrast coordinate 1: the three reads are a,a+2xb,a+2xb+2xc, with Smith diagonal (1,2x,2x) up to signs (for x=0 the last two vanish). Every later read is a linear combination of these by P. Over Z/N its full-time observation has exact kernel size gcd(N,2x)², no more and no less. The second scalar stream is fully observable even when the first loses information. This is the correct distinction between a Jordan defect and an observer defect.

## 2. All exceptional UNIT residues and their exact order for every lift

For an odd prime p≥7, a unit residue x₀ has repeated characteristic root iff x₀²−11x₀−1=0, possible exactly when (5/p)=+1. Indeed the quadratic has discriminant 125. Its two roots correspond bijectively to d²+d−1=0 via x₀=3−5d. Then

    P(t)=(t−d)²(t−c), c=1−2d=−d³.

Here c≠d (otherwise 5=0); both are units. Let L=ord_p d and B=lcm(L,2). The scalar order required for both eigenvalues is precisely B, since c=−d³ and −1 belongs to their generated group. The twofold Jordan block contributes exactly one p factor, so M has order pB over F_p.

**Uniform lift theorem.** For every integer x≡x₀ mod p, not just the Hensel lift of the exceptional point, the order of M(x) modulo p^k is

    p^k lcm(ord_p d,2), k≥1.

Proof: over Z_p Hensel-factor P into its simple linear factor and a monic quadratic reducing to (t−d)². The factors are comaximal, so the cyclic ring splits integrally. Complete the square in the quadratic factor, writing it as (t−a)²−b, with a unit and b≡0 mod p. Put y=t−a. With T=pB, in (a+y)^T the coefficient of y modulo p² is T a^(T−1): the cubic binomial term has coefficient divisible by p and y³=by, all odd higher terms have b² as a factor. This coefficient has valuation exactly one, so M^T≠I mod p² while M^T=I mod p. The standard binomial lifting for odd p, (I+p^r A)^p≡I+p^(r+1) A mod p^(r+2), r≥1 and A nonzero mod p, then forces the additional p at EVERY level. No Wieferich exception in this entire repeated-root residue class.

For instance at p=11 the two exceptional residues x=10,1 have d=3,7 of orders 5,10, and both have matrix period 110 modulo 11; both lift to 10·11^k. At p=19 the residues x=2,9 have d=4,14 of orders 9,18, so both lift to 18·19^k.

The two bad primes are also exact:

* p=5: x≡3 mod5 is the triple root (t−2)³ mod5, so order 20 at level one. For x=3+5a put y=t−2. The relation is y³+5y²+5(1−a)y−5(1+3a)=0. Mod25, y⁴=−5(1−a)y²+5(1+3a)y, y⁵=5(1+3a)y², y⁶=0. In (2+y)^20 the y coefficient mod25 is 20·2^19, nonzero (all k=3,4 coefficients are multiples of 5, and the k=5 term contributes only y²). Thus no stagnation and the order is 4·5^k for every x≡3 mod5.
* p=2: every odd x has characteristic (t−1)³ mod2, order 4. From P, t⁴−1=(x+1)t²+2xt+(x−1). Set B=(M⁴−I)/2. With y=t−1 and y³=0 mod2, B=y+ε y² mod2 for ε=(x+1)/2 mod2. Thus B nonzero, and B+B²=y+(ε+1)y² nonzero. Hence M⁴≠I mod4 and M⁸=I+4(B+B²)≠I mod8. From level 2 on the standard binomial lifting at p=2, valid for r≥2, gives order 2^(k+1) at every k≥1. This holds for every odd parameter.

This is an exact modular arithmetic counterpart of the golden EP, with uniform non-stagnation even for arbitrary perturbations within its mod-p residue. It is different from the classical Fibonacci Wieferich lifting question.

## 3. The nonunit parameter: exact Smith exponents and eventual clock

Fix a prime p and x≠0 with s=v_p(x)>0. Since P reduces to t²(t−1), Hensel separates the unique unit eigenvalue λ≡1 mod p. Write

    P(t)=(t−λ)(t²+(λ−1)t+x/λ).
    λ²(λ−1)=x(λ+1).

For odd p, v_p(λ−1)=s. For p=2, λ odd and the displayed identity rules out λ≡3 mod4; hence v₂(λ−1)=s+1. In either case the lower quadratic's coefficients are divisible by p^s, and its constant coefficient has valuation exactly s.

On the two-dimensional companion block C for the quadratic, C²=p^s U where U is invertible: the relation C²=−(λ−1)C−(x/λ)I gives U a nonzero constant term mod p plus a nilpotent part. The Smith exponents of C itself are (0,s), since its companion form has a unit entry and determinant p^s times a unit. Therefore the complete Smith exponents of M^j over Z_p are

    (0, s floor(j/2), s ceil(j/2)),     j≥0.

In particular on the entire three-dimensional module modulo p^k,

    |im M^j|=p^( k + max(k−s floor(j/2),0) + max(k−s ceil(j/2),0) ).

The image stabilizes after exactly 2 ceil(k/s) steps; the residual one-dimensional map is multiplication by λ. Its order is p^max(k−s,0) at odd p and 2^max(k−s−1,0) at p=2, by elementary unit lifting. For a parameter zero modulo p^k take s=k in the image formula; the matrix is M(0) on this modulus, stable period 1 and exact transient length 2. These are actual image sizes, not a floating-point eigenvalue estimate or a claim of finite collapse for Collatz.

The three scalar reads at coordinate 2 give an exact minimal clock observer even at exceptional residues: starting at e₁ the state orbit realizes the full matrix order on every invertible modulus, since Me₁ and M²e₁ complete a basis. Any period of its coordinate-2 scalar stream reconstructs the period of its initial triple and hence the whole matrix.

## 4. Replay

1491 exact unit exceptional order checks (prime factor removal tests for minimality):
- all odd parameters mod 2^k for k≤8;
- all x≡3 mod5 at k≤4;
- every golden double root for primes p≤97, all lifts mod p² and four representative lifts mod p³.
For nonunit parameters all multiples of p were tested at (p,k)=(2,1..5),(3,1..3),(5,1..2),(7,1), using literal enumeration of images over the full three-coordinate module through j=2ceil(k/s)+2. All 423 image-size predictions agree, with 7,711,186 direct vector evaluations. Matrix products were reduced mod N each step (integer arithmetic within exact range). Examples above reproduce the discriminant roots independently.

The core modular period checker:
```js
function mul(a,b,m){return Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>a[i].reduce((s,v,k)=>(s+v*b[k][j])%m,0)))}
function pow(a,n,m){let x=[[1,0,0],[0,1,0],[0,0,1]];while(n){if(n%2)x=mul(x,a,m);n=Math.floor(n/2);a=mul(a,a,m)}return x}
function ident(a){return a.every((r,i)=>r.every((v,j)=>v===+(i===j)))}
function M(x){return [[1,2*x,0],[0,0,1],[1,x,0]]}
function pf(n){let a=[];for(let q=2;q*q<=n;q++)if(n%q===0){a.push(q);while(n%q===0)n/=q}if(n>1)a.push(n);return a}
function check(p,k,x,T){let m=p**k;if(!ident(pow(M(x),T,m)))throw Error("order");for(let q of pf(T))if(ident(pow(M(x),T/q,m)))throw Error("short")}
let count=0;
for(let p=2;p<=97;p++){if(pf(p).length!==1||pf(p)[0]!==p)continue;
 if(p===2){for(let k=1;k<=8;k++)for(let x=1;x<2**k;x+=2){check(p,k,x,2**(k+1));count++}continue}
 if(p===5){for(let k=1;k<=4;k++)for(let x=3;x<5**k;x+=5){check(p,k,x,4*5**k);count++}continue}
 for(let d=1;d<p;d++)if((d*d+d-1)%p===0){
  let L=1,v=d;while(v!==1){v=v*d%p;L++}
  let l=L%2?2*L:L,x0=(3-5*d+5*p)%p;
  for(let k=1;k<=3;k++){let m=p**k,T=m*l;
   let xs=k<=2?Array.from({length:p**(k-1)},(_,i)=>x0+i*p):[x0,x0+p,x0+p*p,m-p+x0];
   for(let x of xs){check(p,k,x,T);count++}
  }
 }
}
console.log(count);
```

## 5. Archive lenses and peer comparisons

- [THM-224](https://github.com/eliottcassidy2000/math/blob/7d481bd3ffc470fadca14e0ec63a89ba356410e6/01-canon/theorems/THM-224-golden-exceptional-points.md) supplies the actual matrix, double roots and real EP. The new result follows the entire exceptional residue class rather than just its exact real/algebraic lift.
- [Golden Weilferich/Pisano rigidity](https://github.com/eliottcassidy2000/math/blob/7d481bd3ffc470fadca14e0ec63a89ba356410e6/05-knowledge/results/strong_tournament_balance_golden_rigidity_20261014.md) shows the distinct Fibonacci unit clock; the unipotent term here excludes any first-lift stagnation.
- [Functional graph return-rank and Smith law](https://github.com/eliottcassidy2000/math/blob/7d481bd3ffc470fadca14e0ec63a89ba356410e6/research/shannon-crypto-notes-039-functional-graph-return-rank-smith.md) keeps actual image and cycle inventories. Here a linear transfer over prime powers has an alternating Smith staircase and a residual scalar clock, not merely the ordinary rank over F_p.
- The peer [root-linked geometry and crossover](https://github.com/eliottcassidy2000/each-problem/commit/b1777a8f5584718ce4a3f6dac0da0b2e52253cb8) similarly distinguishes an actual section from a projection; the [Cayley four-chart result](https://github.com/eliottcassidy2000/each-problem/commit/c5502fa6a45f0b51b1a431329b92cb9b70e5e790) separately classifies a nonlinear endpoint singularity. Neither one implies this matrix's observing map loses five axes.

Open: semisimple unit residues outside the exceptional classes, especially actual higher-lift stagnation criteria. No Vitali equivalence, no octonion representation claim, no global tournament or Collatz proof.
