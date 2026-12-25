# A classical all-minimum bound: positive shortcut cycles must have peak/minimum > 3.239

This refines the [3.2 word/continued-fraction certificate](https://github.com/eliottcassidy2000/math/commit/0f4e1a55b618fb65c5d0cf0004e86bdc09c3041d) and the seminar's 3.236 extension. It uses the same published inputs only: [Barina's verification to \(2^{71}\)](https://link.springer.com/article/10.1007/s11227-025-07337-0) and the classical explicit Rhin bound as specialized in [Simons–de Weger, Lemma 12](https://math.deweger.net/papers/%5B35%5DSidW-3n%2B1-ActaArith%5B2005%5D.pdf). It is not a claim about peaks of arbitrary trajectories or a global cycle exclusion.

Suppose a nontrivial positive cycle has minimum x and peak \(P\le(3239/1000)x\). Put \(e=\lfloor\log_2x\rfloor\ge71\). The cited word argument applies unchanged (no 00 or 111). Use \(J=\lceil3691(e+4)/10000\rceil\) blocks. With \(L=\ln(3/2)\), \(d=\ln3/L\) satisfies \(3691d>10000\), and the lower error in the physical word length is still <2 because \(\ln(3239/2000)+5J/(9x)<2L\). Thus every J-window identifies its block entrance. The ambiguity arc has total normalized width less than 0.18906: \(\ln(3239/3000)/L<0.189055\), and the affine guard \(5J/(9xL)\) is less than the remaining \(0.000005\) throughout e≥71. The same atanh bounds (100 bits suffice) give the grid certificates
\[
 (p,q,\mathrm{error}^{-1})=(2651,9126,200000000),(113,389,3500000),
 (52,179,70000),(9,31,6000),(2,7,200).
\]
For example the atanh argument for \(\ln(3239/3000)\) is \(239/6239\). These strict error bounds imply visit caps \(1727,74,35,7,2\) respectively by \(\lfloor q(0.18906+2q\,\mathrm{error})\rfloor+1\). For lengths 3 and 1 use the trivial caps 3 and 1.

The word-count difference is to **concatenate rotation grid intervals of different lengths**, instead of paying for a final incomplete large grid. Fill the \(J+1\) nominal visits by greedily using lengths \(9126,389,179,31,7,3,1\). Each cap is uniform in the starting phase, so the sum bounds the visits. We may also take the best previous single-grid bound. Counting the same starting cells and two lift choices per ambiguous visit gives at most \(U=24(J+1)2^A\) shortcut steps, with A the smaller visit bound.

Let \(\lambda=1727/9126\). For a remainder less than 9126, exact integer enumeration gives greedy cost minus \(\lambda\) times its length <22. Thus \(A\le\lambda(J+1)+22<0.06985e+23\). For \(e\ge650000\), \(\log_2(24(J+1))<\log_2(9e)<0.00004e\). Then \(9+14.3(0.06989e+23)<e\), contradicting Rhin as in the cited certificate.

For e=71 through 999, use single bins at the sharper U. For e≥1000 use consecutive blocks \([a,\min(2a,649999)]\) with the monotone envelope \(A\le\lceil\lambda(J+1)\rceil+22\). At the upper endpoint b of each block it suffices to check \(U(b)(q_j+q_{j+1})\le2^{a+1}\), with the consecutive continued-fraction denominators of \(\ln3/\ln2\) straddling \(U(b)\). This is exactly the best-approximation comparison in the original proof. The following replay gives 939 checks, 28,248 common continued-fraction digits (stopped at 48,001 denominator bits), no failures, and minimum bit slack 37. Repeated small-integer division keeps the positive atanh series inexpensive at 120,000 bits.

~~~js
const grid=[[9126,1727],[389,74],[179,35],[31,7],[7,2],[3,3],[1,1]];
function logbounds(base,B){
 let p=(2n<<BigInt(B))/BigInt(base), s=BigInt(base)**2n, lo=0n,K=0;
 for(let i=1;p;i+=2,p/=s){lo+=p/BigInt(i);K++;}
 return [lo,lo+BigInt(K+3)];
}
function rationalLog(a,b) {
 const S=1n<<100n;let p=a,q=b,lo=0n;
 for(let i=0;i<=100;i++){lo+=2n*S*p/(BigInt(2*i+1)*q);p*=a*a;q*=b*b;}
 return [lo,lo+103n];
}
const [lL,hL]=rationalLog(1n,5n),[,hD]=rationalLog(239n,6239n);
const [s2,t2]=rationalLog(1n,3n),[s3,t3]=rationalLog(1n,2n);
if(!(hD*1000000n<189055n*lL&&3691n*s3>10000n*hL))throw Error("log bounds");
for(const [p,q,e] of [[2651,9126,200000000],[113,389,3500000],[52,179,70000],[9,31,6000],[2,7,200]].map(r=>r.map(BigInt))){
 if((2n*s3-3n*t2)*q*e<hL*(p*e-q)||(2n*t3-3n*s2)*q*e>lL*(p*e+q))throw Error("rotation");
}
const bits=x=>x.toString(2).length, B=120000;
const [l2,h2]=logbounds(3,B),[l3,h3]=logbounds(2,B);
let n1=l3,d1=h2,n2=h3,d2=l2,q0=1n,q1=0n,qs=[];
while(d1&&d2){
 const a=n1/d1,b=n2/d2;if(a!==b)break;
 const q=a*q1+q0;qs.push(q);[q0,q1]=[q1,q];
 [n1,d1]=[d1,n1%d1];[n2,d2]=[d2,n2%d2];
 if(bits(q)>48000)break;
}
function greedy(t){let A=0;for(const [q,c] of grid){const a=Math.floor(t/q);t-=a*q;A+=a*c;}return A;}
for(let t=0;t<9126;t++)if(9126*greedy(t)-1727*t>=22*9126)throw Error("remainder");
let i=0,checks=0,min=10000;
for(let a=71;a<650000;){
 const env=a>=1000,b=env?Math.min(649999,2*a):a;
 const t=Math.floor((3691*(b+4)+9999)/10000)+1;
 const A=env?Math.ceil(1727*t/9126)+22:Math.min(greedy(t),...grid.map(([q,c])=>Math.ceil(t/q)*c));
 const u=24n*BigInt(t)*(1n<<BigInt(A));
 while(qs[i+1]<=u)i++;
 if(i+1>=qs.length)throw Error("CF too short");
 const slack=a+1-bits(u)-bits(qs[i]+qs[i+1]);
 if(slack<0&&u*(qs[i]+qs[i+1])>(1n<<BigInt(a+1)))throw Error("failed bin");
 min=Math.min(min,slack);checks++;a=b+1;
}
if(checks!==939||min!==37)throw Error("unexpected replay");
~~~
