# S184: colored hole modules as monomial conormal quotients

**Proved:** exact weak and strict artificial atom support for every upward-closed prime-color profile rule, with arbitrary prime classes and finite or infinite holes. Sharp multigraded Dirichlet series and a finite polynomial when each color has a pure threshold. No claim about unrestricted tournament spectra, odd perfect numbers or Collatz.

Source: [S184 nearby proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/nearby/NOTE.md), which establishes the sharp 2K+1 and 2K+2 rank limits and arbitrary prime-hole series. Also read S184 synthesis, SCC-four grammar, Collatz and fixed-support odd-perfect certificates. The exact small-SCC bound is not an exclusion of SCC5 generally; S185 already finds larger-component branches. This pass extends the hole theorem in a different direction, retaining color profiles in the spirit of Ferrers prime boxes.

## 1. Arbitrary antichain model

Partition primes into d nonempty named color classes P_i. Define v_i(n)=sum_{p in P_i} v_p(n), so v(ab)=v(a)+v(b). Let A be a finite nonempty antichain of nonzero vectors in N^d (componentwise order), and U=A+N^d the upward-closed set of retained profiles. Retain precisely the n>=2 whose v(n) belongs to U. All other n>=2 are holes, potentially infinitely many. Every upward-closed set of nonzero integer profiles has such a finite minimal antichain by Dickson's lemma, although the results below only need the explicitly given A.

Write A+A for the set of pair sums, and V=(A+A)+N^d. Weak artificial atoms W have a nonempty ordinary weak factor fiber but no retained pair a<=b. Strict artificial atoms T have a nonempty ordinary strict factor fiber but no retained pair a<b. Thus primes are not artificial atoms and prime squares are not strict artificial atoms.

**Theorem:** The weak atoms are exactly n with v(n) in U minus V and |v(n)|>=2.

Necessity: if v(n) dominates a+b for a,b in A, distribute prime copies of each color into disjoint blocks of those counts and give all surplus to one block. Both products are retained and form a weak factorization. Conversely any retained factorization has profiles dominating two minimal generators, so its sum dominates a+b. Thus V is exactly the set of profiles supporting at least one retained factorization, irrespective of the individual prime identities. No enumeration of divisor heights is needed.

In the polynomial ring k[z_1,...,z_d], let I=(z^a:a in A). The weak profile sheet is the monomial basis of I/I^2, after removing degree-one profiles. This is an exact combinatorial dictionary with the conormal quotient (not a geometric construction over Spec Z). The support of I^2 is precisely V, so the two-layer relation is literal.

## 2. The diagonal correction is exactly the isolated doubling set

Define
```
D={h in A: |h|>=2 and
    for all a,b in A, a+b<=2h implies a=b=h}.
```
Then T is exactly W minus the prime squares in W, plus these additional disjoint targets:
```
n=product_{i:h_i>0} p_i^(2h_i),  p_i in P_i, h in D.
```

Proof. If n has a retained weak pair but no retained strict pair, every retained pair must be the same diagonal n=m^2 with m retained. Put h=v(m). If h is not minimal, take a in A strictly below h. Allocate prime copies for a factor of profile a and give the rest to its complement, which dominates h. The factors have different profiles, giving a strict pair. Therefore h in A. If a+b<=2h with a,b in A other than (h,h), then at least one of a,b differs from h. Choose it as the first factor's profile, putting all remaining copies in the other factor; both retained, unequal profiles. Hence h must satisfy the isolated doubling condition.

Conversely if h isolated, every retained weak split has profile h on both sides: its two minimal generators must both be h, and there is no surplus. If a color has two distinct primes in n, swap two distinguishable prime copies between the two h-blocks (possible since both have h_i>0). This makes unequal factors, so n is not strict-atomic. More explicitly, if all splits were diagonal, take one diagonal split; two distinct primes in that color each occur in both halves, so exchanging one of each gives a strict split. Thus each occupied color has a single prime in n. Then the only possible profile-h factor is product p_i^h_i, so every retained pair is diagonal. The ambient strict fiber is nonempty exactly when |h|>=2: a square of a prime has none, whereas any square of a composite has a strict proper split by taking one prime factor. This proves the formula.

The pair-sum ideal alone therefore loses the diagonal bit; the isolated doubling set plus one-prime-per-color condition restores it exactly, even when different actual integers have identical count profiles. This is the precise weak/strict analogue of named local overlap versus aggregate visibility.

## 3. Exact Dirichlet series

For real part z>1, let Q_i(z)=sum_{p in P_i}p^(-z) and
```
C_i(j;z)=[t^j] exp(sum_{r>=1} Q_i(r z)t^r/r).
```
This is the series for exactly j prime factors in one color, including repetitions. Distinct colors have independent unique factorization. Consequently
```
D_W(z)=sum_{v in U minus V, |v|>=2} product_i C_i(v_i;z)
D_T(z)=D_W(z)
 - sum_{i:2e_i in U\V} Q_i(2z)
 + sum_{h in D} product_{i:h_i>0} Q_i(2h_i z).
```
The square deletion criterion exactly says p^2 is retained but p is not. The corrections are bounded as real z decreases to 1, finite in number because A and d finite. The series are absolutely convergent there for z>1, dominated by the ordinary integer Dirichlet series.

If each color i has some pure generator, denote the smallest pure exponent by k_i>=1. Every weak profile satisfies v_i<=2k_i−1; otherwise it dominates 2k_i e_i in V. Thus the weak sum is a finite polynomial in the C_i. The strict extras have finite profile support as well. For any given palette, the exact maximal weak degree is the maximum |v| of the finite box outside V and inside U. A finite axis-aligned enumeration is complete, not an empirical height cutoff. If no pure generator exists for coordinate i, the formula remains valid but need not have finite profile support.

Monomial Hilbert series form: for finite set B, H_B(z)=sum_{v in B+N^d} z^v. Inclusion-exclusion gives H_B(z)=sum_{empty != J subseteq B}(-1)^(|J|+1) z^(componentwise max J)/product_i(1−z_i). The profile series before prime removal is H_A−H_{A+A}; discard degree-one generators for artificial atoms. This provides a second exact way to calculate the box without inspecting actual prime values.

For pure anchors and assumed Q_i(z)~c_i L^alpha_i, L=log(1/(z−1)), 0<=alpha_i<=1, c_i>0, the leading exponent of W is max alpha·v over its nonempty finite weak profiles. For alpha_i>0 the coefficient of C_i(v_i;z) at its leading power is c_i^v_i/v_i! by the cycle index (all higher prime zeta arguments bounded). For alpha_i=0 use the actual finite C_i(v_i;1), not a formal factorial approximation. Sum the positive products for all maximizing vectors. If the exponent is positive, D_T has the same leading asymptotic because its diagonal correction is bounded. This is a conditional profile asymptotic, not a prime density assertion.

## 4. Two exact special cases

A. For rectangular holes, all counts <=K_i, set A={(K_i+1)e_i}. Weak atoms have exactly one overflow color i, its count between K_i+1 and 2K_i+1, all other counts <=K_j, excluding primes. The isolated doubles are h=(K_i+1)e_i when K_i>=1. Hence the only strict additions are p^(2K_i+2) in that color. If there is one color K, this recovers the S184 full rank-ideal theorem including its sharp weak/strict bounds.

B. For monochromatic holes, each pure color i of total rank1..K_i removed (all K_i>=1); every mixed profile retained. The minimal antichain consists of (K_i+1)e_i and e_i+e_j, i<j. The weak mixed classes are exactly:
- two occupied colors i,j: counts (1,b), 1<=b<=K_j+1, or (a,1), 1<=a<=K_i+1 (count (1,1) once);
- three occupied colors: one factor each;
- four or more colors: none.
For two occupied colors both counts >=2, split two mixed factors. If only one copy of one color, the other can supply a retained pure component plus a mixed remainder exactly when its count exceeds its threshold+1. Three colors with a repeated color split into two mixed factors, and four colors split into two disjoint mixed groups. These exhaust. Pure weak atoms have the one-color S184 rank window. Isolated doubles of mixed generators e_i+e_j occur iff at least one K_i,K_j>=2, since the only competing pure split at 2e_i+2e_j needs both pure thresholds <=2. Thus strict extras include the genuinely mixed squares p^2 q^2, exactly for that cap condition (p,q in different colors). The individual prime identity is necessary: a color containing two different primes does not survive the strict test.

## 5. Exact controls and historical links

54 antichains in three colors, pure thresholds each 1–3 with and without deterministically selected mixed generators. Six formal distinct primes, two per color; all exponent vectors total <=8, rank>=2 (2,990 vectors per menu). Compare profile classifier against direct proper exponent-divisor enumeration, not against another copy of the antichain formula. 159,983 retained cases, 12,422 weak atoms, 12,550 strict atoms including 236 strict additions and 108 square deletions. These are exact finite controls, not the proof.

Three roots: S91 integral guarded-flip leakage, S104 primitive four-face valuation tariff, S160 exceptional-prime minimal presentation. Related to Shannon S194's fresh compatible-image theorem: a scalar profile can count allowed slots, but the named split still has to exist; here exact diagonal repairs require a single prime per color. Connect prior F=U+S divisor staircase, Zeckendorf/Ferrers multigrading, and the absolute-shtuka interface via the ordinary monomial conormal quotient; no absolute-shtuka existence is inferred.

## Replay (Node.js)
```javascript
console.log(Function("const le=(a,b)=>a.every((x,i)=>x<=b[i]),sum=a=>a.reduce((x,y)=>x+y,0),key=a=>a.join(\",\"),add=(a,b)=>a.map((x,i)=>x+b[i]);\nfunction profiles(dim,cap,tot=Infinity){let out=[];function f(a,left){if(a.length===dim){out.push(a);return}for(let j=0;j<=Math.min(cap,left);j++)f([...a,j],left-j)}f([],tot);return out}\nconst P=profiles(3,3).filter(a=>sum(a)>0),E=profiles(6,7,8).filter(a=>sum(a)>=2),menus=[];let seed=184;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}\nfor(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let c=1;c<=3;c++){let base=[[a,0,0],[0,b,0],[0,0,c]];menus.push(base);let mixed=P.filter(v=>v.filter(x=>x>0).length>=2&&rand()%7===0);let B=base.concat(mixed);menus.push(B.filter((v,i)=>!B.some((w,j)=>i!==j&&le(w,v))))}\nfunction v(e){return [e[0]+e[1],e[2]+e[3],e[4]+e[5]]}let checks=0,strictAdded=0,weak=0,strict=0;for(let A of menus){let M=A.map(a=>A.map(b=>add(a,b))).flat();const keep=w=>A.some(a=>le(a,w));let unique=A.filter(h=>A.every(a=>A.every(b=>!le(add(a,b),add(h,h))||(key(a)===key(h)&&key(b)===key(h))))&&sum(h)>=2);\nfor(let e of E){let V=v(e);if(!keep(V))continue;let w=!M.some(m=>le(m,V));let primeSquare=sum(e)===2&&e.some(x=>x===2),onePerColor=[0,2,4].every(i=>!e[i]||!e[i+1]);let extra=onePerColor&&unique.some(h=>key(add(h,h))===key(V));let t=(w&&!primeSquare)||extra;\nlet realW=true,realT=!primeSquare;function split(f,i){if(!realW&&!realT)return;if(i===6){if(sum(f)===0||key(f)===key(e))return;let g=e.map((x,i)=>x-f[i]);if(keep(v(f))&&keep(v(g))){realW=false;if(key(f)!==key(g))realT=false}return}for(let j=0;j<=e[i];j++)split([...f,j],i+1)}split([],0);if(w!==realW||t!==realT)throw Error(JSON.stringify({A,e,w,t,realW,realT}));checks++;weak+=+w;strict+=+t;strictAdded+=+extra;}}\nreturn {menus:menus.length,universe:E.length,checks,weak,strict,strictAdded}")());
```
