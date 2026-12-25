# A real borrow bit couples the two- and three-adic clocks: four forbidden residues modulo 18

Archive transfer 552/5413: [Kind-Pasteur S106i](https://github.com/eliottcassidy2000/math/commit/107b4da447b1ed4c7694c767e5770968d5fe71a0) likens real, complex and p-adic information to distinct organs. It incorrectly assumes an embedding Q_p -> R and a universal six-site synchronization. There is no field embedding Q_p into R: for odd p, the negative integer 1−p is a square in Q_p by lifting its simple root modulo p; for p=2, −7≡1 mod8 is a square. These cannot be real squares. A finite integral recurrence can instead be read in every completion, with its real rounding bit recorded as an additional observable.

Here is an actual obstruction and exact density law for the tribonacci real floor. Let L_n=Tr(tau^n) be the trace and F_n=floor(tau^n) for tau as before. For all n>=7, F_n=L_n−epsilon_n, where epsilon_n is a bit asymptotically fair on every fixed index progression by [pass 550](https://github.com/eliottcassidy2000/each-problem/commit/59f8f0427f7956ccafcfa1ebc4a2dc15ef4959e0).

**Theorem.** For every r>=2, the image of F_n modulo 8·3^r, over n>=7, consists exactly of residues x satisfying
```
x odd:  x mod9 is not 0 or 6;
x even: x mod9 is not 8 or 5.
```
Every allowed residue has positive natural density. Equivalently, modulo 18 the excluded residues are 8,9,14,15, and they are the only restrictions at arbitrary 3-adic precision jointly with three dyadic bits. F_n alone is surjective modulo every 3^r. Hence the separate three-adic image misses these coupled obstructions. The floor is surjective modulo 8 as well; its joint density support is 7/9 of all residues. This is a result for one arithmetic sequence, **not** for unrestricted Hamilton counts.

## Trace lift and actual support

Let M be the integer companion with rows (0,1,0),(0,0,1),(1,1,1). Then L_n=tr(M^n) with L_0,L_1,L_2=3,1,3. Exact multiplication gives
```
M^13=4I+9C,
C=[[30,47,56],[56,86,103],[103,159,189]].
```
For every h>=0 cubing inductively gives
```
M^(13·3^h)=4^(3^h) I + 3^(h+2) C_h,    C_h≡C mod3.
```
Indeed the linear term in the cube is 3 a²·3^(h+2) C_h with a≡1 mod3, and quadratic/cubic terms have at least one extra factor after division. Also (4^(3^h)−1)/3^(h+1)≡1 mod3 by cubing. Thus 13·3^(r−1) is a period modulo 3^r.

The thirteen base values modulo9 are
```
3,1,3,7,2,3,3,8,5,7,2,5,5.
```
In particular the four classes divisible by 3 (b=0,2,5,6) all have residue 3 mod9; multiplying by 4^j fixes that residue. There are three base classes with residue1 mod3 and six with residue2 mod3.

For a unit trace branch n=b+13j, comparing j and j+3^h yields
```
(L_(b+13(j+3^h))−L_(b+13j))/3^(h+1) ≡ L_b mod3.
```
The same computation for any j, combined with a repeated one-digit increment, shows that each unit branch maps j modulo3^(r−1) bijectively to the residue class L_b mod3 at precision 3^r.

For the singular branch b=2, L_b=3 and tr(M² C)≡0 mod3. Therefore the normalized increment after dividing by 3^(h+2) is 1 mod3 at all h>=0, all j: the scalar part contributes L_(b+13j)/3≡1 mod3, and the C_h term gives tr(M^(b+13j) C_h)≡tr(M² C)≡0. Hence even this branch is an isometry after removing the two fixed ternary digits. It covers every residue 3 mod9 at every larger precision. The other singular branches cannot create residues 0 or6 mod9. Together these prove the exact trace image (all units, all residues 3 mod9, and no other multiples of3). The unit trace density at a given residue modulo3^r is exactly 3/(13·3^(r−1)) for residues 1 mod3 and 6/(13·3^(r−1)) for residues 2 mod3. Also P(3|L_n)=4/13 and P(9|L_n)=0.

At modulus8 the recurrence repeats its state after eight indices; the trace values are (3,1,3,7,3,5,7,7), all four odd residues. Thus trace is always odd, the two index periods 8 and 13·3^(r−1) are coprime, and all combinations of those trace images occur by CRT. On any index progression with that common period the real borrow bit selects either trace or trace−1 half the time, by irrational rotation. For odd x only the trace itself is possible; for even x the trace must be x+1. Substitute these into the exact trace image to prove the theorem.

## A valuation law rather than just a forbidden bank

Conditioned on F_n odd, v_3(F_n) is 1 with probability 4/13 and is 0 otherwise. Conditioned on F_n even, for every a>=1,
```
P(v_3(F_n)>=a | F_n even)=3/(13·3^(a−1)).
```
Indeed F_n even means epsilon_n=1, and F_n divisible by 3^a then means the trace is 1 mod3^a, whose full uniform unit-branch density was proved above. Consequently unconditionally P(v_3(F_n)>=1)=7/26, and for a>=2 the tail is 3/(26·3^(a−1)). This is an exact split of the real-floor valuation law by a single physical dyadic bit. The signs are independent of each finite trace congruence, not the residues of the rounded integers themselves. More generally, for any finite modulus Q, uniform index along a trace period plus an independent fair borrow generates the full limiting floor distribution. The common irrational angle also gives the joint signed normalized real error 2cos(n theta) with its arcsine law conditional on every fixed trace residue.

## Exact replay

The finite test below verifies all residue sets through precision 3^9, totaling 236,184 residue checks. These checks do not replace the lifting proof.
```js
let checks=0,stats=[];
for(let r=1;r<=9;r++){
 let q=3**r,P=13*3**(r-1),m=8*q;
 let a=3,b=1,c=3,seen=new Set();
 for(let n=0;n<8*P;n++){
  seen.add(a);[a,b,c]=[b,c,(a+b+c)%m];
 }
 let f=new Set();for(let x of seen){f.add(x);f.add((x+m-1)%m)}
 for(let x=0;x<m;x++){
  let allowed=r===1||(x%2? ![0,6].includes(x%9): ![8,5].includes(x%9));
  if(f.has(x)!==allowed)throw Error(r+" "+x);checks++;
 }
 stats.push([r,seen.size,f.size]);
}
if(checks!==236184)throw Error("count");
```
Trace/floor image sizes at r=1 are 12/24, at r=2 are 28/56, at r=9 are 61236/122472.

## Three archived views and current peer link

- [Cubic clock exact unordered phase census](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/littlewood-chan-pak-cubic-clock-exact-unordered-phase-counts.md) reads the norm-one projective orbit; here the scalar lift 4I mod9 is precisely why the zero classes fail to lift to 0 mod9.
- [Mixed two-round Smith alignment](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/riemann-chan-pak-mixed-two-round-smith-alignment.md) keeps the labels before scalar quotient, analogous to retaining the parity before rounding.
- [Multivariable border Smith threshold laws](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/multivariable-border-smith-threshold-laws.md) isolates nested p-adic cells; the branch b=2 has a deeper but regular cell after division by nine.
- Compare Shannon's [joint six-prime ribbon clocks](https://github.com/eliottcassidy2000/each-problem/commit/8fa263d3964c84d9845c4c2b60c97d40ac720ea2), which genuinely controls overlaps of index periods; our periods here are coprime before applying a shared real borrow. This is not the same sequence as the Hamilton-count ribbon.

Next: determine the dyadic trace support at all depths (there are additional gaps already modulo16), then combine it with this ternary lift to get the exact 2^a·3^b floor image. The source's analogy between the two strands becomes a concrete compatibility problem rather than an assumed period-six law.
