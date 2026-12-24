# Multi-stride stripped decimal fibers: exact gcd gluing, and first incompatibility example

Source: [December 22 exact periodic stripped-difference fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stripped_decimal_period_fibers/README.md). It solves one difference stride h. Here the whole joint fiber of any finite family of different strides is reduced exactly to a single gcd stride, with precise distinction between arithmetic gluing and existence of a common clean digit lift.

Let P_i=10^(h_i)-1, g=gcd(h_1,...,h_k), P=10^g-1. Given signed observations z_i in R/Z (rational with denominators prime to ten in the intended application), seek x in the 6/7 Cantor set with P_i x=z_i mod1 for every i. Put a_i=P_i/P; gcd(a_i)=1 by the classical repunit gcd identity.

**Theorem.**
1. The system of congruences has a circle-valued solution iff
a_i z_j = a_j z_i mod1 for every pair i,j.
2. If compatible, choose integer Bezout weights e_i with sum e_i a_i=1, set z=sum e_i z_i mod1. This is unique and independent of weights. The full joint solution set in the circle, hence its exact intersection with C, is the single fiber P x=z mod1.
3. For rational z of least decimal period t (use t=1 for zero), apply the archive's cyclic signed-lane test at stride g. If it passes, let c0 be the number of identically zero sign cycles among gcd(g,t) cycles. The number of joint lifts with period dividing T is zero unless t|T, and otherwise
F(T)=2^[c0 gcd(g,T)/gcd(g,t)].
Möbius inversion gives all exact least-period counts. Only g original initial digits, not sum h_i or max h_i, select one compatible clean lift.

Proof of (1)–(2): necessity follows by multiplying an actual solution. For the converse, use the pair identities to obtain a_j z=sum e_i a_j z_i=sum e_i a_i z_j=z_j. Any preimage under multiplication by P on the circle solves the original equations; conversely an original solution must satisfy Px=sum e_i P_i x=z. Uniqueness of z follows from gcd(a_i)=1. No ad hoc independence assumption across difference tapes is needed. Part (3) is a direct use of the source theorem at stride g, which also makes the signed compatibility a finite calculation. If all observations originate at one common rational y=u/q, the combined stripped denominator is q/gcd(q,P)=lcm_i q/gcd(q,P_i). Thus the combined orbit length is the lcm of individual stripped orbit lengths even though the compatible lift may have much shorter period than their individual maximum lifted periods.

### Arithmetic compatibility is weaker than common clean lift

Even observing the *same rational y* with individually successful signed-lane tests is insufficient. The first non-chain period instance already gives a concrete failure:
take y=11112/999999 = 3704/333333, h_1=3,h_2=4, g=1. Both individual observations come from actual clean periodic tapes:
- stride3: z3=100899/999999, reached by 666767/999999 and 676777/999999;
- stride4: z4=108999/999999, reached by 667677/999999.
Both observations automatically pass the arithmetic pair identity because they originate at y. But the joint gcd observation is z=9y mod1=100008/999999. There is **no** clean period-six word lifting this z. By the one-stride theorem every possible lift has period dividing lcm(1,t)=t, where t|6, so there is no nonperiodic escape and no common clean lift. This is not a failure of modular pair compatibility; it is a failure of the *arithmetic* fiber to meet the Cantor set.

This can also be seen as a marked quotient collision: let M=10^T-1, m_i=M/gcd(M,P_i), so individually clean points in a period-T chart give allowed residues modulo m_i. The CRT intersections of two allowed residue banks modulo lcm(m_1,m_2) need not equal the image of one common binary word. For T=2..5 every modulus family is a chain under divisibility (T prime or prime power), so the individual constraints in a period-T chart do imply the common one. T=6 is the first possible nonchain and the displayed example realizes it. This minimality is for the common periodic chart, not a bound on the individual reduced denominator.

### Consequences for exact observations

When multiple strips have been computed from y (rather than measured independently), do not multiply worst-case perturbation bounds by the Bezout coefficients: the error in z is exactly P times the common error in y modulo one, because the entire integer combination telescopes. For independent measurement errors eta_i, the natural safe bound instead is sum |e_i| eta_i. Thus the arithmetic gluing and quantitative noise propagation require different registers. For noiseless membership the gcd strip and g original digits suffice; for noisy measurements, optimizing that Bezout height is a separate question.

## Exact periodic control

The witness is directly checked by all 64 binary six-digit words:
```js
const M=999999n,y=11112n;
let ws=[0n];for(let i=0;i<6;i++)ws=ws.flatMap(w=>[10n*w+6n,10n*w+7n]);
function bank(h){let P=10n**BigInt(h)-1n,z=P*y%M;return [String(z),ws.filter(w=>P*w%M===z).map(String)]}
let [z1,a]=bank(1),[z3,b]=bank(3),[z4,c]=bank(4);
if(z1!=="100008"||a.length||z3!=="100899"||b.join()!=="666767,676777"||z4!=="108999"||c.join()!=="667677")throw Error("incompatible");
```
The full T=2..5 chain argument is structural, not dependent on enumeration. An independent finite residue-class enumeration over all h,k through 5 and T<=5 found no obstruction, then the first T6 nonchain produced the above witness. This example separates pairwise signed-window overapproximations from a joint compatible binary tape; no pi-specific approximation follows.

Three archive roots: [partial-cycle marked Burnside signed solver](https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3), [binary tournament signed cycle correction](https://github.com/eliottcassidy2000/math/commit/5993964f0820e7072f449c5a8ab862bb2970f85d), [Fibonacci boxes and K4 matching Pythagoras](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac). Riemann's eight-coordinate two-shore attachment interface (3f833f82d76b576bef90dab83b80dcbab6cbfbda) illustrates the same distinction: equality after applying two separate restricted observers need not mean one common literal object. Here the exact gcd gluing is a finite toy arithmetic compatibility law, not absolute shtuka existence.
