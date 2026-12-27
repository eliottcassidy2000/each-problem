# S237 transfer: every linear endpoint-energy observer has an exact minimal automaton

[Archived arithmetic state proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/arithmetic_states/PROOF.md) gives reachability of every (m mod 2M,z mod M), z=Q(m)/2. [Endpoint observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/arithmetic_states/ENDPOINT_OBSERVER.md) classifies E=m-2z and normalized H=m-z separately. The following two-bit signature handles **every** linear combination at once, including nonunit coefficients and composite M.

Let F(m)=a m+b z(m) mod M, where a,b are arbitrary integers and M>=1. Set B=M/gcd(M,b), D=M/gcd(M,a,b), so B divides D. Then the exact number of states is

    N = D B c,
    c = B/gcd(B,D/2) if D is even;
        2 if D is odd and B>1;
        1 if D is odd and B=1.

Here c belongs to {1,2}. This generalizes both the fourfold even-modulus savings and the odd parity-lift obstruction.

## Proof of observational equivalence

Use the archived reachable state (r,z) modulo (2M,M). Reading bit d takes it to (2r+d,z+d ceil(r/2)). Two states with differences delta=r-s and eta=z-w are equivalent iff the following four observations agree:

    a*r+b*z, a*r, b*ceil(r/2), b*r   (mod M).

Necessity: compare empty output, then suffix 0 to recover a*delta, suffix 1 to recover b*(ceil(r/2)-ceil(s/2)), and suffix 01 to recover b*delta (after a zero the half-index is exactly r). Sufficiency: under identical new input, new parameter difference is 2delta. The output difference is preserved at zero because a*delta=0; at one the extra difference is b*(ceil(r/2)-ceil(s/2))=0 as well. The new b*delta and a*delta vanish, and new half-index difference is delta for either bit. Induction proves all further output differences vanish. Thus the finite signature yields the minimal quotient and every distinction needs at most two further bits.

The signature can be written as r modulo D, ceil(r/2) modulo B, z modulo B: indeed the two reads a*r and b*r recover r modulo D, and after r is known in this sense, the first output recovers z modulo B. Conversely these data determine the four reads. For each fixed residue r0 modulo D, list r=r0+tD in the original 2M residue bank. If D is even, its half-indices differ by D/2 each time, giving exactly B/gcd(B,D/2) distinct values, realized since 2M/D is divisible by this factor. If D is odd, even t returns the same value mod B and odd t shifts it by (D+1)/2 or (D-1)/2 according to parity of r0. Since B|D is odd, the shift is a nonzero ±1/2 modulo B exactly when B>1. Both parities of t occur. Hence each r0 yields c half-index values and B independent z values. The reachability theorem transfers to the quotient, proving the count.

Examples:
- F=m-z, a=1,b=-1: B=D=M, giving 2M² for M>=2, 1 for M=1.
- F=m-2z, a=1,b=-2: D=M, B=M/gcd(M,2). Gives 2M² for odd M>=3 and M²/2 for even M.
- F=Q=2z: D=B=M/gcd(M,2); gives 2B² if B>1 and 1 otherwise.
- F=m: B=1,D=M, gives M (the usual residue automaton).
- F=2m-2z at M=12: B=D=6, gives 72; F=3m-2z has D=12,B=6 and also 72, but the retained parity charts differ.

The output may be an arbitrary linear combination of H-normalization and the endpoint because these two linear forms are a unimodular change from (m,z). This is an exact deterministic MSB-first memory statement, not a general computation lower bound or integer reachability theorem for Chan–Pak.

## Exact replay

For every M=1..18, and every pair of coefficients a,b modulo M, enumerate the original 2M² states. Compare the number of distinct signatures for empty/0/1/01 to the closed formula, using 864,690 state/coefficient checks. The following JavaScript is self-contained.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let count=0;
for(let M=1;M<=18;M++)for(let a=0;a<M;a++)for(let b=0;b<M;b++){
  let D=M/gcd(gcd(M,a),b),B=M/gcd(M,b);
  let c=D%2?(B>1?2:1):B/gcd(B,D/2);
  let mod=x=>((x%M)+M)%M;
  let S=new Set();
  for(let r=0;r<2*M;r++)for(let z=0;z<M;z++){
    S.add([mod(a*r+b*z),mod(a*r),mod(a*r+b*Math.ceil(r/2)),
           mod(2*a*r+b*r)].join(","));
    count++;
  }
  if(S.size!==D*B*c)throw Error([M,a,b,S.size,D*B*c]);
}
console.log(count); // 864690
```
