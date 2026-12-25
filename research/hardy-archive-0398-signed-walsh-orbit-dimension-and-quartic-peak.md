# Signed Walsh degree registers: exact dimension and the p19 quartic peak

Source https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179 . Its p13/17 quartic peak is correct, but energy dominance does not prove maximization. We extend the finite quartic test and give the all-prime dimension of the admissible coefficient register.

Let p=2m+1 prime, g primitive multiplier, act on signed chord coordinates as signed cyclic shift of length m, g^m=-I. On degree r squarefree Walsh monomials the unsigned index action is ordinary rotation on r-subsets of C_m. For even r a subset orbit with rotation stabilizer order d|gcd(m,r) admits a single independent coefficient iff r/d is even. Indeed the generator g^(m/d) traverses each of r/d cycles of length d, with sign product −1 around each such cycle since its dth power is g^m. On the stabilized r-subset the total sign product is therefore (-1)^(r/d). The other orbit entries are determined by transport; a negative stabilizer forces zero. Odd r vanishes globally by converse. Equivalently signed Burnside gives the exact invariant dimension
D_r=(1/m) Σ_(d|gcd(m,r)) φ(d) (-1)^(r/d) binom(m/d,r/d)
for even r. To see the trace of rotation order d, fixed subsets are unions of its d-cycles; any generator of that rotation has the same sign for even r (if d even the generator exponent is odd; if d odd r/d is even). This is a dimension statement for arbitrary invariant functions, not that the actual H coefficients span it.
For r=4, D_4=[binom(m,4)+1_(2|m)binom(m/2,2)−1_(4|m)2(m/4)]/m; dimensions at m=6,8,9 are 3,9,14. In particular the period-four stabilizer is the exact forced-zero mechanism (not numerical cancellation).

Full Walsh replay: for p13,17,19 take the cubic mask banks previously verified, zero all degrees except four, inverse Walsh transform. The quartic maximum is attained precisely on the interval multiplier orbit in all three cases (12,16,18 masks). Values respectively 16891.875,124999242.625,11881435449.921875. At p19 there are seven degree-four unsigned orbits with a signed zero-sum relation and seven without. Indeed among 126 four-subsets, 63 have W=2 solutions to ±i±j±k±l=0 mod19 and 63 have W=0. W is always either 0 or2: two solutions not global negatives would yield a nonempty proper subset with signed sum zero, and its complement also zero, impossible if either part has size1 or2 (no equal or opposite chords). Within each W class the actual absolute coefficients take SEVEN distinct values at 19. Thus zero-sum count does not determine the magnitude. This is a genuine dimension/shape obstruction to the proposed one-statistic coefficient formula.

Replay on exact 512 H values in https://github.com/eliottcassidy2000/each-problem/commit/868cfbded194978af8cda98467289a6bbbc6314c; the W transform then quartic filter:
```js
const pop=x=>x.toString(2).replace(/0/g,"").length;
function transform(a){for(let j=1;j<a.length;j*=2)for(let i=0;i<a.length;i+=2*j)for(let k=0;k<j;k++){let x=a[i+k],y=a[i+j+k];a[i+k]=x+y;a[i+j+k]=x-y}return a}
function quartic(H){return transform(transform(H.map(BigInt)).map((x,i)=>pop(i)===4?x:0n))}
```
Divide output by 2^m. At p19 winner masks [0,15,56,73,102,115,149,170,210,301,341,362,396,409,438,455,496,511]. The maxima statement does not prove all-prime quartic peak or H maximality: remaining degrees are not pointwise bounded by total energy dominance.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/2dd659cd926e64b53175c838b221879fb2fec70c orientation cover, https://github.com/eliottcassidy2000/math/commit/79de929efcb424ddfaf68ba0f93bf429d5f4add6 antipodal parity, https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9 independent modes. The signed actual coefficient representation differs from the unsigned metagraph orbit register and from the peer Demjanenko matrix's real-linear read.
