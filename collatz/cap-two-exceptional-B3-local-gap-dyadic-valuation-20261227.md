# Local gap bound and exact dyadic register for the cap-two exceptional triple block
2026-12-27. Conditional on odd-run cap two on the segment/tail; no assertion of eventual cap for ordinary Collatz.

Use the positive shortcut map. A complete B block is 011 (one halving followed by two odd shortcuts), starting at an even block boundary after the preceding odd run. Put t=x+10. Its affine map is
B: t' = (9/8)t.
At an even boundary, B is legal if and only if v2(t)>=4: t divisible16 gives x≡6 mod16, x/2≡3 mod8, hence exactly two odd steps and then even. Conversely a complete B block gives x≡6 mod16. Therefore its maximal consecutive run has exact length floor((v2(t)-1)/3); after each B the valuation falls by3. At exit, v2(t) is 1 (next zero run at least two), 2 (next complete odd run is one after one zero), or 3 (next odd run after one zero is at least three). The last case is forbidden by the cap. Thus at every such boundary on an eventual cap-two tail v2(x+10) is NOT a multiple of 3. B^3 starts are exactly even boundary states x≡-10 mod 1024. The endpoint after B^3 has x'+10=(9/8)^3(x+10); at a boundary after an earlier odd step it is divisible by 3^7, since x≡2 mod3 gives 3|(x+10). This is a literal named congruence, not a distribution claim.

**Local finite drift theorem.** Consider T steps in any positive cap-two segment, let O be its odd count, and C3 the number of B^3 starts fully contained in it. Then
8O <= 5T+C3+42.
Indeed partition into complete blocks 0^z1^r, r=1,2. Let a count r=1, b count B, c count other r=2. There are at most four boundary odd steps not accounted for, so a+2b+2c<=O<=a+2b+2c+4; T>=2a+3b+4c. Thus b>=2O-T-8. Each maximal B run of length l supplies max(0,l-2) triple starts, and there are at most a+c+1 such runs. Therefore C3>=b-2(a+c+1)=5b-2(a+2b+2c)+2c-2>=8O-5T-42.

Let kappa=ln2-(5/8)ln3=0.00651450014...>0. Telescoping log height gives
ln(x_T/x_0) <= -kappa T +(ln3/8)(C3+42)+sum_{i odd} ln(1+1/(3x_i)).
For a nonrepeating segment the final sum is <=(1+ln T)/(3 ln 2)*ln2=(1+ln T)/3 (distinct positive states). Consequently if C3=0, any such segment satisfies
kappa T <= ln x_0 + (42/8)ln3 + (1+ln T)/3.
In particular its length is at most (1/kappa) ln x_0+O(log log(x_0+2)+1), with 1/kappa=153.5037... . This strengthens a global positive-density necessity to a local finite waiting-time bound for the named exceptional block, with no long zero coast exception.

**Finite basin corollary without assuming nonrepetition.** If a cap-two B^3-free segment stays at x_i>=32 throughout, each odd step's multiplier is at most (3+1/32)/2. The same O bound yields
ln(x_T/x_0) <= -delta T + (42/8) ln(3+1/32),
delta=ln2-(5/8)ln(3+1/32)>0.
Strict positivity is exact because 97^5=8587340257 <2^33=8589934592. Therefore such a tail cannot stay above 31 forever, even if it repeats. Direct shortcut replay of all positive starts 1..31 reaches 1 (maximum 70 shortcut steps in this bank). Consequently any ordinary orbit that eventually has cap two AND avoids B^3 eventually must converge to 1. If the orbit is nonrepeating, its next B^3 start occurs within the finite local bound above (allowing the 9-step completion). This does not prove that cap-two tails must be B^3-free or that arbitrary tails eventually have cap two.

Small basin replay:
```js
let worst=0;
for(let n=1;n<=31;n++){let x=n,t=0;while(x!==1){x=x%2?(3*x+1)/2:x/2;if(++t>1000)throw Error(n)}worst=Math.max(worst,t)}
if(worst!==70)throw Error(worst);
if(!(97n**5n<2n**33n))throw Error('drift');
```
The boundary phase x+10 makes the exceptional occurrence arithmetic, and the local drift bound controls the maximum B^3-free gap for a nonrepeating capped orbit rather than just its asymptotic mean frequency.