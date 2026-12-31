# Constant-profile macroreturn obstruction for the 20 mod 27 certificate

Actual source: [Constructive27](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/attack-on-collatz/CONSTRUCTIVE_27.md) and [FirstReturn27.lean](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/attack-on-collatz/frontier-super-cofinal/FrontierSuper/FirstReturn27.lean). The Lean interface requires all actual first returns to decrease a rank, and states the abstract well-foundedness implication separately. This strengthens [the prior finite-polynomial-valuation obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1d8509159b23ebbcd7310eeeca8c3be789f4ed40): rather than permitting O(log L) changing valuation values along L returns, construct arbitrarily long physically expanding chains whose sampled macro endpoints have **one constant valuation profile at every specified prime**.

## Composite slope avoiding all prescribed denominator primes at once

For j>=8, write W_j = EEEE O^j E O (E is halving, O is (3x+1)/2), an actual shortcut first-return word from 20 mod27 when its parity cylinder is met. The section residues are 20,10,5,16,8, then 26 for the odd run, 13,20; there is no intervening section hit. Its affine rule is
```
f_j(x) = (3^(j+1) x + 16*3^(j+1) - 2^(j+4))/2^(j+6).
```
Every positive input realizing this word strictly expands since its numerator slope exceeds its denominator and its shift is positive.

Let S be any fixed finite set of primes, with any finite bank of nonzero rational polynomials or rational functions at each prime. Set L to the lcm of p-1 over p in S excluding 2,3 (empty lcm 1). Use r=L consecutive first-return words, with j_i=8 for i>1 and j_1=9+uL, u any nonnegative integer. Put J=sum(j_i+1)=9L+1+uL and H=J+5r. The composed affine macro F(x)=(A x+B)/D has A=3^J, D=2^H, positive B and A>D. For every p in S excluding 2,3, Fermat directly gives
```
A ≡ 3, D ≡ 2, A-D ≡ 1 mod p.
```
Also A-D is odd and a unit at 3. Hence its rational fixed center xi=−B/(A−D) is integral at every prime in S, including 2,3. At 3 the macro preserves the residue 20 mod27 (A divisible by 27 and D a unit), so xi≡20 mod27.

The centers are distinct as u varies: the 2-adic center has the exact infinite repeating parity address of the whole macro, because the inverse word is a contracting affine bijection of Z_2 onto its parity cylinder. The number of odd letters in its first run determines j_1 uniquely. Thus no two of these addresses, and no two fixed centers, can agree. Select one u avoiding the rational roots of all nonzero numerator/denominator polynomials in the specified finite bank. This also avoids every pole. No search for a simultaneous avoidance of congruences on the one-return slopes is needed; varying the number and total odd count of the marked macro solves the denominator problem.

## Constant observed valuations and arbitrarily many physical copies

For each p in S, choose a sufficiently small p-adic cylinder around xi on which all the specified valuations are constant. At p not 2,3, F is an affine p-adic isometry fixing xi; that cylinder is invariant. At 3 F contracts, and the same cylinder (refined to section modulus 27) is forward-invariant. At 2 the forward map expands by 2^H, so prescribing HN extra initial binary digits ensures the first N+1 macro endpoints remain inside the chosen local cylinder. In particular impose the complete N-word parity cylinder xi + 2^(HN) Z_2 even if 2 was not in S. All these requirements are ordinary congruences, because xi is integral at the relevant primes. CRT gives an infinite positive progression of actual starts satisfying them (enforce 20 mod27 even if 3 was not in S). At every intermediate section return the word bank is physically realized, each first return strictly increases the positive integer, and all N+1 MACRO endpoints have the same entire specified valuation vector and the same specified congruence residues.

Now allow an arbitrary additional finite discrete register with K states; take N>=K. Two macro endpoints have equal register and valuation vector, despite the chain between them consisting of actual strictly expanding first returns. Any proposed strictly decreasing well-founded rank of that observer would have to decrease strictly between two equal arguments, impossible. This conclusion is valid for finite valuations of rational functions, fixed residue tests, and arbitrary finite auxiliary states. It also excludes any rank that is nondecreasing in n for fixed observation profile (in particular nonnegative-slope affine natural potentials); repeated profiles at strictly larger n cannot decrease. The same argument applies with a running signed 7/4 credit in a monotone-in-credit potential: every individual macro letter contributes 7(j+1)-4(j+6)=3j-17>0, so both height and credit can be increasing simultaneously. A genuinely dynamic or nonmonotone-in-height rank is not excluded.

This is stronger than a polylogarithmic count of encountered valuation profiles. At the selected macro endpoints the profiles are literally constant, with chosen p-adic precisions independent of N at every finite prime except 2. It is NOT a claim that all intermediate section endpoints share the profile. That is unnecessary because the strict descent receiver applies to every actual first-return edge and hence to their composition.

## Exact illustrative replay

For S={5,7,11}, L=60, r=60, j_1=9, other j_i=8. J=541,H=841. The congruence A-D≡1 holds at all three primes. Two macro copies have 120 actual first returns, starting at a positive 507-digit CRT representative. The start's last nine decimal digits are 266319856, final last nine are 334934296, and the final value is strictly larger. The following checks the parity and every intermediate section, without needing an explicit huge decimal transcription. It certifies the macro and section; imposing additional local valuation cylinders is the above CRT argument.
```js
let r=60,js=[9,...Array(r-1).fill(8)],A=1n,B=0n,D=1n,H=0,J=0;
for(let j of js){let a=3n**BigInt(j+1),d=2n**BigInt(j+6),b=16n*a-d/4n;B=a*B+b*D;A*=a;D*=d;H+=j+6;J+=j+1}
for(let p of [5n,7n,11n])if((A-D)%p!==1n)throw Error("unit");
let M=D**2n;
function inv(a,m){let [x,y,u,v]=[a%m,m,1n,0n];while(y){let q=x/y;[x,y]=[y,x-q*y];[u,v]=[v,u-q*v]}if(x!==1n)throw Error("gcd");return (u%m+m)%m}
let x=(((-B*inv(A-D,M))%M)+M)%M;
x+=M*((20n-x%27n+27n)*inv(M,27n)%27n);
if(!x)x+=27n*M;
let s=x,ret=0;for(let j of [...js,...js]){
 let w="EEEE"+"O".repeat(j)+"EO",old=s;
 for(let k=0;k<w.length;k++){
  if((s&1n)!==(w[k]==="O"?1n:0n))throw Error("parity");
  s=w[k]==="O"?(3n*s+1n)/2n:s/2n;
  if(s%27n===20n&&k!==w.length-1)throw Error("first");
 }
 if(s%27n!==20n||s<=old)throw Error("return");
 ret++;
}
if(J!==541||H!==841||ret!==120||x%1000000000n!==266319856n||s%1000000000n!==334934296n)throw Error("receipt");
```

The abstract well-foundedness implication remains valid. These are arbitrarily long but finite chains of exponentially sparse initial cylinders, not an infinite positive expanding trajectory. The result identifies one concrete reason that a return certificate must retain unbounded dynamic information rather than any fixed valuation bank.
