# The first failure of the multinacci nearest-integer guard is k=5

Complements [S106b exact Tribonacci guard](https://github.com/eliottcassidy2000/each-problem/commit/7baf653164d16bb25375c8b2182890223e183a13) and the [peer's companion-clock result](https://app.slack.com/archives/C0CR5PHT4LR/p1798709489899459). Let beta_k be the dominant root of p_k=x^k-x^(k-1)-...-1, W_i=2^i for i<k followed by the k-step recurrence. Put A_k=beta_k(beta_k-1)/((k+1)beta_k-2k).

**Theorem.** Uniform nearest-integer decoding by a single scalar works for k=2,3,4, but fails at k=5, even on the legal language forbidding k successive ones. In the latter case choose the word with support {0,1,2,3,5,6,7,10,11,12,15}. Its error W(d)-A_5 beta_5(d)<-0.51 (approximately -.510216833). Since singleton words force any scalar producing a uniformly bounded error to equal A_5, no alternative scalar rescues all legal words at k=5.

Proof: the GF is (1+z+...+z^(k-1))/(1-z-...-z^k). Its simple-pole coefficients at any root r of p_k are r(r-1)/((k+1)r-2k), obtained by differentiating (x-1)p_k=x^(k+1)-2x^k+1. Roots are simple: the derivative of the latter polynomial vanishes only at 0,2k/(k+1), neither a root for k>=2 (the latter is its strict minimum between the two positive roots). For k=2 the second root is -1/beta, coefficient 1-A, and the sum of magnitudes of negative errors is (A-1)/(1-beta^(-2))=.276393...<1/2, positive sum smaller. k=3 was already proved. For k=4, the negative root is in (-.78,-.77), unique by derivative of (x-1)p_4 on x<0. By the positive-root analysis the remaining two roots are conjugates. Their squared modulus is 1/(beta_4*|negative root|), so all three nondominant roots have magnitude <.83. Their coefficients have magnitude <(.83)(1.83)/(8-5*.83)<.4. The absolute error tail from i=40 is therefore <1.2*.83^40/.17<.005. Exact partial sums of the first 40 signed errors give negative sum >-.481 and positive sum <.325. Hence every binary word has error in (-.486,.330), a rounding guard of .014 even without the legality condition.

Both finite rational certificates follow, including the k=5 counterword. All comparisons passed with BigInt.
```js
const D=10n**30n;
function check(k,L,AC,N,selected){
 let H=L+1n,AL=AC-10n,AH=AC+10n;
 let p=x=>x**BigInt(k+1)-2n*D*x**BigInt(k)+D**BigInt(k+1);
 let dl=BigInt(k+1)*L-2n*BigInt(k)*D,dh=dl+BigInt(k+1);
 if(!(p(L)<0n&&p(H)>0n&&L*(L-D)>AL*dh&&H*(H-D)<AH*dl))
   throw Error("bracket");
 let den=D**BigInt(N),w=Array.from({length:k},(_,i)=>1n<<BigInt(i));
 let lo=0n,hi=0n,sumhi=0n;
 for(let i=0;i<N;i++){
  if(i>=k)w.push(w.slice(-k).reduce((a,b)=>a+b,0n));
  let a=w[i]*den-AH*H**BigInt(i)*D**BigInt(N-i-1);
  let b=w[i]*den-AL*L**BigInt(i)*D**BigInt(N-i-1);
  lo+=a<0n?a:0n;hi+=b>0n?b:0n;if(selected.includes(i))sumhi+=b;
 }
 if(k===4 && !(lo*1000n>-481n*den && hi*1000n<325n*den))
  throw Error("guard");
 if(k===5 && !(sumhi*100n<-51n*den)) throw Error("counterword");
}
check(4,1927561975482925304261905861736n,1091661015420827516611230696841n,40,[]);
check(5,1965948236645485337189937375934n,1057534900806180531071043864822n,16,[0,1,2,3,5,6,7,10,11,12,15]);
```
The failure does not rule out a nonlinear decoder or the bounded-displacement property for fixed k. It rules out the specific fixed linear scale plus rounding uniformly across the multinacci hierarchy. The exact companion clocks may describe the error but cannot undo this legal real-valued counterword.
