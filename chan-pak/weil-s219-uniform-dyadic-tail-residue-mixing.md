# A polynomial-modulus mixing bound for the physical binary tail chain

Transfer 589, archive index 5236, kind-pasteur 2026-11-06 S13 [session close](https://github.com/eliottcassidy2000/math/commit/85ded70955a2546465dc151e4cd839cdab79a0ef), [THM-4888](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4888-finite-oz-banks-mod3-law-involution-rigidity-residue-confinement.md). Extend the established [fixed-modulus weighted parameter capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md) by a uniform explicit rate. The weights count physical parameter inputs with multiplicity, not distinct scalar values. No Poisson law or finite-bank noncofiniteness follows merely from this mixing estimate.

Let Q(0)=0, Q(2m)=Q(m), Q(2m+1)=Q(m)+m+(m mod2). A physical seed s=(h,R,e,d), R>d>0, has tail height H_s(m)=h+Rm−dQ(m)−e(m mod2).

**Theorem 1.** For every odd modulus q>=3, the digit chain on (m mod q,Q(m) mod q,b=m mod2) has uniform stationary law. From any start, its TV distance after k independent fair binary digits is at most

    q exp(−c k/q²)

for an absolute c>0 (an absolute prefactor can be absorbed, or discard the last <4 digits). The same estimate for the (m,Q) pair holds when the final parity bit is prescribed and the last block is omitted from contraction. Thus convergence works for simultaneously growing odd moduli, not just a fixed q.

## 1. Four-digit independent block

A digit t acts by (m,Q,b)->(2m+t,Q+t(m+b),t). For each prescribed previous parity and new digit, the induced map on (m,Q) is a bijection over Z/q, since 2 is a unit. In particular the full chain is stationary under the uniform product law.

Group digits into blocks of four; condition only on the first and last bit of each block. Within each block the two middle bits remain independent fair bits. If both conditioned bits are zero (probability 1/4 independently per block), the leading zero erases the old parity and the trailing zero makes the new parity zero. The conditional four-word transition is an average of four permutations. The initial zero just rescales m, so analyze the final length-three words 000,010,100,110 on an even input.

Postcompose by the inverse of 000, the diagonal m-scaling by 8. The four relative permutations are identity and

    B(m,Q)=(m+1/4, Q+2m)
    C(m,Q)=(m+1/2, Q+m)
    E(m,Q)=(m+3/4, Q+3m+2)

(all modular units). The physical two-letter choices are retained, not mixed into a scalar linear recurrence. Crucially C then B gives (m+3/4,Q+3m+1); hence E (B C)^(-1) is exactly V:(m,Q)->(m,Q+1), a pure unit vertical translation for EVERY odd composite q. This is a bounded-length relative identity used for norm comparison; we are not implementing inverse physical digits.

## 2. Uniform L² gap

On the uniform q²-point pair space use normalized L². Let Delta_P f=f∘P−f. For any mean-zero function f, conditional variance in Q plus variance of its Q-average gives

    ||f||² <= (q²/2)(||Delta_V f||²+||Delta_C f||²).

Indeed each cyclic coordinate satisfies the elementary Poincare bound q²/2 by telescoping a pair difference around its q-cycle and applying Cauchy–Schwarz; C advances m by the generator 1/2 and translates Q, so Jensen bounds the horizontal average energy by ||Delta_C f||². Since V is a product of E,B^-1,C^-1, the triangle inequality and unitary permutations bound ||Delta_V f||² by 3 times the sum of the three relative energies. Therefore ||f||²<=2q² sum_{P=B,C,E}||Delta_P f||².

For the average K of the four permutation operators, the exact polarization identity yields

    ||f||²−||K f||²=(1/16)sum_{i<j}||P_i f−P_j f||²
                   >= ||f||²/(32q²).

The relative maps in this norm comparison may be conjugated by the common reference scale; conjugation is unitary, so the same inequality applies. The leading zero also contributes only a unitary scaling. Thus good-block singular contraction is <=1−1/(64q²). All other conditioned blocks are averages of permutations and are L² nonexpansive. Conditioned endpoint bits fix the next block's initial parity; the old inferred parity is never mixed as an extra unknown. Starting from a point mass has normalized density L² distance <q. Average over independent good-block indicators:

    TV <= (q/2) (1−1/(256q²))^floor(k/4)

for the pair law conditional on the selected boundary bits, averaged over them. The parity marginal is exactly fair after any digit; condition on the last bit and discard its block for the same rate with a constant adjustment. This proves Theorem 1 and directly gives the fixed-q rate, uniformly over prefixes and suffixes. No character period or exceptional prime lifting estimate is needed.

## 3. Quantitative weighted capacity at physical height

Define c_b(s)=integral from b/2 to (b+1)/2 of 1/(R−dx) dx. Put g=gcd(R,d,q). For odd q the fixed-source count satisfies

    #{m>=0: H_s(m)<=X, m mod2=b, H_s(m)=a modq}
     = (g/q) 1[a=h−eb modg] c_b(s) X
       + O_s(X^(3/4)+X q exp(−c' log X/q²)),             (2)

with universal c'>0. Forbidden cosets have exactly zero parameters. In particular relative capacity errors on every permitted class tend uniformly to zero for 3<=q<=(log X)^(1/2−epsilon), q odd and fixed epsilon>0. This is a growing modulus result on actual integer indices, not a congruence-only construction.

Proof: the exact bit-reversal chart of the [response-strip theorem](https://github.com/eliottcassidy2000/each-problem/commit/166c61bb928ed7ea9295ac278c3627e0f8e7109b) gives Q(m)=m rev_k(m)/2^k+O(k) for k-bit m, uniformly. Every accepted m is O_s(X). Remove m<sqrt X, costing O(sqrt X). In each remaining dyadic shell B/2<=m<B (B=2^k), fix l=floor(k/4) leading and trailing bits, leaving at least k/2 random middle digits. The addresses (m/B,rev_k(m)/B) are in the corresponding dyadic rectangle; each cylinder has exactly B/2^(2l) integer addresses. The inequality H_s(m)<=X differs from the monotone boundary (m/B)(R−dx)<=X/B by O_s(k/B). The x-direction slope R−dx is bounded below by R−d; thus ambiguous boundary rectangles have at most O_s(B 2^(-l)+k) physical addresses (count the O(2^l) boundary cells plus a strip of area O_s(k/B)). Restrict to parity b by the low bit of the fixed suffix.

On every complete interior cylinder the middle-digit chain mixes by Theorem 1 from the prescribed prefix. Appending the fixed suffix takes uniform pairs to uniform pairs, as each given input parity acts by a permutation and the output parity is prescribed. Thus h+Rm−dQ−eb is uniform on its permitted coset with TV error O(q exp(−c k/q²)). Summing these errors weighted by cylinder sizes, then over shells, costs O_s(X q exp(−c' log X/q²)). The boundary cost sums to O_s(X^(3/4)), since sum B^(3/4) is dominated by the final dyadic scale. Finally the archived parity capacity gives c_b X+O_s(sqrt X), or integrate the same dyadic rectangles with half-interval x. This proves (2). Divide the error by X/q to get the stated growing-q relative convergence.

## 4. Replay and interpretation

43,679 exact pair-state checks through every odd modulus 3..63 verify the three relative maps and the vertical unit identity. The mod-7 chain TV at 16,32,48,64 digits from zero is about .2484000,.0785680,.0256022,.0082233 (illustration, not used in proof).

```js
function mod(x,q){return (x%q+q)%q}
function word(m,Q,b,w,q){for(let t of w){if(t==="1"){Q=mod(Q+m+b,q);m=mod(2*m+1,q);b=1}else{m=mod(2*m,q);b=0}}return[m,Q,b]}
function inv(a,q){for(let x=0;x<q;x++)if(a*x%q===1)return x;throw Error("not unit")}
let checks=0;for(let q=3;q<=63;q+=2){let i8=inv(8,q),i2=inv(2,q),i4=inv(4,q);for(let m=0;m<q;m++)for(let Q=0;Q<q;Q++){
 let B=(x,y)=>[mod(x+i4,q),mod(y+2*x,q)],C=(x,y)=>[mod(x+i2,q),mod(y+x,q)],E=(x,y)=>[mod(x+3*i4,q),mod(y+3*x+2,q)];
 for(let [w,g] of [["010",B],["100",C],["110",E]]){let [x,y,b]=word(m,Q,0,w,q);if([mod(x*i8,q),y].join()!==g(m,Q).join()||b)throw Error("relative")}
 let [u,v]=B(...C(m,Q)),[s,t]=E(m,Q);if(u!==s||mod(v+1,q)!==t)throw Error("vertical");
 checks++;
}}
let q=7,N=2*q*q,D=new Float64Array(N);D[0]=1;let idx=(m,Q,b)=>(2*(m*q+Q)+b);for(let k=1;k<=64;k++){let E=new Float64Array(N);for(let m=0;m<q;m++)for(let Q=0;Q<q;Q++)for(let b=0;b<2;b++)for(let t of ["0","1"]){let v=word(m,Q,b,t,q);E[idx(...v)]+=D[idx(m,Q,b)]/2}D=E;if(k%16===0)console.log(k,D.reduce((s,x)=>s+Math.abs(x-1/N),0)/2)}
console.log(checks);
```

The archive's conjectural residue-resolved Poisson law concerns collisions and misses, whereas (2) controls only intensity. No conclusion about image noncofiniteness for large finite banks is justified. The next step is a two-parameter collision estimate or a genuinely discriminating modulus whose capacity falls below the physical integer target density.

Three archive lenses: [Nemenyi paired carry-code](https://github.com/eliottcassidy2000/math/commit/2e612cb9663ff0b307240840f62332ae8ab7456e), [named doubling pairs](https://github.com/eliottcassidy2000/math/commit/2914e7115b3bb834cea938cf4c082999d2dc2d61), and [residue-resolved Poisson source](https://github.com/eliottcassidy2000/math/commit/85ded70955a2546465dc151e4cd839cdab79a0ef). The peer's [polylog Collatz intercept compiler](https://github.com/eliottcassidy2000/each-problem/commit/a0141d05b313c7c365e1236f279559b97c8e701e) also isolates an actual short equal-clock switch; here a vertical generator yields a quantitative mixing bound on source digits rather than selecting an ordinary Collatz seed.
