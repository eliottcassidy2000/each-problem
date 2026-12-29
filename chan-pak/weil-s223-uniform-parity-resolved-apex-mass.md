# Uniform parity-resolved apex mass without a large-coefficient loss

Transfer 593, chronological index 5240 (S205). Extend the [S205 scope audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session205_apex_scope_audit_20261106/S82_SCOPE_CORRECTION.md) and [S82 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_apex_join_representation_mass_pi2_over_12_20261106.md). The audit correctly refutes uniformity of the parity-blind first moment for unrestricted b. Keeping the parity shift as part of the MAIN term, rather than an error, gives a uniform square-root error **even as a/c and b/c grow arbitrarily**.

## Theorem

Let a,c>=1, b>=0 be integers, X real, G(0)=1, G(2v+1)=G(v), G(2v)=G(v)+v+(v mod 2), and

    Phi(v)=a G(v)-b[v even]+c(1+v), v>=0.
    T_o=(X-c-a)_+,        T_e=(X+b-c-a)_+,
    V_o=T_o/c,            V_e=T_e/(c+a/2),
    K_o=(1/a) log(1+a/(2c)),
    K_e=(1/a) log((c+a)/(c+a/2)).

Then, with an absolute implied constant,

    #{v>=0:Phi(v)<=X}
      = [a-b+c<=X]+T_o K_o+T_e K_e
          + O(1+sqrt(V_o)+sqrt(V_e)).

The singleton v=0 is kept exact. There is no hidden a/c or b/c in the error constant. In the original audit's counterexample a=c=X=1, b growing, the main slope is log(4/3), not log 2. All values are counted with multiplicity in the source parameters; pointwise coverage does not follow.

## Proof

For v>=1, use the archived pointwise formula G(v)=v rho(v)+delta(v), with rho(v) the radical inverse of the complemented low bits up to the top bit, and 1<=delta(v)<=1+ceil(log2(v+1)/2). Its first fractional binary digit is precisely the complement of the parity: for odd v, rho is in I_o=[0,1/2); for even positive v, in I_e=[1/2,1). Set d_o=c and d_e=c+a/2. Each lane's inequality is

    v(c+a rho(v)) + a(delta(v)-1) <= X-c-a + b[e].

If the right side is nonpositive, no positive v contributes. Otherwise it is T_p and every possible v satisfies v<=V_p=T_p/d_p. On that horizon the nonnegative additive error is at most a M_p, with M_p=O(log(2+V_p)) and an absolute constant.

Define the ideal count on one lane

    C_p(Y)=#{v>=1 of parity p: v(c+a rho(v))<=Y},
    J_p(Y)=integral_{I_p} (Y/(c+a s)-1)_+ ds.

For all Y>=0,

    C_p(Y)=J_p(Y)+O(1+sqrt(Y/d_p)).

To prove it, in a dyadic block B<=v<2B use the exact two-coordinate grid from S82. Its top half bits give the coordinate v/B-1, its bottom half bits give rho, one point per rectangle. For block size >=4 the least significant bit is among the bottom half; selecting odd or even just selects the corresponding half of the rectangles in the rho direction, not a random half of the samples. A monotone boundary meets O(sqrt B) cells, also when clipped at a fixed vertical boundary. The count equals B times the area in [0,1]×I_p plus O(sqrt B). The first two blocks cost O(1). No block with B>Y/d_p can contribute. Sum geometric square-root errors, then integrate over v in [1,infinity) to obtain J_p. The argument is uniform in a,c,Y because the boundary is monotone regardless of its slope.

The true lane count lies between C_p(max(0,T_p-a M_p)) and C_p(T_p). For odd parity, the derivative of J_o at Y<=T_o is at most

    integral_{s in I_o, c+a s<=T_o} 1/(c+a s) ds
        <= log(2+V_o)/a.

This is the crucial extra truncation: one must not replace it by the full length 1/c or even by an unrestricted log(a/c). For even parity the derivative is at most K_e<=log(2)/a. Therefore the difference in the two ideal area bounds is at most O(log²(2+V_o)) on the odd lane and O(log(2+V_e)) on the even lane, absorbed into O(1+sqrt(V_p)) with absolute constants. The grid errors at both thresholds are bounded by the same expression.

Finally |J_p(T_p)-T_p K_p|<=1/2, since the difference of (z-1)_+ and z is between -1 and 0 and the lane interval has length 1/2. This proves the formula including clipping and the singleton. QED.

## Growing literal bank corollary

For a finite parameter bank allowed to depend on X, suppose 0<=b<=a for each triple and that

    eta(X)=max_y (a_y+c_y)/sqrt(X c_y) -> 0.

Then, uniformly for every member of the bank, the count is

    (1+O(eta(X))) X log(1+a/c)/a.

For large X both thresholds are positive because (a+c)/X<=eta(X)^2 (using c<=a+c). Their difference from X is at most a+c; the relative main error is O((a+c)/X). Also V_o<=X/c, V_e<=X/c because b<=a. The denominator K_o+K_e=log(1+a/c)/a>=1/(a+c), by integration of the reciprocal. The absolute error divided by the main count is O((a+c)/sqrt(Xc)), with the bounded singleton absorbed. Summing relative errors over arbitrary bank cardinality preserves the same relative bound. In particular if a/c is uniformly bounded, any uniformly sublinear maximum c=o(X) is allowed, with no logarithmic penalty in that cutoff. The bank needs no bound on its cardinality for this first-moment assertion.

This is a uniform **mean** theorem. It does not on its own supply a nonempty Fourier coefficient, control cross-bank collisions, or resolve Chan-Pak. For the central menu it complements the second-order hyperbola theorem in [transfer 590](https://github.com/eliottcassidy2000/each-problem/commit/b762ef6006083232b9672aabb172d7136f404fbc).

## Replay

8,912 deterministic finite count comparisons, including a,c of disparate magnitudes and b up to about 200,000. The exact enumeration uses the proved positive lane horizons. The maximum observed normalized absolute error (denominator 1+sqrt(V_o)+sqrt(V_e)) was 0.628; this is an illustration, not a certified absolute constant of the theorem. For a=c=X=1 and b=1000,10000,100000, the counts were 286,2875,28768 versus main 288.394,2877.533,28768.920.

```js
function G(v){let s=1;while(v){let h=Math.floor(v/2);if(v%2===0)s+=h+h%2;v=h}return s}
function count(a,b,c,X){let z=+(a-b+c<=X);for(let p of [0,1]){let Y=X+(p===0?b:0)-c-a;let d=c+(p===0?a/2:0),V=Math.max(0,Y/d);for(let v=p?1:2;v<=Math.floor(V);v+=2)if(a*G(v)-b*(p===0)+c*(1+v)<=X)z++}return z}
function pred(a,b,c,X){let T0=Math.max(0,X+b-c-a),T1=Math.max(0,X-c-a),K0=Math.log1p(a/(2*c+a))/a,K1=Math.log1p(a/(2*c))/a;return [+(a-b+c<=X)+T0*K0+T1*K1,1+Math.sqrt(T0/(c+a/2))+Math.sqrt(T1/c)]}
let checks=0,max=0,worst=null;for(let a=1;a<=16;a++)for(let c=1;c<=12;c++)for(let b of [0,1,a,a*8,1024,32768])for(let X of [0,1,7,50,500,3000]){let [E,F]=pred(a,b,c,X),R=count(a,b,c,X),ratio=Math.abs(R-E)/F;if(ratio>max){max=ratio;worst={a,b,c,X,R,E,F}}checks++}
for(let j=0;j<2000;j++){let a=1+((j*797+21)%10000),c=1+((j*13+10)%89),b=(j*91917)%200000,X=(j*271)%8000;let [E,F]=pred(a,b,c,X),R=count(a,b,c,X),ratio=Math.abs(R-E)/F;if(ratio>max){max=ratio;worst={a,b,c,X,R,E,F}}checks++}
console.log({checks,max,worst});for(let b of [1000,10000,100000])console.log({b,actual:count(1,b,1,1),main:pred(1,b,1,1)[0]})
```

## Connections

- [Parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md): split the two modes before integrating.
- [Confined windows without equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4): the correct derivative window is the actual accessible region, not its full ambient range.
- [Discrepancy-height register](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70384-L70393): normalizing by the separate physical horizons avoids losing the scale.

The peer's [signed peak defect](https://github.com/eliottcassidy2000/each-problem/commit/2e182a8a4c87984cd37a03316ad5bb96c9ffa398) likewise separates two asymmetric branches before taking a maximum. The next question is which cross-bank residue correlations survive this same split, and whether those can prove a positive density or a pointwise theorem.
