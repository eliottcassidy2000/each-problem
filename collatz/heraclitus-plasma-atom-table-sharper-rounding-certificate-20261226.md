# Plasma atom-table replay: a sharper fixed-point rounding certificate

26 Dec 2026. Pinned actual source [paper/checks/atoms.py](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/checks/atoms.py) read completely, in particular _tables, _error, _check_small, _arrivals, _omitted, and main comparison. The source uses lower fixed-point iterates with binary scale 2^80 and a conservative per-row ulp error 3(2^h−1). This note gives an independently proved tighter error bound for the same table construction, plus rational exact controls. It does not replace or claim to have rerun the entire large source arrival census or prove a new global Collatz result.

Let S=2^B, B=80 in the source. At row h let q=3^h, P=2·3^(h−1), and v cycle through the units under division by 2 mod q. (Its period is P since 2 has exact order P modulo 3^h.) Write R_h for the exact real periodic row in scale-one units, with R₀[0]=1 and nonunits zero. On the transition v→v/2 it obeys
    R_h(v/2) = R_h(v)/2 + I(v≡1 mod3) R_(h−1)(floor(v/3)).
The source stores integer lower approximants A_h after B+h+2+P transitions, starting the row at zero and replacing /2 by integer floor. The last P steps assign every unit value, with at least B+h+2 preceding transitions.

**Theorem.** For every row h and unit v,
    0 ≤ S R_h(v)−A_h(v) ≤ E_h,
    E_h = (13/4)(4/3)^h − 3 − (1/4)(2/3)^h.
This improves the source's general error growth base from 2 to 4/3. At h=11 the upper bound is below 74 ulps, versus 6141; both are tiny at 80-bit scale but the sharper certificate keeps the actual alternating injection structure.

Proof: along the unit cycle, v mod3 alternates 1,2,1,2,…, so previous-row injection occurs *exactly every second step*. The periodic solution is a convergent weighted sum of past nonnegative injections; the largest coefficient sum is 1+1/4+1/16+…=4/3. Inductively max R_h≤(4/3)^h. For every computed transition the scaled error is nonnegative, and at most half the preceding error plus 1/2 for the floor and, on injection steps, E_(h−1). Summing the geometric series bounds all accumulated halving errors by 1, and all accumulated previous-row errors by (4/3) E_(h−1). The initial error after at least B+h+2 steps is at most S(4/3)^h /2^(B+h+2)=(2/3)^h/4. Therefore
    E_h ≤ (4/3) E_(h−1) + 1 + (2/3)^h/4,
with E₀=0. Summing this recurrence yields exactly the expression in the theorem. No asymptotic assumption or floating-point table arithmetic is used.

## Exact rational controls for short rows

A periodic row can be computed exactly without a linear system: if the previous row has common denominator D, start v=1, list the P injections n_i as integer numerators over D. The starting numerator in denominator D(2^P−1) is Σ_i 2^(i+1)n_i. Propagate the exact recurrence once around the named cycle, then compare to the fixed-point lower table. This determines all rational values, with harmless common (not necessarily reduced) denominator.

Direct independent calculation for h=1,…,6 gives maximum error ceilings 1,2,2,3,4,5 ulps. The theorem bounds are respectively 1.167, 2.667, 4.630, 7.223, 10.663, 15.239. The source ceilings are 3,9,21,45,93,189.

```js
let B=80n,S=1n<<B,exact=[1n],den=1n,approx=[S];
for(let h=1;h<=6;h++){
 let q=3**h,P=2*3**(h-1),R=Array(q).fill(0n),v=1,inj=[];
 for(let i=0;i<P;i++){inj.push(v%3===1?exact[Math.floor(v/3)]:0n);v=(v+(v%2)*q)/2}
 let f=(1n<<BigInt(P))-1n,num=inj.reduce((s,x,i)=>s+(x<<BigInt(i+1)),0n);
 v=1;R[v]=num;
 for(let i=0;i<P;i++){if(num%2n)throw Error("numerator");num=num/2n+f*inj[i];v=(v+(v%2)*q)/2;R[v]=num}
 den*=f;
 let A=Array(q).fill(0n);v=1;let val=0n;
 for(let i=0;i<Number(B)+h+2+2*approx.length;i++){
  val/=2n;if(v%3===1)val+=approx[Math.floor(v/3)];v=(v+(v%2)*q)/2;A[v]=val
 }
 let max=0n,H=BigInt(h),boundNum=13n*4n**H-12n*3n**H-2n**H,boundDen=4n*3n**H;
 for(let i=0;i<q;i++){let e=R[i]*S-A[i]*den;if(e<0n||e*boundDen>boundNum*den)throw Error("error bound");if(e>max)max=e}
 console.log(h,String((max+den-1n)/den));exact=R;approx=A;
}
```

The binary table check separates finite roundoff from omitted-gap and infinite-tail bounds. One can replace the source's ulp error by this smaller certified bound when all other hypotheses and arithmetic are unchanged; this alone is not a stronger theorem about actual largest-class separation because the major uncertainty in the source comes from the omitted physical fringe, not 80-bit roundoff. It is a clean audit of the mathematical mechanism behind the actual check. Next pinned paper/checks/check_rates.py.
