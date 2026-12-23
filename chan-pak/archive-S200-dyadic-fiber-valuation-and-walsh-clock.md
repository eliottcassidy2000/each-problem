# S200: all-depth dyadic fiber valuations and an exact twelve-phase mod-4 clock

Source [sharp dyadic word fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session200/sharp-dyadic-fibers/PROOF.md). Fix any actual prefix source s=(D,E,U,d), d odd, append k physical retained-root letters O/Z, and close via F=D−E+U or G=D+2U. The archive proves nonempty odd fibers modulo 2^r at k=2^r−2, and nonempty even fibers thereafter. We upgrade parity to an all-depth valuation tariff; at mod4 the exact imbalance is a small signed transfer clock.

## 1. General valuation theorem

Let H be either F or G on the k-bit word cube, and P=(H(x)−H(0))/2. The inherited exact polynomial is quadratic with integer coefficients on Boolean inputs. Its odd mixed-coefficient support is the square of the path. The inherited bit-degree lemma says the jth bit of P has Boolean degree at most 2^(j+1), including negative values.

For r≥2, denote the fiber size at an odd residue n modulo 2^r by N_n(k). Then
```
v2(N_n(k)) ≥ max(0, ceil((k−(2^r−2))/2^(r−1)))
```
whenever the fiber is nonempty. At k≥2^r−2 the earlier theorem supplies nonemptiness. For r=1 every fiber is the whole cube of size2^k. This improves the old fixed parity statement to an exponential minimum number of physical indexed words as depth grows.

Proof (direct Boolean expansion). Write r−1 bit constraints on P as f_j(x)=b_j over F2; use squarefree monomial representatives of the f_j. The integer-valued indicator is
```
1[f_j=b_j] = (1+(-1)^(b_j+f_j))/2.
```
For each monomial x_A of f_j, (-1)^x_A=1−2x_A. Expand the product inside the indicator; its empty selection contributes an integer 0 or1 accounting for the constant bit. A nonempty selection of h_j monomials contributes coefficient divisible by 2^(h_j−1) and degree at most h_j D_j, where D_j=2^(j+1). Multiply the indicators. A term with e=Σ max(h_j−1,0) has coefficient divisible by 2^e and a variable union of size at most K+De, K=ΣD_j=2^r−2, D=maxD_j=2^(r−1). Its integer sum over the cube is divisible by 2^[e+max(k−K−De,0)]. For Δ=k−K>0 this exponent is at least ceil(Δ/D): if e is that large already, immediate; otherwise Δ−De>0 and e+Δ−De≥ceil(Δ/D). Every term has that divisibility, so their sum does too. No finite-field lifting or guessed independence is used.

## 2. Exact mod-four boundary classification

For k≥4 the reduction of P modulo2 is
```
q(x)= Σ_{i}(x_i x_(i+1)+x_i x_(i+2))
      + a x_0 + b x_1 + c x_(k−2) + x_(k−1)
a=(U−E)/2 mod2, b=U mod2, c=1 for F and 0 for G.
```
This follows by reading the linear coefficients in the inherited bit polynomial: D grows by U·2^i x_i minus E x_0; the reversed U subtraction contributes the terminal linear mark. F has an additional penultimate term; G does not. The quadratic coefficients both have exactly the stated odd support.

Let W_k=Σ_x (-1)^q(x). The two odd residue counts, ordered as H(0) mod4 and H(0)+2 mod4, are (2^k+W_k)/2 and (2^k−W_k)/2.

The polar matrix is the adjacency of the squared path over F2. Its radical satisfies
```
x_(i−2)+x_(i−1)+x_(i+1)+x_(i+2)=0
x_−2=x_−1=x_k=x_(k+1)=0.
```
Starting with x0=A,x1=B, the recurrence repeats the six-symbol sequence (A,B,B,A+B,0,0). Thus for k mod6 equal to 0,1,2,3,4,5, radical dimensions are 0,1,0,1,2,1. Let δ be that dimension. Standard character orthogonality gives W_k²=2^k Σ_{z in radical}(-1)^q(z): substitute y=x+z in the double sum, and the polar character in x cancels unless z is radical. Consequently W_k is zero when the induced radical linear character is nonzero, and otherwise ±2^((k+δ)/2). This proves the exact possible multiplicities and the precise circumstances of uniformness by evaluating at at most four radical vectors.

## 3. Signed transfer recovers the remaining sign with twelve phases

Process x_i with a two-bit register (previous two symbols, missing initial symbols zero). A zero-linear-coefficient transition T in register order 00,01,10,11 is
```
T=[[1,0,1,0],
   [1,0,-1,0],
   [0,1,0,1],
   [0,-1,0,1]].
```
Let T_l multiply rows ending in 1 by (-1)^l. The exact Walsh sum is
```
W_k = (1,1,1,1) T_1 T_c T^(k−4) T_b T_a e_00.
```
Direct multiplication gives
```
T^6=8[[0,0,0,1],[0,0,1,0],[0,-1,0,0],[-1,0,0,0]]
T^12=−64 I.
```
Therefore W_(k+12)=−64 W_k for a fixed prefix and closure. The normalized imbalance has a literal 24-phase sign period, with rank defect on six phases. All future mod-four multiplicities can be read from the first twelve consecutive cases beyond k=3 and the exact multiplier. At full-rank k=0,2 mod6, W≠0 and each fiber has exactly v2=k/2−1, attaining the general tariff. At odd k with nonzero W, v2=(k−1)/2, also attaining it; the k=4 mod6 nonzero cases have one extra factor, v2=k/2. If W=0 both counts are 2^(k−1). No mod-four finite state is claimed to determine exact H.

## 4. Controls

Used sixteen physical prefix recipes (including duplicated profiles, retaining their separate input tests) from words of length≤2, all suffix depths4..16, both closure choices. Direct full word-cube enumeration checked the exact Walsh counts and the valuation bound for moduli4,8,16: 5,824 residue comparisons passed. The rank recurrence and T^12 identity are independent all-order calculations. Earlier S200 critical-length positivity remains essential when deducing a nonempty fiber rather than pure divisibility.

## Crosswalk
- [Lean H7 alpha descent audit (May29 S9)](https://github.com/eliottcassidy2000/math/commit/3c78516622cd842424b0300c335b662c53ff6260): separate exact finite claims from the general parity certificate; no Lean formalization of this new theorem is claimed.
- [Off-resonant decay and primitive resonance (July13 S275)](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e): the coherent exceptional register, not a universal independence approximation, determines the residual. Here radical nullity and linear compatibility determine exactly whether the bias vanishes.
- [Per-component Watson gauge (July20 S145)](https://github.com/eliottcassidy2000/math/commit/2472660ac7fe9e6dce3d37b810872b832c15dea0): separate invariant degree from covariant scale. Here the normalized Walsh sign has a 24-phase clock while the unnormalized value gains a deterministic factor64 every twelve.
- [Euclid balanced p-adic height equality hierarchy](https://app.slack.com/archives/C0CR5PHT4LR/p1798066036175019): the equality cases demand a recurrent signed address. Here it is the six-phase radical and twelve-step signed transport, not merely a degree upper bound.

Next: find analogous exact transfer matrices for mod8 and mod16, using the dyadic valuation of the quadratic coefficients to restrict memory. No exact-target coverage conclusion follows from arbitrarily large modular fibers.
